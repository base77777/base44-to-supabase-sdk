/**
 * Standalone media server (production / any Node host).
 *
 *   node server/media-server.mjs          # MEDIA_PORT=8000 by default
 *
 * The same handler is mounted into the Vite dev server for local previews
 * (see server/vite-plugin-media.mjs), so the endpoints behave identically in
 * both places.
 */

import http from 'node:http'
import { createMediaStore } from './media-store.mjs'

const port = Number(process.env.MEDIA_PORT || 8000)
const store = createMediaStore()

await store.ensureDir()

http
  .createServer((req, res) => {
    store.handler(req, res, () => {
      res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify({ error: 'not found' }))
    })
  })
  .listen(port, '0.0.0.0', () => {
    console.log(`[media] library ready on http://0.0.0.0:${port} (dir: ${store.mediaDir})`)
  })
