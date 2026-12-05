# Tarika Birch — Portfolio

Personal portfolio for Tarika Birch, software engineer. Live at **[tarikabirch.com](https://tarikabirch.com)**.

It covers experience, projects, design work, and awards & certificates.

## Tech

- React (built with Vite, tested with Vitest) with React Router (`HashRouter`)
- Tailwind CSS plus component stylesheets in `src/styles/`
- Material UI for the mobile menu drawer and certificate viewer
- AOS for scroll animations
- Hosted on GitHub Pages. GitHub Actions (`.github/workflows/deploy.yml`) runs the tests, build and accessibility checks on every pull request, and deploys on every push to `main`

## Project structure

```
public/
  assets/            images, logos, certificates, resume PDF
  CNAME              custom domain (kept here so every deploy includes it)
src/
  components/        pages (Home, Work, Awards, Contact) and cards
  data/              content: about, education, experience, work, awards
  styles/            per-component CSS
```

Most content changes only touch `src/data/`:

| File | What it holds |
|---|---|
| `about.js` | The "Who Am I?" cards. Optional `subtitle` adds a middle line; optional `url` makes the card a link |
| `education.js` | Degrees, in the same shape as `experience.js` |
| `experience.js` | Roles, dates, logos and the expandable highlights |
| `work.js` | Case studies, designs and projects. Every entry has its own article-style page at `/work/<id>`, with a taller gallery for designs. Entries can set optional `role` and `team`. `categories` drive the Work page filters, and `startDate`/`endDate` pick the home page's latest three |
| `awards.js` | Awards and certificates. Optional `image` opens a viewer; optional `url` adds a Verify link |

Issuer logos for awards and certificates are mapped by issuer name in `src/components/AwardCard.js`; issuers without a logo fall back to the generic icon.

## Scripts

```bash
npm start          # dev server at http://localhost:5173
npm test           # run tests in watch mode (npx vitest run for a single run)
npm run lint       # ESLint, including React hooks and jsx-a11y rules
npm run build      # production build into build/
npm run test:a11y  # axe accessibility check of every page in build/ (needs Python 3; first run: npx playwright install chromium)
```
