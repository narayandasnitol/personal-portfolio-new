# Narayan Das Nitol — Portfolio

Personal portfolio website for **Narayan Das Nitol**, QA Engineer III, built with React + Vite.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (localhost:5173)
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Experience.jsx          # Timeline + Slack showcase + Analytics dashboard
│   ├── AutomationDashboard.jsx # TS Automation Analytics dashboard component
│   ├── Skills.jsx
│   ├── Projects.jsx            # GitHub automation projects
│   ├── Education.jsx
│   ├── Interests.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── SectionHeader.jsx
├── data/
│   └── portfolioData.js        # ← All content lives here
├── App.jsx
├── main.jsx
└── index.css

public/
└── logos/                      # Company & institution logos
    ├── kinetik.webp
    ├── selise.webp
    ├── yotech.jpg
    ├── aust.jpg
    ├── jcpsc.jpg
    └── bgpsc.jpg
```

---

## Updating Content

**All content is managed from a single file:** `src/data/portfolioData.js`

### Add a new job

```js
// In the experience array — add at the top, set current: true
{
  id: 4,
  role: 'Senior QA Engineer',
  type: 'Remote',                              // 'Remote' | 'Hybrid' | 'On-site'
  company: 'New Company',
  companyUrl: 'https://newcompany.com/',
  logo: '/logos/newcompany.png',              // drop file in public/logos/
  initials: 'NC',                             // shown if logo fails to load
  logoColor: 'from-purple-500 to-purple-700', // Tailwind gradient classes
  location: 'City, Country',
  duration: 'May 2026 – Present',
  current: true,                              // set old current job to false
  highlight: { value: '90%', label: 'Some achievement', icon: '🚀' },
  description: ['Did this...', 'Built that...'],
  tech: ['Playwright', 'TypeScript'],
}
```

### Add a new project

```js
// In the projects array
{
  id: 11,
  name: 'Project Name',
  repo: 'repo-name',
  url: 'https://github.com/narayandasnitol/repo-name',
  description: 'What it does...',
  language: 'TypeScript',
  topics: ['playwright', 'automation'],
}
```

### Add a new education entry

```js
// In the education array
{
  id: 4,
  degree: 'Degree Name',
  institution: 'Institution Name',
  location: 'City, Country',
  duration: '2020 – 2022',
  result: 'GPA: 4.00 / 4.00',
  type: 'Masters',
  icon: '🎓',
  logo: '/logos/institution.png',
  initials: 'INST',
  color: 'from-blue-600 to-blue-800',
}
```

After any change, rebuild:

```bash
npm run build
```

Then deploy the `dist/` folder to your hosting provider (Netlify, Vercel, GitHub Pages, etc.).

---

## Deployment (Netlify / Vercel)

**Vercel:**
```
Build Command:  npm run build
Output Dir:     dist
```

**Netlify:**
```
Build Command:  npm run build
Publish Dir:    dist
```

Add a `_redirects` file inside `public/` for SPA routing on Netlify:
```
/*  /index.html  200
```

---

## Features

- Dark / light mode toggle
- Animated section transitions (Framer Motion)
- Auto-scrolling tech stack marquee
- **Experience** — interactive Slack notification showcase with 3 tabs:
  - ✅ All Passed — successful test run report
  - ❌ With Failures — failure report with auto Jira bug creation
  - 📊 Analytics — custom automation analytics dashboard
- **Projects** — 10 GitHub automation repos with language filters
- **Education** — institution logos with graceful fallback to initials
- Fully responsive (mobile → desktop)

---

## License

Personal portfolio — all rights reserved.
