create table categories (
  id bigint generated always as identity primary key,
  name text not null
);

create table tasks (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  completed boolean default false,
  category_id bigint references categories(id)
);

alter table categories enable row level security;
alter table tasks enable row level security;

create policy "public access categories" on categories
  for all using (true) with check (true);

create policy "public access tasks" on tasks
  for all using (true) with check (true);

insert into categories (name) values ('University'), ('Work'), ('Personal');
