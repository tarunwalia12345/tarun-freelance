# Tarun Walia freelance portfolio

Next.js portfolio with four concept case studies, desktop and mobile screenshots, Fiverr and Contra links, and an enquiry form.

## Run locally

Copy .env.example to .env.local, fill in the server-side configuration, then run npm ci and npm run dev.

## Deploy on Vercel

Use the Next.js framework preset. Set SUPABASE_URL, SUPABASE_SECRET_KEY, RESEND_API_KEY, and INQUIRY_FROM_EMAIL in the intended environment to enable submissions. Use a Supabase database with the schema in supabase and a sender verified in Resend. Keep these values in deployment settings.

This GitHub branch is for a Vercel Preview deployment.
