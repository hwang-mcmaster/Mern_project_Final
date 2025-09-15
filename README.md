# Next.js Portfolio (MERN + NextAuth)

A minimal full-stack portfolio with Next.js 14 (App Router), MongoDB (Mongoose), Tailwind, and NextAuth GitHub login. Includes CRUD for Projects and an Admin UI.

## Quick Start
1. **Clone & Install**
   ```bash
   git clone <this-repo> nextjs-portfolio && cd nextjs-portfolio
   npm i
   ```
2. **Run MongoDB**
   ```bash
   docker compose up -d
   ```
3. **Env**
   ```bash
   cp .env.example .env.local
   # fill MONGODB_URI, NEXTAUTH_SECRET, GITHUB_ID/SECRET
   ```
4. **Dev**
   ```bash
   npm run dev
   ```
5. Go to http://localhost:3000

## Admin Access
- Open `/admin` and sign in with GitHub.
- Optionally restrict admins by GitHub username via `ADMIN_GITHUB_LOGINS`.

## API
- `GET /api/projects` → list
- `POST /api/projects` → create
- `GET /api/projects/:id` → read
- `PUT /api/projects/:id` → update
- `DELETE /api/projects/:id` → delete

## Model
```ts
{
  slug: string; // unique
  title: string;
  description: string;
  tags?: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured?: boolean;
}
```

## Deploy Notes
- Set environment variables on your host (Vercel, Render, etc.).
- Consider a separate MongoDB Atlas cluster for production.
