# Backend Proxy Wrapper

This simple Node/Express project exposes two endpoints that forward requests to an existing backend service. All headers, body and authorization information are preserved during the proxy.

## Available routes

| Method | Path           | Proxy target                                                  |
|--------|----------------|---------------------------------------------------------------|
| POST   | `/api/login`    | `http://3.6.163.114/grpc/v1/log-in`                           |
| POST   | `/api/get-vaults` | `http://3.6.163.114/grpc/v1/get-vaults`                     |

## Getting started

1. Make sure you have [Node.js](https://nodejs.org/) installed (v16+ recommended).
2. Open a terminal and change directory to the backend folder:
   ```sh
   cd backend
   ```
3. Install dependencies:
   ```sh
   npm install
   ```
4. Start the server:
   ```sh
   npm start
   ```
5. The proxy will run on `http://localhost:3000`. Your frontend (or other clients) can hit `/api/login` and `/api/get-vaults` on that host.

## Notes

- Requests made to the proxy keep all incoming headers (including Authorization) and forward them verbatim to the target URL.
- The response from the target is streamed back to the original client with headers and status code intact.
