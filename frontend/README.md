# Enterprise AI Knowledge Assistant – Frontend

This is the React frontend for the backend you shared. Keep this folder beside your existing `backend` folder.

## Folder placement

```text
enterprise-rag-platform/
├── backend/
└── enterprise-ai-frontend/
```

If your backend folder has a different parent folder name, that is fine. The important thing is that `enterprise-ai-frontend` and `backend` are next to each other.

## Run the frontend

1. Extract `enterprise-ai-frontend.zip`.
2. Open a terminal in the extracted `enterprise-ai-frontend` folder.
3. Run `npm install` (first run only).
4. Run `npm run dev`.
5. Open the local Vite address shown in the terminal, normally `http://localhost:5173`.

Start your backend separately on `http://localhost:8000` before testing the frontend.

## Backend URL

The API base URL is in `src/config/api.js`:

```js
export const API_URL = 'http://localhost:8000';
```

Change it there only if your backend uses a different host or port. Axios sends cookies using `withCredentials: true`.

## Pages included

- Login
- Role-based Dashboard
- Super Admin: Organizations
- Organization Admin: Users, Knowledge Bases, Documents
- Knowledge Manager: Documents
- Employee: AI Chatbot

All route definitions are centralized in `src/routes/AppRoutes.jsx`. The shared dashboard layout uses React Router's `Outlet`.

## Important notes based on your current backend

- The frontend uses your existing API paths, including `POST /api/query` with `{ question }`.
- The backend currently permits only Organization Admin to list/create/delete Knowledge Bases. Knowledge Managers can upload documents but cannot call the Knowledge Base list API. Therefore, on the Knowledge Manager Documents page, the admin must share the Knowledge Base ID and the Knowledge Manager enters it manually.
- User management is currently available only to Organization Admin. The backend permits creating `Knowledge Manager` and `Employee` accounts.
- Super Admin can view organizations. Your current backend does not expose a Super Admin analytics endpoint, so the dashboard shows the organization count instead.
- The backend CORS configuration you shared allows `http://localhost:5173` with credentials.

## If login does not work

Check that the backend is running, that the browser is using `http://localhost:5173` (not `127.0.0.1`), and that the backend CORS origin matches exactly. After a successful login, the backend should set its HttpOnly `token` and `refreshToken` cookies.
