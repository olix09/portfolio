# Oli Alemayehu — Portfolio Website

A dark-themed, fully responsive portfolio website built with Next.js 16, Tailwind CSS 4, and Framer Motion.

---

## Quick Start

### 1. Prerequisites

Install one of these runtimes:

- **Node.js** v18+ — [download here](https://nodejs.org/)
- **Bun** (recommended, faster) — `curl -fsSL https://bun.sh/install | bash`

### 2. Install Dependencies

```bash
cd portfolio
npm install
```

> If you use Bun: `bun install`

### 3. Set Up the Database

This project uses SQLite via Prisma. Create a `.env` file in the project root:

```env
DATABASE_URL="file:./db/custom.db"
```

Then push the schema to create the database:

```bash
npm run db:push
```

> If you use Bun: `bun run db:push`

### 4. Start the Development Server

```bash
npm run dev
```

> If you use Bun: `bun run dev`

### 5. Open in Browser

Visit **http://localhost:3000** in your browser.

---

## Project Structure

```
portfolio/
├── public/
│   └── images/
│       └── profile.png          # Your profile photo (replace with yours)
├── prisma/
│   └── schema.prisma            # Database schema
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts     # Contact form API endpoint
│   │   ├── globals.css          # Global styles & dark theme
│   │   ├── layout.tsx           # Root layout (metadata, fonts)
│   │   └── page.tsx             # Main page (assembles all sections)
│   ├── components/
│   │   ├── portfolio/
│   │   │   ├── Navbar.tsx       # Navigation bar (desktop + mobile)
│   │   │   ├── Hero.tsx         # Hero section (name, bio, photo)
│   │   │   ├── Services.tsx     # Services cards (4 cards)
│   │   │   ├── About.tsx        # About me (process + stats)
│   │   │   ├── Skills.tsx       # Skills grid (4 categories)
│   │   │   ├── Projects.tsx     # Projects showcase (3 cards)
│   │   │   ├── Contact.tsx      # Contact form + direct links
│   │   │   └── Footer.tsx       # Footer with social icons
│   │   └── ui/                  # shadcn/ui component library
│   ├── hooks/                   # Custom React hooks
│   └── lib/
│       ├── db.ts                # Prisma database client
│       └── utils.ts             # Utility functions
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Customization Guide

All placeholder locations are marked with `PLACEHOLDER:` comments in the source code. Here's a quick reference:

### Profile Photo
- **File:** `src/components/portfolio/Hero.tsx`
- **What:** Replace `/images/profile.png` with your own photo path
- **Steps:** Place your photo in `public/images/` and update the `src` prop

### Download CV Button
- **File:** `src/components/portfolio/Hero.tsx`
- **What:** The "Download CV" button currently links to `/`
- **Steps:** Place your CV in `public/` (e.g., `public/oli-cv.pdf`), update `href` to `/oli-cv.pdf`, and uncomment the `download` attribute

### Social Links (LinkedIn)
- **Files:** `Hero.tsx`, `Contact.tsx`, `Footer.tsx`
- **What:** LinkedIn links are set to `href="#"`
- **Steps:** Replace with your actual LinkedIn URL (e.g., `https://linkedin.com/in/oli-alemayehu`)

### Contact Email
- **File:** `src/components/portfolio/Contact.tsx`
- **What:** Email is set to `hello@example.com`
- **Steps:** Replace with your real email address in the `contactLinks` array

### Projects
- **File:** `src/components/portfolio/Projects.tsx`
- **What:** 3 placeholder project cards with generic data
- **Steps:** Edit the `projects` array — update titles, descriptions, tech stacks, GitHub URLs, and live demo URLs. Add project screenshots to `public/images/projects/`

### Contact Form Email Delivery
- **File:** `src/app/api/contact/route.ts`
- **What:** Form submissions are currently logged to the console only
- **Steps:** See the comment block in the file for 3 integration options:
  1. **Resend** (email service) — `bun add resend`, set `RESEND_API_KEY` in `.env`
  2. **Prisma** (save to database) — add a model to `schema.prisma`, run `db:push`
  3. **Formspree** (third-party) — sign up and point the fetch URL to your form endpoint

### SEO Metadata
- **File:** `src/app/layout.tsx`
- **What:** Title, description, keywords, OpenGraph tags
- **Steps:** Update the `metadata` export with your actual information

### Skills & Stats
- **Files:** `src/components/portfolio/Skills.tsx`, `src/components/portfolio/About.tsx`
- **What:** Edit the skill categories/arrays and stat values to match your real experience

---

## Available Scripts

| Command               | Description                          |
| --------------------- | ------------------------------------ |
| `npm run dev`         | Start development server (port 3000) |
| `npm run lint`        | Run ESLint to check code quality     |
| `npm run db:push`     | Push Prisma schema to SQLite database|
| `npm run db:generate` | Generate Prisma client               |
| `npm run db:reset`    | Reset the database                   |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Animations:** Framer Motion
- **Database:** SQLite via Prisma ORM
- **Icons:** Lucide React
- **Notifications:** Sonner

---

## Deploying

### Vercel (Recommended)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Add your environment variables (e.g., `DATABASE_URL`, `RESEND_API_KEY`)
4. Click **Deploy**

> **Note:** For production with a database, consider switching to PostgreSQL/MySQL (update `prisma/schema.prisma` provider).

### Other Platforms

This project uses `output: "standalone"` in `next.config.ts`, so it can be deployed to any platform that supports Node.js (Docker, Railway, Fly.io, etc.).
