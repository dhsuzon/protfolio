# Dider Hussain Suzon — Portfolio

A modern, fully-responsive developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **daisyUI 5**. Designed in a clean, dark, dashboard-style theme.

> Live: _add your deployed URL here once published on Vercel / Netlify._

---

## ✨ Features

- **Hero section** with name, designation, professional photo (`next/image`), resume download, and social links (GitHub, LinkedIn, Email).
- **About Me** — programming journey, preferred work, hobbies & interests.
- **Skills** in 4 graphical categories (Frontend, Backend & DBs, Core Foundations & Languages, Familiar & Cloud Tools). Every skill card links to its official documentation.
- **Education** card (Diploma in Engineering · Computer Technology · CGPA 3.45).
- **Projects** — 3 featured projects in card format with thumbnails. Each card opens a dedicated detail page (`/project/[id]`) showing tech stack, description, live link, GitHub repo, core challenge, and **potential improvements / future plans**.
- **Contact section** — Email (Gmail composer), Phone (`tel:`), WhatsApp (`wa.me`).
- **Footer** with credit line.
- **Fully responsive** at 320 px → 1536 px+ (mobile, tablet portrait, tablet landscape, laptop, desktop).
- **Smooth scrolling** + sticky backdrop-blur navbar with a hamburger menu under `xl`.
- **SEO metadata** set in `app/layout.jsx`.
- **Static export** of project detail pages via `generateStaticParams`.

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI Library | [React 19](https://react.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + [daisyUI 5](https://daisyui.com) |
| Fonts | Geist Sans & Geist Mono via `next/font/google` |
| Icons | Inline SVG, [Simple Icons CDN](https://simpleicons.org/), [Devicon](https://devicon.dev/) |
| Image optimization | `next/image` |
| Deployment target | Vercel / Netlify |

---

## 📁 Project Structure

```
protfolio/
├── public/
│   ├── profile_image.png       # Hero photo
│   ├── resume.pdf              # Replace with your real resume
│   └── *.svg                   # Default Next.js SVGs
├── src/
│   └── app/
│       ├── layout.jsx          # Root layout, metadata, fonts
│       ├── page.jsx            # Home page (Hero → Skills → Projects → Contact)
│       ├── globals.css         # Tailwind + daisyUI + dark theme base
│       ├── Navbar.jsx          # Sticky responsive navbar
│       ├── Hero.jsx            # Hero section
│       ├── Skills.jsx          # About + Skills + Education
│       ├── Projects.jsx        # Projects grid
│       ├── projectsData.js     # Centralized project data
│       └── project/
│           └── [id]/
│               └── page.jsx    # Dynamic project detail page
├── AGENTS.md
├── CLAUDE.md
├── next.config.mjs
├── postcss.config.mjs
├── jsconfig.json
├── eslint.config.mjs
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.18+ (Node 20+ recommended)
- npm 9+

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (Turbopack)
npm run dev
#   → http://localhost:3000

# 3. Build for production
npm run build

# 4. Run the production build locally
npm start

# 5. Lint
npm run lint
```

---

## ✏️ Customizing the Portfolio

| Want to change… | Edit |
|---|---|
| Your name, designation, hero copy | `src/app/Hero.jsx` |
| Your profile photo | Replace `public/profile_image.png` |
| Your resume | Replace `public/resume.pdf` |
| Social links | `socialLinks` array in `src/app/Hero.jsx` |
| About / journey / hobbies | `src/app/Skills.jsx` (top of file) |
| Skills & categories | `skillsData` array in `src/app/Skills.jsx` |
| Education | `AcademicCard` component in `src/app/Skills.jsx` |
| Projects (add / edit / remove) | `src/app/projectsData.js` — drives both card grid and detail pages |
| Contact channels | `contactChannels` array in `src/app/page.jsx` |
| Page metadata / title | `src/app/layout.jsx` |
| Footer text | `src/app/page.jsx` & `src/app/project/[id]/page.jsx` |

### Adding a new project

Add a new entry to `src/app/projectsData.js`:

```js
{
  id: "my-new-project",                 // becomes /project/my-new-project
  title: "My New Project",
  summary: "...",
  tech: ["Next.js", "MongoDB", "..."],
  techShort: ["Next.js", "MongoDB"],    // chips shown on the card
  live: "https://...",
  repo: "https://github.com/.../...",
  challenge: "...",
  improvements: ["...", "...", "..."],
  image: "https://placehold.co/1200x630/...",
  cardImage: "https://placehold.co/800x500/...",
}
```

That's it — the card automatically appears in `Projects.jsx` and `next build` generates a static `/project/my-new-project` route.

---

## 📱 Responsiveness

Verified breakpoints (Tailwind defaults):

| Label | Width | Behavior |
|---|---|---|
| Mobile | 320–639 px | Single column, hamburger nav, `text-3xl` H1 |
| Tablet (portrait) | 640–767 px (`sm`) | Larger type, "Hire Me" appears |
| Tablet (landscape) | 768–1023 px (`md`) | 2-col skills, 2-col projects, 3-col contact |
| Laptop | 1024–1279 px (`lg`) | 7+5 hero split, 4-col skills, 3-col projects |
| Desktop | 1280 px+ (`xl`) | Full horizontal nav with all 6 links |

Defensive `overflow-x: hidden` is applied on `html`/`body` so a wide image or long string can never trigger horizontal scroll.

---

## 🚢 Deployment

### Vercel (recommended)
1. Push the repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No env vars required.
4. Deploy → done. You get a `*.vercel.app` URL.

### Netlify
1. Push to GitHub.
2. New site → Import from Git → pick the repo.
3. Build command: `npm run build`. Publish directory: `.next`.
4. Install the official [Netlify Next.js plugin](https://docs.netlify.com/integrations/frameworks/next-js/overview/) if not auto-suggested.

---

## ✅ Submission Checklist

- [x] Responsive navbar with all sections
- [x] Designation + photo
- [x] Resume download button (placeholder PDF — **replace before submitting**)
- [x] Social links (GitHub, LinkedIn, Email)
- [x] About Me with journey, work preferences, hobbies
- [x] Skills section (categorized + graphical)
- [x] Educational qualification
- [x] ≥3 projects with detail pages (tech, description, live, repo, challenges, improvements)
- [x] Contact (Email, Phone, WhatsApp)
- [x] Footer
- [x] Fully responsive across all devices
- [ ] Real `resume.pdf` placed in `public/`
- [ ] Deployed live URL added at the top of this README

---

## 📄 License

Personal portfolio — feel free to fork and adapt for your own use. Please replace personal content (name, photo, projects, links) with your own.

---

**Author:** Dider Hussain Suzon · Sylhet, Bangladesh
**Contact:** [diderhossainsuzon@gmail.com](mailto:diderhossainsuzon@gmail.com)
**GitHub:** [@dhsuzon](https://github.com/dhsuzon) · **LinkedIn:** [/in/dider-hossain-suzon](https://www.linkedin.com/in/dider-hossain-suzon/)
