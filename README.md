# Tarun Walia — Freelance Web Development

One repository, with a Next.js 15 and React frontend and an Express/Mongoose API backed by MongoDB. The four showcase entries link to their separately hosted live demos. Card photography is illustrative, and the projects are labeled as concepts.

## Run locally

Use Node.js 22 or newer.

1. Run `npm ci`.
2. Copy `.env.example` to `.env`.
3. For the form, add a MongoDB connection string and a random token of at least 32 characters. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
4. Run `npm run api` and `npm run dev` in separate terminals.
5. Open http://localhost:3000. Submit a test enquiry and check the `inquiries` MongoDB collection.

The portfolio can run without backend settings. The enquiry form is disabled in that mode. The API stores leads in MongoDB. To enable email, configure the three Resend variables below.

## Inbox notifications

On the Express host, set `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` (a sender on a verified Resend domain), and `INQUIRY_TO_EMAIL` (your inbox). The enquiry is saved before an email is attempted. Notification failures are logged with the saved enquiry ID. In that case, retrieve the enquiry from MongoDB. The visitor's email is used as Reply-To.

## Deploy

- Deploy the Next.js project from this repository to Vercel.
- Run the Express API on a Node host with `npm run api` as the start command and supply `MONGODB_URI` and `INQUIRY_API_TOKEN` in the host's settings. The service listens on the host's `PORT`.
- In the Vercel project, set `INQUIRY_API_URL` to the HTTPS origin of the Express host and set the same `INQUIRY_API_TOKEN` as a server-side variable. Redeploy.
- Submit a test enquiry, check the success state and confirm storage before sharing the portfolio.
- Limit production database access to your team. Keep credentials out of Git. The API uses a process-local submission cap, so add a shared limiter at the edge before scaling across instances.

Change the showcase links and service copy in `app/page.tsx`.
