# Data Model — IKU Roverium

The application uses **PostgreSQL 16** with six relational tables initialized via `docker/postgres/initdb/initdb.sql`.

| Table | Purpose | Key Relationships |
| --- | --- | --- |
| `users` | Admin and team lead accounts for the dashboard. | Referenced by `posts`, `gallery_items`, `applications`. |
| `posts` | Club news, blog articles, and ERC updates. | `author_id` → `users.id` |
| `gallery_items` | Project photos categorized by rover, team, or event. | `uploaded_by` → `users.id` |
| `sponsors` | Corporate sponsors and supporters with tier levels. | Standalone |
| `applications` | Student membership applications (`pending`, `approved`, `rejected`). | `reviewed_by` → `users.id` |
| `inquiries` | Sponsorship, donation, and general contact messages (`new`, `contacted`, `closed`). | Standalone |