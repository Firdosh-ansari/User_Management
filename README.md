User Management Dashboard

A small React + Vite application implementing a User Management Dashboard used for a front-end coding test.

## Overview

This app demonstrates fetching user data from an API, displaying it in a responsive list, providing real-time search, and exposing Create / Read / Update / Delete (CRUD) operations against a local mock API (json-server). The UI uses only React functional components, hooks, and basic CSS (Flexbox).

## Features

- Fetch users on load (with loading indicator and error handling)
- Real-time, debounced search (case-insensitive)
- Users sorted alphabetically
- View user details in an accessible modal (phone, website, full address)
- Create new users, edit existing users, and delete users (via local `json-server`)
- Refresh button to re-fetch users
- Responsive layout and keyboard accessibility (modal ESC to close, focus handling)

## Tech Stack

- React 19 (Functional components, hooks)
- Vite (dev/build)
- json-server (local mock API for CRUD)
- JavaScript (ES6+), CSS (Flexbox)

## Prerequisites

- Node.js (v16+ recommended)
- npm (comes with Node.js)

## Project structure (important files)

- `src/` – React source files
	- `src/App.jsx` – main app (data fetching, search, handlers)
	- `src/components/UserList.jsx` – list wrapper
	- `src/components/UserItem.jsx` – user card
	- `src/components/UserModal.jsx` – details + create/edit modal
- `db.json` – mock JSON data used by `json-server`
- `package.json` – scripts and dependencies

## Setup & Run (local)

1. Open a terminal and change to the project folder:

```powershell
cd "C:\Users\firdo\OneDrive\Desktop\User_management_Dashboard\user_management_dashboard"
```

2. Install dependencies:

```bash
npm install
```

3. Start the mock API (json-server). This watches `db.json` and exposes a REST API at `http://localhost:3000`:

```bash
npm run serve:api
```

4. In another terminal, start the frontend dev server:

```bash
npm run dev
```

Visit the app at the address shown by Vite (typically `http://localhost:5173`).

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — build production bundle
- `npm run preview` — preview production build
- `npm run serve:api` — start `json-server` (mock API at `http://localhost:3000`)

## API / CRUD details

When `json-server` is running it provides REST endpoints for `users`:

- `GET /users` — list users
- `GET /users/:id` — get single user
- `POST /users` — create user
- `PUT /users/:id` — update user
- `DELETE /users/:id` — delete user

The app tries to fetch from the local API (`http://localhost:3000/users`) first and falls back to `https://jsonplaceholder.typicode.com/users` if the local API is not available (read-only fallback).

Note: `json-server` persists changes to `db.json` while it runs.

## Environment

Optionally you may point the app at a different API by setting a Vite env variable `VITE_API`. For example, create a `.env` in the project root with:

```
VITE_API=http://localhost:3000
```

Vite automatically exposes vars starting with `VITE_` to the client via `import.meta.env.VITE_API`.

## Troubleshooting

- If `npm` reports `ENOENT package.json` ensure you are in the project subfolder `user_management_dashboard` (see Setup step 1).
- If port `3000` is busy, stop the process using that port or run `json-server` on a different port and update `VITE_API` accordingly.

## Notes & Limitations

- When the app falls back to `jsonplaceholder.typicode.com` the data is read-only and create/update/delete requests will not persist.
- This project intentionally avoids UI libraries and global state managers (Redux) to meet the test constraints.





