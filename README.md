# Tarun Walia — Freelance Web Development

Next.js 15 and React showcase four live concept websites. The server route saves project enquiries to Supabase PostgreSQL and can send a notification through Resend.

## Configure enquiries

1. Create a Supabase project. In SQL Editor, run `supabase/schema.sql`.
2. Copy the Supabase project URL and a server-side secret key. Use the current `sb_secret_` key.
3. For local development, copy `.env.example` to `.env.local`. On Vercel, add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` to the existing project's Production environment and redeploy. Keep these server-only.
4. Run `npm ci` and `npm run dev` locally, or open the live deployment. Submit a test enquiry and check the `inquiries` table in Supabase Table Editor.

Without Supabase configuration the portfolio loads and the enquiry form is disabled. Row-level security is enabled and browser roles have no direct table access. The server authenticates to the Supabase Data API for inserts.

## Optional email notifications

In the same environment, add `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` (a sender on a verified Resend domain), and `INQUIRY_TO_EMAIL` (your inbox). Redeploy and test email receipt as well as database storage. The visitor's address is used as Reply-To. A notification error does not discard a saved enquiry.

Use Node.js 22 or newer. Change the showcase links and service copy in `app/page.tsx`.
