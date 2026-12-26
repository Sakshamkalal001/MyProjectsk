# Saksham Kalal — Portfolio

Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Supabase and the GitHub API are added in later steps.

## Progress

- [x] 1. Setup and design system
- [ ] 2. Public pages
- [ ] 3. Database and admin dashboard
- [ ] 4. GitHub integration
- [ ] 5. Testing and deployment

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (version 22 LTS or newer) and [PostgreSQL](https://www.postgresql.org/download/). (From the Supabase section onward you can use Supabase's database instead of a local one.)
2. In the project folder, run `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`.
4. Run `npm run dev` and open http://localhost:3000.

To check a production build: `npm run build`, then `npm start`.

## Add your details

Edit `src/config/site.ts`: GitHub username, email and LinkedIn link. Empty values stay hidden.
For your photo, save it as `public/profile.jpg` (create the `public` folder) and set `photo: "/profile.jpg"`.

## Set up Supabase (used from Step 3)

You can create the account and project now. The code does not use Supabase yet.

1. Sign up at [supabase.com](https://supabase.com) and click **New project**. Save the database password somewhere safe.
2. Open **Project Settings → API Keys** (and **Data API** for the URL). Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Publishable (or legacy `anon`) key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Secret (or legacy `service_role`) key → `SUPABASE_SERVICE_ROLE_KEY`. **Never** share it or prefix it with `NEXT_PUBLIC_`.
3. Click **Connect** at the top of the dashboard and copy the **Transaction pooler** connection string into `DATABASE_URL`, inserting your database password.
4. Under **Authentication → Sign In / Providers**, turn off **Allow new users to sign up**.
5. Under **Authentication → Users**, click **Add user** to create your own admin account.

Step 3 will add the SQL for tables, Row Level Security policies and image storage, with instructions for running it.

## Deploy on Vercel

1. Create a repository on GitHub and push this project (`.env` is ignored by git).
2. Sign in at [vercel.com](https://vercel.com) with GitHub, click **Add New → Project** and import the repository.
3. Under **Environment Variables**, add `DATABASE_URL` (a hosted database such as the Supabase string above; a `localhost` address will not work) and, once you know it, `NEXT_PUBLIC_SITE_URL`.
4. Click **Deploy**. Every later push to the main branch redeploys automatically.
5. Open `https://your-site.vercel.app/api/health`; it should show `{"ok":true}`.

If you change an environment variable, redeploy for it to take effect.
