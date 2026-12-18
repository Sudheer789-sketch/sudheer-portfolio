# Video editor portfolio with visual studio

A public reel for a video editor, plus a hidden visual editor. Visitors see only the **published** site. Drafts stay private until you publish.

Recommended hosting: **GitHub + Vercel**, with **Neon Postgres** and **Vercel Blob**.

## Local setup

1. Copy env values:

```bash
copy .env.example .env
```

2. Start Postgres.

**Option A — Neon (simplest, same database as Vercel):** paste the Neon pooled URL into `DATABASE_URL` and the direct URL into `DIRECT_URL` in `.env`.

**Option B — Docker** (if Docker Desktop is installed):

```bash
docker compose up -d
```

The `.env` file is already set for local Docker (`postgresql://portfolio:portfolio@localhost:5432/portfolio`).

3. Install, create tables, seed, run:

```bash
npm install
npx prisma db push
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin: faint ink-coloured dot, **top-right**. Default password is `ADMIN_PASSWORD` in `.env` (`change-me-admin`). After changing it, run `npx prisma db seed` again.

Locally, uploads go to `public/uploads` unless `BLOB_READ_WRITE_TOKEN` is set.

Do not commit `.env`, database dumps, or `public/uploads`.

## Deploy: GitHub + Vercel

### 1. GitHub

Create a **private** GitHub repository and push this project. Do not include `.env`.

### 2. Neon database

1. Create a free project at [neon.tech](https://neon.tech).
2. Copy the connection strings:
   - **Pooled** → `DATABASE_URL`
   - **Direct** (no pgbouncer) → `DIRECT_URL`  
     If Neon only shows one URL, use it for both.
3. Tables are created on first deploy via `prisma db push` (run once after env vars exist):

```bash
npx prisma db push
npx prisma db seed
```

You can run those locally against Neon by putting the Neon URLs in `.env`, then seed once. Or use `npx prisma db push` in a Vercel deploy hook / one-off.

### 3. Vercel Blob

In the Vercel project: **Storage → Blob → Create**.  
Copy `BLOB_READ_WRITE_TOKEN`.

### 4. Vercel project

1. Import the GitHub repo at [vercel.com](https://vercel.com).
2. Framework: Next.js (auto-detected).
3. Environment variables (Production, Preview, Development):

| Name | Value |
|---|---|
| `DATABASE_URL` | Neon pooled URL |
| `DIRECT_URL` | Neon direct URL |
| `AUTH_SECRET` | long random string |
| `ADMIN_PASSWORD` | your studio password |
| `BLOB_READ_WRITE_TOKEN` | from Vercel Blob |

4. Deploy.
5. From your machine, with Neon URLs in `.env`, run seed once so the admin user and placeholder content exist:

```bash
npx prisma db push
npx prisma db seed
```

6. Open the Vercel URL. Click the top-right dot, log in, edit, **Save Draft**, then **Publish**.

Netlify is not recommended for this App Router + Prisma + Blob setup.

## Admin studio

`/studio` (after login):

- Click text to edit
- Drag sections and projects
- Upload media
- Save Draft → Preview → Publish
- Restore from History

Public visitors only see the last published version.

## Stack

Next.js App Router, TypeScript, Tailwind CSS, Prisma + PostgreSQL, JWT admin sessions, Vercel Blob (production) or local files (development).
