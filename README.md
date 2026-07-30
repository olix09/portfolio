# Oli Alemayehu — Portfolio Website

A dark-themed, fully responsive portfolio built with Next.js 16, Tailwind CSS 4, and Framer Motion.

---

## Quick Start

```bash
npm install
npm run dev
```

That's it. Open **http://localhost:3000** in your browser.

> The `postinstall` script automatically creates your `.env` file and sets up the database.

---

## Project Structure

```
portfolio/
├── public/
│   └── images/
│       └── profile.png          # Replace with your photo
├── prisma/
│   └── schema.prisma            # Database schema
├── scripts/
│   └── setup.js                 # Auto-runs after npm install
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts # Contact form endpoint
│   │   ├── globals.css          # Dark theme styles
│   │   ├── layout.tsx           # Root layout & SEO metadata
│   │   └── page.tsx             # Main page
│   ├── components/
│   │   ├── portfolio/           # Your portfolio sections
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/                  # shadcn/ui components
│   ├── hooks/
│   └── lib/
├── .env.example                 # Template for env variables
└── package.json
```

---

## Customization

All placeholder locations are marked with `PLACEHOLDER:` comments in the code. Quick reference:

| What | File | How |
|------|------|-----|
| **Profile photo** | `Hero.tsx` | Place your photo in `public/images/` and update the `src` prop |
| **Download CV** | `Hero.tsx` | Place PDF in `public/`, update `href`, uncomment `download` attribute |
| **LinkedIn links** | `Hero.tsx`, `Contact.tsx`, `Footer.tsx` | Replace `href="#"` with your LinkedIn URL |
| **Contact email** | `Contact.tsx` | Replace `hello@example.com` in the `contactLinks` array |
| **Projects** | `Projects.tsx` | Edit the `projects` array — titles, descriptions, tech, URLs |
| **Skills & stats** | `Skills.tsx`, `About.tsx` | Edit the arrays with your real data |
| **SEO metadata** | `layout.tsx` | Update the `metadata` export |
| **Contact form** | `api/contact/route.ts` | See the comment block for email/DB integration options |

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Check code quality |
| `npm run db:push` | Update database schema |
| `npm run db:reset` | Reset the database |

---

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com) for one-click deploy. Add environment variables there.

---

## Tech Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui**
- **Framer Motion** (scroll & hover animations)
- **Prisma** + **SQLite**
- **Lucide React** (icons)
- **Sonner** (toast notifications)
