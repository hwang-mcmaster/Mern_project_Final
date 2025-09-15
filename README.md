This is my personal portfolio site built with Next.js 14, MongoDB, Tailwind CSS, and NextAuth.
It’s a full-stack app where I can showcase projects, manage them with a simple admin panel, and keep everything backed by a real database.


What it does

Displays featured projects on the homepage.
Shows all projects on a dedicated /projects page.
Includes an admin dashboard at /admin where I can add, edit, or delete projects.
Secure login with GitHub authentication (only I can sign in).

framework/tech used
Next.js 14/ MongoDB + Mongoose/ Tailwind CSS/ NextAuth/ Docker Compose

HOW TO USE IT
in bash:
git clone https://github.com/<your-username>/nextjs-portfolio.git
cd nextjs-portfolio

# Install dependencies
npm install

# Run MongoDB and set ups
docker compose up -d
cp .env.example .env.local
npm run dev

Then you should open http://localhost:3000/ with admin access :)
