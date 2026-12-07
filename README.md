# vistula-task-manager-extended

*Student ID:* 73686

*Live application:* https://alinkamalinka73686.github.io/vistula-task-manager-extended/

*Statistics page:* https://alinkamalinka73686.github.io/vistula-task-manager-extended/statistics.html

## Description
Task Manager built with HTML, CSS and JavaScript, hosted on GitHub Pages.
Data is stored in Supabase (PostgreSQL) and accessed through the Supabase REST API.

## Database structure

### categories
| Column | Type | Notes |
|---|---|---|
| id | BIGINT | Primary key, auto-generated |
| name | TEXT | Required |

### tasks
| Column | Type | Notes |
|---|---|---|
| id | BIGINT | Primary key, auto-generated |
| title | TEXT | Required |
| description | TEXT | Optional |
| completed | BOOLEAN | Default false |
| category_id | BIGINT | Foreign key -> categories.id |

The full SQL is in database.sql.

## Relationship between tasks and categories
One-to-many: one category can contain many tasks, and each task belongs to
exactly one category. The link is the foreign key tasks.category_id,
which references categories.id.

## Example REST API requests
| Method | Endpoint | Description |
|---|---|---|
| GET | /categories?select=* | Get all categories |
| POST | /categories | Create a category |
| GET | /tasks?select=*,categories(name) | Get tasks with category names |
| GET | /tasks?category_id=eq.1 | Get tasks from category 1 |
| GET | /tasks?completed=eq.false | Get incomplete tasks |
| PATCH | /tasks?id=eq.1 | Update task 1 (including category) |

## Pull Requests
- Statistics page added to my repository by my partner: https://github.com/alinkamalinka73686/vistula-task-manager-extended/pull/1
- Statistics page added by me to my partner's repository: https://github.com/73795/vistula-task-manager-extended/pull/1 and https://github.com/73795/vistula-task-manager-extended/pull/3
