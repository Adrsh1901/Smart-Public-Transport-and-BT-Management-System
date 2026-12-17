# SmartBus — Smart Public Transport & Bus Tracking Management System (Frontend)

React + Vite + Redux Toolkit + Tailwind CSS frontend built around a centralized API layer (`src/api/`) and domain-sliced Redux state (`src/store/`). No React component makes direct HTTP requests.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure backend URL in `.env` (defaults to `http://localhost:8080/api`):
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Backend CORS Note

Ensure your Spring Boot backend allows requests from `http://localhost:5173` (e.g., via `@CrossOrigin(origins = "http://localhost:5173")` or a global `WebMvcConfigurer`).
