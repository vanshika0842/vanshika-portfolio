# Vanshika Sharma — Portfolio

React + TypeScript + Vite + Tailwind CSS v4, with Framer Motion and React Three Fiber (Three.js / Drei).

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Content

All content lives in **`src/data/portfolio.ts`** and comes from the resume.

- **GitHub:** the resume has no GitHub URL, so GitHub buttons/stats are hidden. Set `profile.github` (e.g. `https://github.com/your-username`) and they appear automatically, along with real public-repo stats and recent repositories from the GitHub API.
- **Project links:** add `repo` and/or `live` to any project in `projects` to show Source / Live buttons.
- **Resume PDF:** `public/Vanshika_Sharma_Resume.pdf` (replace with your own export any time, keep the file name).

## Deploy to Vercel

Push to GitHub, import the repo in Vercel (framework preset: Vite). `vercel.json` is already included. Or run `npx vercel` from this folder.
