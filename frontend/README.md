# Frontend

This is a simple React application bootstrapped with Vite. It presents a login form and, once authenticated, automatically fetches vaults from the backend proxy.

## Features

1. Login screen with username/password fields.
2. On submitting the form, a POST request is sent to `/api/login`.
3. After a successful login, the app immediately calls `/api/get-vaults` and displays the result.

## Setup and run

1. Make sure Node.js (v16+) is installed.
2. Open a terminal and change into the frontend folder:
   ```sh
   cd frontend
   ```
3. Install dependencies:
   ```sh
   npm install
   ```
4. Start the development server:
   ```sh
   npm run dev
   ```
5. The application will be available at `http://localhost:5173` by default. API calls are proxied to `http://localhost:3000` (see `vite.config.js`).

## Build for production

Run `npm run build` to generate a `dist` folder. The built assets can be served by any static file server.

## Notes

- The proxy configuration in `vite.config.js` ensures `/api` requests are forwarded to the backend running on port 3000. Adjust if your backend runs on a different port.
- You can modify the form and vaults display to fit your needs. For now, vaults are shown as raw JSON.
