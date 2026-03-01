# Proxy & Frontend Example

This workspace contains two separate simple projects:

1. **backend** – a Node/Express proxy wrapper that forwards two POST routes to an existing service, preserving headers, body, and authorization.
2. **frontend** – a React application created with Vite. It provides a login form and, after logging in, fetches vaults from the backend without additional user interaction.

Each project has its own `README.md` with step-by-step instructions for installing dependencies and running.

## Quick start

- Open two terminal tabs.
- In one, go to `backend`, install dependencies, and start the server:
  ```sh
  cd backend
  npm install
  npm start
  ```
- In the other, go to `frontend`, install, and run the development server:
  ```sh
  cd frontend
  npm install
  npm run dev
  ```

The frontend will be accessible at `http://localhost:5173` and will proxy API calls to the backend on `http://localhost:3000`.
