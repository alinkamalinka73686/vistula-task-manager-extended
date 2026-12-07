const path = require('path');
const express = require('express');
const { createClient } = require('@supabase/supabase-js');

const { SUPABASE_URL, SUPABASE_SECRET_KEY, PARTNER_API_URL, PORT = 3000 } = process.env;
const db = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY);
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

function validate({ name, description, price } = {}) {
  if (typeof name !== 'string' || !name.trim()) return null;
  if (price === '' || price == null || !(Number(price) >= 0)) return null;
  return { name: name.trim(), description: String(description || ''), price: Number(price) };
}

function send(res, { data, error }, status = 200) {
  if (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Database error' });
  }
  if (data === null) return res.status(404).json({ error: 'Not found' });
  res.status(status).json(data);
}

const table = () => db.from('products');
const FIELDS = 'id, name, description, price';

// Own products only (the partner calls this)
app.get('/api/products', async (req, res) =>
  send(res, await table().select(FIELDS).order('id')));

app.post('/api/products', async (req, res) => {
  const product = validate(req.body);
  if (!product) return res.status(400).json({ error: 'Invalid name or price' });
  send(res, await table().insert(product).select(FIELDS).single(), 201);
});

app.put('/api/products/:id', async (req, res) => {
  const product = validate(req.body);
  if (!product) return res.status(400).json({ error: 'Invalid name or price' });
  send(res, await table().update(product).eq('id', req.params.id).select(FIELDS).maybeSingle());
});

app.delete('/api/products/:id', async (req, res) =>
  send(res, await table().delete().eq('id', req.params.id).select(FIELDS).maybeSingle()));

// Backend calls the partner's REST API
app.get('/api/external-products', async (req, res) => {
  try {
    if (!PARTNER_API_URL) throw new Error('PARTNER_API_URL is not set');
    const response = await fetch(PARTNER_API_URL, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Partner returned ' + response.status);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected format');
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(503).json({ error: 'External supplier is unavailable' });
  }
});

app.listen(PORT, () => console.log('Running on port ' + PORT));
