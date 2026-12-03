# StyleLock
On-brand AI content platform. Next.js 15, React 19, Tailwind, Supabase (auth + Postgres + RLS), Gemini.

## Setup
1. `cp .env.example .env.local` and fill values.
2. Run `supabase/schema.sql` in the Supabase SQL editor (tables are prefixed `sl_` to avoid clashing with other apps in the project).
3. `npm install && npm run dev`. Deploy on Vercel with the same env vars.

## Notes
- Without `GEMINI_API_KEY`, `/api/generate` returns a clear "not configured" error.
- Payment: Selar links in env. Plans are NOT activated by redirect. After verifying payment, call `POST /api/admin/activate-plan` (needs `SUPABASE_SERVICE_ROLE_KEY` + `ADMIN_ACTIVATION_SECRET`).
