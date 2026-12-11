# Michael Jokich | Portfolio

**Live site: [michaeljokich.github.io](https://michaeljokich.github.io)**

My personal portfolio as a Junior IoT Engineer. It showcases my embedded, IoT and AI projects, my experience and my education. I built it from scratch with React and TypeScript to learn modern frontend development, using the same workflow a professional team would: feature branches, pull requests, automated checks and continuous deployment.

## Built with

- **React 19** and **TypeScript** (strict mode)
- **Vite** for the dev server and production build
- **Plain CSS** with custom properties (no UI framework)
- **Vitest** and **React Testing Library** for tests
- **ESLint** with `typescript-eslint`
- **GitHub Actions** for CI and deployment to **GitHub Pages**

## Features

- **Project filter:** chips filter the projects by technology
- **Project detail view:** an accessible modal built on the native `<dialog>` element, with photo galleries, demo videos and links to code
- **Scroll effects:** the nav highlights the current section, and sections fade in as they scroll into view (both use `IntersectionObserver`)
- **Accessibility:** semantic landmarks, keyboard navigation, visible focus styles and `prefers-reduced-motion` support
- **Performance:** WebP images, lazy loading, and videos that only load on play. It scores 100 in all four Lighthouse categories.

## How it's built

Every change goes through a pull request. CI runs three checks on each one:

1. **Tests:** `npm test`
2. **Lint:** `npm run lint`
3. **Type check:** `npm run typecheck`

A merge to `main` triggers a GitHub Actions workflow that builds the site and deploys it to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local address that Vite prints (usually http://localhost:5173).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the production site into `dist/` |
| `npm test` | Run the test suite |
| `npm run lint` | Lint all files |
| `npm run typecheck` | Check types without building |

## Project structure

```
src/
  components/   React components (Hero, Projects, ProjectDialog, Navbar, ...)
  data/         Typed content: projects, skills, experience, education
  hooks/        Custom hooks (useActiveSection)
public/
  images/       Project photos (WebP)
  videos/       Demo clips
```

Content lives in `src/data/`, separate from the components. Adding a project or skill means editing a data file, not the UI code.

## Contact

The best ways to reach me are on the [live site](https://michaeljokich.github.io/#contact).
