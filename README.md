# ResumeSpark AI

## Run locally

1. Open a terminal in the `backend` folder.
2. Copy `.env.example` to `.env`.
3. Fill in your Supabase Project URL and Supabase secret/service-role key in `.env`.
4. Run `npm install`, then `npm run dev`.
5. Open `frontend/index.html` using VS Code Live Server.

The frontend calls `http://localhost:3000/api` for saved-resume operations. Keep the backend terminal open while using the site.

## Important security note

This is a local classroom/demo scaffold. The API currently has no user authentication and uses a Supabase secret/service-role key on the server, which bypasses Row Level Security. Do not deploy this backend publicly or use it for real users until Supabase Auth, per-user ownership checks, and authorization are implemented. Never put the secret key in frontend code or commit `.env`.