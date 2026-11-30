# Sabyasachi Seal — Google-inspired portfolio

A Google Search–inspired, interactive portfolio for Sabyasachi Seal: GenAI and ML engineering, cloud systems, selected work, technical writing, and community stories.

## Run locally

```sh
yarn install
yarn dev
```

Open `http://localhost:3000`.

## Verify

```sh
npx tsc --noEmit
yarn build
yarn start
```

## Architecture

- **Next.js pages router** with server-rendered routes and shared metadata.
- **Vercel** is the supported production target; API routes require the Next.js server runtime.
- `/` is the interactive overview. `/?q=...` is a bookmarkable, server-rendered search-results URL with static result fallbacks if the AI service is unavailable.
- `constants/navigation.ts` is the shared primary-navigation registry.
- `src/skills/skillData.ts` is the curated evidence map: relationship counts are not proficiency scores.
- Three.js is dynamically loaded only when 3D is requested. Scenes pause offscreen and release owned resources and WebGL contexts on teardown.
- **Collect the Facts** is available from the homepage, playground launcher, command palette, and dock. It supports mouse, touch, and keyboard controls.
- Reduced-motion preferences are respected automatically; there is no separate calm-mode toggle.

## Deployment

Push to `main` to deploy through the connected Vercel project. Production: https://www.sabyasachiseal.com/

Static export and alternate Netlify/GitHub Pages deployments are not supported: the app uses server-side rendering, API routes, and Next.js image optimization.
