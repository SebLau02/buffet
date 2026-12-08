/**
 * Builds the dashboard remote into dist/:
 *   remote.js   one ES module whose default export is the dashboard component
 *   remote.css  the Tailwind utilities the dashboard uses
 *
 * React, react-dom and @buffet/core are not bundled. Their imports read the
 * host's copies from the share scope instead, so the page has one React and
 * the remote sees the host's sign-in. Everything else (recharts, icons) is
 * bundled, because the remote owns those choices.
 *
 *   node build.mjs           build once
 *   node build.mjs --watch   rebuild on change and serve dist/ on :3001
 */
import * as esbuild from "esbuild"
import { spawn } from "node:child_process"

const watch = process.argv.includes("--watch")
const SHARED = ["react", "react-dom", "react/jsx-runtime", "@buffet/core"]

const shareScope = {
  name: "buffet-share-scope",
  setup(build) {
    const filter = new RegExp(`^(${SHARED.map((s) => s.replace(/[/.]/g, "\\$&")).join("|")})$`)
    build.onResolve({ filter }, (args) => ({ path: args.path, namespace: "buffet-shared" }))
    build.onLoad({ filter: /.*/, namespace: "buffet-shared" }, (args) => ({
      contents: `
        const scope = globalThis.__BUFFET_SHARED__
        if (!scope || !scope[${JSON.stringify(args.path)}]) {
          throw new Error("The host didn't share ${args.path}. Load this remote with loadRemoteApp from @buffet/core.")
        }
        module.exports = scope[${JSON.stringify(args.path)}]`,
      loader: "js",
    }))
  },
}

const options = {
  entryPoints: ["src/index.tsx"],
  outfile: "dist/remote.js",
  bundle: true,
  format: "esm",
  target: "es2022",
  jsx: "automatic",
  minify: !watch,
  sourcemap: true,
  define: { "process.env.NODE_ENV": JSON.stringify(watch ? "development" : "production") },
  plugins: [shareScope],
  logLevel: "info",
}

const css = ["-i", "src/styles.css", "-o", "dist/remote.css", ...(watch ? ["--watch"] : ["--minify"])]

if (watch) {
  const ctx = await esbuild.context(options)
  await ctx.watch()
  spawn("tailwindcss", css, { stdio: "inherit", shell: true })
  await import("./serve.mjs")
} else {
  await esbuild.build(options)
  await new Promise((resolve, reject) =>
    spawn("tailwindcss", css, { stdio: "inherit", shell: true }).on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`tailwindcss exited with ${code}`)),
    ),
  )
}
