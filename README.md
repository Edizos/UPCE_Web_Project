# IKU Roverium Website

Website for IKU Roverium, a student team building a rover for the European Rover Challenge.

## Run locally with Docker

1. Install and start Docker Desktop.
2. From the repository root, run:

   ```sh
   docker compose -f docker/docker-compose.yaml up --build
   ```

3. Open [http://localhost:3000](http://localhost:3000).
4. Stop the containers with `Ctrl+C`. To remove them, run:

   ```sh
   docker compose -f docker/docker-compose.yaml down
   ```

Nginx listens on port `3000`, serves as the entry point, and routes website requests to the React/Vite frontend and `/api` requests to the Express backend. Dependencies are installed in the containers and should not be committed as `node_modules`.
