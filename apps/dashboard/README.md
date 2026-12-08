# Dashboard remote

Explained step by step in [Loading a remote at runtime](https://kadhar.dev/blog/micro-frontends-load-remote-at-runtime).

The Buffet dashboard as a **remote**: it's built and deployed on its own, and the host (`apps/host`) loads it from its own URL at runtime.

```bash
npm run dev -w dashboard    # build on change and serve dist/ on :3001
npm run build -w dashboard  # dist/remote.js and dist/remote.css
npm start -w dashboard      # serve dist/ on :3001
```

## How it works

`build.mjs` bundles `src/index.tsx` into one ES module, `dist/remote.js`, whose default export is the dashboard component. The Tailwind CLI writes the utilities it uses to `dist/remote.css`. The host's `loadRemoteApp` loads both with `import()` and a `<link>`.

Some modules must not be bundled twice: **react**, **react-dom**, **react/jsx-runtime** and **@buffet/core**. Two copies of React break hooks, and a second copy of `@buffet/core` would have its own, empty sign-in context. So the build replaces those imports with reads from `globalThis.__BUFFET_SHARED__`, the share scope the host fills before it loads a remote. That's why `useAuth()` here returns the user who signed in on the host.

Everything else (recharts, lucide icons) is bundled, so the dashboard can choose and upgrade those on its own.

The styles only include Tailwind's theme and utilities. The host provides the base styles and the token values, so the dashboard follows the host's light and dark themes.

## Deploying

Create a Vercel project from this repo with **Root Directory** `apps/dashboard`. `vercel.json` builds with Turborepo, serves `dist/` and adds the CORS header the host needs. Then set `NEXT_PUBLIC_DASHBOARD_URL` on the host's project to the dashboard's URL and redeploy the host.
