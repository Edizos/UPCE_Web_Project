# 1. Software Requirement Specification

## A. Goals 

The website will represent **IKU Roverium**, a student club building a Mars rover to compete in the European Rover Challenge. Its goals are to:

- Introduce the club, its members, mission, and ambitions.
- Explain the rover project and the team's goals for the European Rover Challenge.
- Encourage interested students and volunteers to learn how they can join the team.
- Showcase the team's work and progress through a photo gallery, blog, and news updates.
- Help visitors, potential sponsors, and supporters learn how they can contribute, including through donations and sponsorships.
- Share relevant space exploration news and provide easy access to the club's social media channels.

## B. Functional, Non-functional Requirements
### Functional Requirements

- **FR-01 — Present the club:** The website shall provide an overview of IKU Roverium, its mission, members, and activities.
- **FR-02 — Explain the rover project:** The website shall describe the rover, its development, and the team's participation goals for the European Rover Challenge.
- **FR-03 — Explain how to join:** The website shall provide prospective members with information about joining, including the steps to take and a way to contact the club.
- **FR-04 — Show project media:** The website shall provide a gallery where visitors can view photos and other media from the team's work and events.
- **FR-05 — Publish updates:** The website shall provide blog posts and news updates about the club, its project, and relevant space exploration topics.
- **FR-06 — Present sponsorship information:** The website shall explain how organizations or individuals can support the team and acknowledge sponsors.
- **FR-07 — Explain donation options:** The website shall provide information or links for visitors who wish to donate. The website is not required to process payments directly.
- **FR-08 — Link social media:** The website shall provide links to the club's official social media channels.
- **FR-09 — Navigate the website:** The website shall provide clear navigation to its main sections and content.

### Non-functional Requirements

- **NFR-01 — Responsive design:** Pages shall remain usable on common mobile, tablet, and desktop screen sizes.
- **NFR-02 — Accessibility:** Content and controls shall be usable with a keyboard, have clear labels, and provide text alternatives for meaningful images.
- **NFR-03 — Usability:** Information about the club, joining, supporting the team, and recent updates shall be easy to find and understand.
- **NFR-04 — Performance:** Pages and images shall be optimized to load promptly on typical broadband and mobile connections.
- **NFR-05 — Security and privacy:** The website shall use HTTPS in production and shall not expose private information about members or visitors.
- **NFR-06 — Maintainability:** The site structure shall make it practical to update club information, gallery content, and news over time.
- **NFR-07 — Search visibility:** Pages shall use descriptive titles and headings so that visitors and search engines can understand their content.

## C. Use Cases

Use case scenarios and a visual overview of the website's primary user interactions are documented in [Use Case Scenarios](use_cases.md).


# 2. Architecture & Design

## A. Architecture

### Architecture decision

The website will use a **React frontend built with Vite** and a separate **Node.js/Express backend**. Docker Compose will run the frontend, backend, and Nginx reverse proxy together in a consistent local development environment. Separating the user interface from the API keeps each part clear while remaining simple enough for the team to develop and maintain.

### Main components

- **Visitor's browser:** Displays the website and sends page requests.
- **Nginx reverse proxy:** Exposes the site on port `3000` and routes page requests to the frontend and `/api` requests to the backend.
- **React frontend:** Renders the public website in the visitor's browser. Vite serves the frontend during development.
- **Express backend:** Provides the website's API and returns club content to the frontend.
- **Docker Compose:** Builds and runs the frontend and backend in separate containers and starts the Nginx reverse proxy.

The frontend and backend are separate services, but the initial system does not use additional microservices. Decisions about persistent content storage, a database, and external APIs are deferred to the Data Layer and API sections.

### Request flow

```mermaid
flowchart LR
    visitor["Visitor's browser"] -->|"HTTP on port 3000"| nginx["Nginx reverse proxy"]
    nginx -->|"Page requests"| frontend["React + Vite frontend"]
    frontend -->|"Rendered page"| nginx
    nginx -->|"/api requests"| backend["Node.js + Express API"]
    backend -->|"JSON response"| nginx
    nginx -->|"Page response"| visitor
    compose["Docker Compose"] -. "runs all three containers" .-> nginx
    compose -.-> frontend
    compose -.-> backend
```

### Local development

The frontend and backend will run in separate Docker containers managed by Docker Compose, alongside an Nginx reverse proxy. Port `3000` on the developer's computer maps to Nginx, which sends website requests to the Vite frontend and `/api` requests to the backend. Team members can therefore open `http://localhost:3000` without installing Node.js on the host. Docker is the local runtime environment; it does not by itself determine where the public production website will be hosted.

## B. UI & UX
The frontend is built with modular Vanilla HTML, CSS, and ES Modules (`source/frontend/frontend_source/`) using a responsive dark theme inspired by Mars exploration:
- **Public pages:** `index.html` (club overview, subteams, news, gallery), `join.html` (membership application form), `sponsors.html` (sponsor showcase and inquiry form).
- **Admin pages:** `login.html` (JWT authentication) and `dashboard.html` (application review, inquiry tracking, and post/sponsor management).
- Shared navigation and footer components are rendered via `js/components/navbar.js`.

## C. Data Layer
Persistent data is stored in **PostgreSQL 16**, initialized automatically via `docker/postgres/initdb/initdb.sql`. The database consists of six tables (`users`, `posts`, `gallery_items`, `sponsors`, `applications`, `inquiries`). Full schema details and relationships are documented in `docs/data_model.md` and `docs/ERD_diagram.puml`.

## D. API
The Node.js/Express backend exposes a RESTful JSON API under `/api/*`, proxied through Nginx on port `3000`. Public endpoints serve club data, posts, gallery, sponsors, and accept form submissions; protected endpoints require a `Bearer <JWT>` header. Full endpoint specifications are documented in `docs/openapi.yaml`.

## E. Application Logic
- **Authentication & Authorization:** Passwords are hashed with `bcryptjs` (`services/password.js`) and sessions use signed JWTs (`services/tokens.js`) verified by `middleware/auth.js`.
- **Workflow State Management:** Membership applications start as `pending` and transition to `approved` or `rejected` by an admin. Inquiries transition from `new` to `contacted` or `closed`.
- **Seeding:** On container startup, `seed.js` ensures a default admin account and initial announcement post exist without duplicating records.