# Rahul Sahu — Senior Software Engineer Portfolio

A premium, modern, interactive personal developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Optimized specifically as a high-performance **static website for GitHub Pages** (zero backend, zero database, zero runtime Node.js requirement).

---

## ⚡ Key Highlights & Architecture

- **Static & Fast**: Bundles into clean static HTML/CSS/JS in `dist/`. Compatible with GitHub Pages (`username.github.io` or custom domains).
- **Decoupled Data Configuration**: All portfolio content (profile, experience, skills, projects, case studies, build log, mentorship, social work, articles) is isolated in pure TypeScript data files in `src/data/`. You can update your entire website without touching component UI code.
- **Dark-First Modern Aesthetics**: Glassmorphic panels, subtle ambient glows, responsive typography, accessible color contrast, and smooth transitions.
- **Interactive Engineering Pipeline**: Interactive visual demonstrating `Code → AI → Automation → Product` with live code inspections.
- **Technical Case Studies**: Featured projects open a full architectural case study modal structured as: *Problem $\rightarrow$ Approach $\rightarrow$ Architecture $\rightarrow$ Technology $\rightarrow$ Implementation $\rightarrow$ Outcome*.
- **Live GitHub API Integration**: Seamlessly fetches public repositories with a resilient fallback if GitHub's rate limit is reached.
- **Zero Hallucination / Genuine Identity**: No fake statistics, fake awards, or fabricated claims. Built to reflect **"Engineer + Builder + Problem Solver + Human"**.

---

## 🗂️ Project Structure

```
d:/rahul_portfolio/
├── public/
│   ├── favicon.svg          # Modern stylized R icon
│   ├── robots.txt           # SEO robots configuration
│   ├── sitemap.xml          # Search engine sitemap
│   └── 404.html             # GitHub Pages SPA redirect handler
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.tsx             # Frosted sticky nav with active section spy
│   │   │   ├── Footer.tsx             # Brand, links, and back-to-top
│   │   │   ├── ThemeToggle.tsx        # Light/Dark mode switcher
│   │   │   ├── ScrollProgress.tsx     # Top gradient scroll progress indicator
│   │   │   ├── SectionHeading.tsx     # Unified section title & badge styling
│   │   │   ├── Badge.tsx              # Reusable tag & badge component
│   │   │   └── Toast.tsx              # Action feedback toast notification
│   │   └── modals/
│   │       └── ProjectDetailModal.tsx # Full technical case study modal
│   ├── sections/
│   │   ├── HeroSection.tsx            # Hero with status pill and quick CTAs
│   │   ├── InteractivePipelineVisual.tsx # Interactive engineering pipeline
│   │   ├── AboutSection.tsx           # Story, principles, and engineering pillars
│   │   ├── ExperienceSection.tsx      # Timeline (Annalect, HCL, Prospecta, IKM)
│   │   ├── SkillsSection.tsx          # Categorized technical expertise
│   │   ├── ThingsIBuildSection.tsx    # Engineering capabilities & domains
│   │   ├── ProjectsSection.tsx        # Filterable project showcase & case studies
│   │   ├── GitHubActivitySection.tsx  # Live public repository viewer
│   │   ├── BuildLogSection.tsx        # Experiments & technical research notes
│   │   ├── MentorshipSection.tsx      # Helping job seekers & developers
│   │   ├── SocialWorkSection.tsx      # Beyond code & community impact
│   │   ├── ArticlesSection.tsx        # Technical writing & insights
│   │   └── ContactSection.tsx         # Mailto & copy email CTA
│   ├── data/                          # ⭐️ EDIT CONTENT HERE
│   │   ├── profile.ts                 # Personal info, headline, email, socials
│   │   ├── experience.ts              # Career timeline & responsibilities
│   │   ├── skills.ts                  # Categorized skills & frameworks
│   │   ├── thingsIBuild.ts            # Capabilities & domain cards
│   │   ├── projects.ts                # Projects & case study architecture
│   │   ├── githubRepos.ts             # Static fallback repositories
│   │   ├── buildLog.ts                # Research log & experiment entries
│   │   ├── mentorship.ts              # Guidance pillars for job seekers
│   │   ├── socialWork.ts              # Community & social initiatives
│   │   └── articles.ts                # Blog posts & technical articles
│   ├── hooks/
│   │   ├── useTheme.ts                # Dark/light theme state & persistence
│   │   ├── useGitHubRepos.ts          # GitHub REST API fetcher with fallback
│   │   └── useScrollSpy.ts            # Dynamic section link tracking
│   ├── types/
│   │   └── portfolio.ts               # Complete TypeScript interfaces
│   ├── lib/
│   │   └── utils.ts                   # Class merge & clipboard helpers
│   ├── index.css                      # Tailwind base & CSS variables
│   ├── App.tsx                        # Application composition
│   └── main.tsx                       # React 18 DOM entry point
├── package.json
├── tsconfig.json
├── vite.config.ts                     # Configured with relative base './'
├── tailwind.config.js
└── README.md
```

---

## 🛠️ Quick Start & Local Development

### 1. Install dependencies
```bash
npm install
```

### 2. Run local development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build static production bundle
```bash
npm run build
```
This generates the optimized static files in the `dist/` directory.

---

## 🚀 GitHub Pages Deployment Guide

### Option A: Automatic GitHub Actions Deployment (Recommended)

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. Create a GitHub Actions workflow file at `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write

   concurrency:
     group: "pages"
     cancel-in-progress: true

   jobs:
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - name: Checkout
           uses: actions/checkout@v4

         - name: Set up Node.js
           uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: 'npm'

         - name: Install dependencies
           run: npm ci

         - name: Build
           run: npm run build

         - name: Setup Pages
           uses: actions/configure-pages@v4

         - name: Upload artifact
           uses: actions/upload-pages-artifact@v3
           with:
             path: './dist'

         - name: Deploy to GitHub Pages
           id: deployment
           uses: actions/deploy-pages@v4
   ```

3. In your GitHub repository settings:
   - Go to **Settings** $\rightarrow$ **Pages**.
   - Under **Build and deployment** $\rightarrow$ **Source**, choose **GitHub Actions**.

### Option B: Custom Domain
If using a custom domain (e.g. `rahulsahu.dev`):
- Add a `CNAME` file containing your domain inside `public/` (e.g., `public/CNAME`).
- Update your DNS settings with your domain registrar.

---

## 📝 Configuration & Placeholders Checklist

Below is the list of files and placeholders you should customize with your actual details:

| File | Placeholder / Field | Description |
| :--- | :--- | :--- |
| `src/data/profile.ts` | `YOUR_GITHUB_USERNAME` | Your GitHub handle (e.g., `rahul-sahu`) |
| `src/data/profile.ts` | `YOUR_LINKEDIN_URL` | Your LinkedIn profile URL or handle |
| `src/data/profile.ts` | `YOUR_EMAIL` | Your contact email (e.g., `rahul@example.com`) |
| `src/data/profile.ts` | `YOUR_DOMAIN` | Your custom website or GitHub Pages URL |
| `src/data/experience.ts` | `period` / `location` | Specific dates and locations for Annalect, HCL, Prospecta, IKM |
| `src/data/projects.ts` | `githubUrl` / `liveUrl` | Real GitHub repo & demo links for your actual projects |
| `src/data/articles.ts` | `url` | Real links to your published blog posts / articles |
| `index.html` | `YOUR_DOMAIN` | Canonical and OpenGraph URL |
| `public/robots.txt` | `YOUR_DOMAIN` | Sitemap URL |
| `public/sitemap.xml` | `YOUR_DOMAIN` | Main site URL |

---

## ♿ Accessibility & Performance Standards

- **Semantic HTML5**: Native `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, `<dialog>` ARIA attributes.
- **Keyboard Navigation**: All interactive elements have high-contrast focus rings (`focus-visible`). Modals support `Escape` key close and background click dismiss.
- **Motion Preferences**: Respects `prefers-reduced-motion` at the CSS level.
- **Zero Runtime Dependencies**: No heavy external CSS libraries or bloated runtime scripts.
