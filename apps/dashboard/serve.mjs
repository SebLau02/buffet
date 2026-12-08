/**
 * Serves dist/ on :3001 (or $PORT) with the CORS header the host needs:
 * the host page loads remote.js from another origin with import().
 */
import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { extname, join, normalize } from "node:path"

const root = join(import.meta.dirname, "dist")
const port = Number(process.env.PORT) || 3001
const types = { ".js": "text/javascript", ".css": "text/css", ".map": "application/json" }

createServer(async (req, res) => {
  const path = normalize(new URL(req.url, "http://x").pathname).replace(/^(\.\.[/\\])+/, "")
  try {
    const body = await readFile(join(root, path))
    res.writeHead(200, {
      "Content-Type": types[extname(path)] ?? "application/octet-stream",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache",
    })
    res.end(body)
  } catch {
    res.writeHead(404, { "Access-Control-Allow-Origin": "*" }).end("Not found")
  }
}).listen(port, () => console.log(`dashboard remote on http://localhost:${port}/remote.js`))
