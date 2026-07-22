# WINMAR West — Residential Reconstruction Training

Source code **and** a deployed backup of the training site published at
**https://winmarwest-residential-training.manus.space**

Exported from Manus and moved to GitHub on **2026-07-22** so the project is
safe independently of Manus.

## What's in this repo

```
/                     Editable source — the real Vite + React + TypeScript project.
  client/             Front end (React). Pages live in client/src/pages/.
  server/             Small Node server used for dev/preview.
  shared/             Code shared between client and server.
  package.json        Dependencies and scripts.
  vite.config.ts      Build config.
deployed-snapshot/    A frozen, self-contained copy of the LIVE site as it was
                      on 2026-07-22 (all images pulled local). Opens with no build
                      step — good as a guaranteed recovery copy.
```

The site is a **28-module** training program (each module has a lesson page, a
quiz, and a test). The reusable building blocks are
`client/src/components/ModuleTemplate.tsx`, `QuizTemplate.tsx`, and
`TestTemplate.tsx` — copy these to build new modules or new training sites.

## Run / edit the source

Requires [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io) (`npm i -g pnpm`).

```bash
pnpm install      # install dependencies (first time only)
pnpm dev          # start the dev server, then open the URL it prints
pnpm build        # produce a production build in dist/
```

## Just view the frozen snapshot (no build needed)

```bash
cd deployed-snapshot
python3 -m http.server 8000
# open http://localhost:8000
```

## Notes

- Hero/section images are referenced from Manus CDNs in the *source*; the
  `deployed-snapshot/` copy has them downloaded locally, so it renders even if
  those CDNs go away.
- The editable source was exported directly from Manus (the "Download as ZIP"
  option), so it is the same code Manus was building from.
