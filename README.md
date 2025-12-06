# TUBESYNC PRO

A modern React + TypeScript + Vite app for summarizing and interacting with videos. Built with Vite, React 19, TypeScript, TailwindCSS and supporting libraries (Framer Motion, Zustand, Lucide icons). This repo contains a clean, fast developer experience and a polished UI for video summarization, transcript viewing, and AI-driven features.

**Live demo:** Local dev server (see Run Locally)

---

**Quick Highlights**

- Fast dev server with Vite (HMR)
- TypeScript-first codebase
- TailwindCSS styling and glassmorphism UI
- Lightweight state via `zustand`
- Mockable AI service for offline development

**Prerequisites**

- Node.js 18+ (recommended) — verify with `node -v`
- npm 8+ or yarn — verify with `npm -v`
- Windows PowerShell (instructions below use PowerShell)

**Install & Run (development)**

- Open PowerShell and run:
  - `cd "d:\VibeCoding\TUBESYNC PRO"`
  - `npm install`
  - `npm run dev`
- Vite prints the local URL (default `http://localhost:5173`). Open it in your browser.

**Build & Preview (production)**

- Create production build:
  - `npm run build`
- Preview the production build locally:
  - `npm run preview`
- The preview server will show the production-optimized app.

**Useful NPM Scripts**

- `npm run dev` : Start Vite dev server (HMR).
- `npm run build` : Type-check and build production bundle.
- `npm run preview` : Preview the production build.
- `npm run lint` : Run ESLint across the codebase.

**Port In Use / Common Dev Errors**

- Error: `Port 5173 is already in use`
  - Find process using port:
    - `netstat -aon | findstr :5173`
  - Inspect PID:
    - `tasklist /FI "PID eq <PID>"`
  - Kill the process (if safe):
    - `taskkill /PID <PID> /F`
  - Alternatively, run dev server on a different port:
    - `npm run dev -- --port 3000`
  - Quick kill helper:
    - `npx kill-port 5173`
- Error: `The requested module '/src/types/video.ts' does not provide an export named 'VideoSummary'`
  - Cause: Type-only constructs (interfaces/types) vanish at runtime. If a file imports an interface with a normal import, Vite/browser will attempt to load a runtime export that doesn't exist.
  - Fix: Use a type-only import where the symbol is used only as a TypeScript type:
    - Replace `import { VideoSummary } from '../types/video';`
    - With `import type { VideoSummary } from '../types/video';`
  - Tip: Search repo for `import { VideoSummary` and other `interface` imports and convert to `import type`.

**Project Structure (important files)**

- `index.html` : App HTML + global error handlers
- `src/main.tsx` : App bootstrap
- `src/App.tsx` : Root component
- `src/pages/` : Main pages (e.g., `Dashboard`, `History`)
- `src/components/` : UI components and layout pieces
- `src/services/aiService.ts` : Mock AI + helper functions (type-only imports)
- `src/types/` : TypeScript interfaces and types
- `server/` : Optional Express/Node server and uploads folder

**Development Tips**

- Use `import type { ... }` for types-only imports to avoid runtime errors.
- If TypeScript type-checking is slow during builds, run `tsc -w` separately or configure `tsconfig` to speed up iteration.
- Add a script for alternate port if you frequently run multiple projects:
  - In `package.json` add `"dev:3000": "vite --port 3000"` then run `npm run dev:3000`.

**Styling & UI**

- TailwindCSS v4 for utility-first styling. Config in `tailwind.config.js`.
- Motion and micro-interactions via `framer-motion`.
- Icons via `lucide-react`.

**Troubleshooting Checklist**

- Ensure `node -v` >= 18.
- If dependencies fail to install, delete `node_modules` and `package-lock.json` then `npm install`.
- On runtime import errors, inspect imports for `import` vs `import type`.
- If the dev server doesn't reload, ensure no heavy process is blocking port or a misconfigured `vite.config.ts` exists.

**Contributing**

- Fork, create a feature branch, add tests if appropriate, open a PR.
- Keep commits small and focused; reference issues in commit messages and PRs.

**Optional Improvements**

- Hook up a real backend or external AI provider (OpenAI, Azure, etc.)
- Add E2E tests (Cypress/Playwright).
- Add CI (GitHub Actions) for lint/build on push.

**License & Contact**

- License: (Choose and add your preferred license here)
- Maintainer: Add your name and contact details here.

---

Thanks for using TUBESYNC PRO! If you want, I can:

- Overwrite `README.md` for you using PowerShell (see command below).
- Add a `dev:3000` script to `package.json`.
- Scan the repo and automatically fix any other `import` → `import type` mismatches.
