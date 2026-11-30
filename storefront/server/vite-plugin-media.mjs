/**
 * Mounts the media library backend into the Vite dev server, so `/api/media/*`
 * and `/media/*` answer from the same origin as the storefront during local
 * development. No download ever happens in the browser.
 */

import { createMediaStore } from './media-store.mjs'

export default function mediaPlugin() {
  const store = createMediaStore()

  return {
    name: 'coffee-lebas-media-library',
    configureServer(server) {
      store.ensureDir().catch((error) => {
        server.config.logger.error(`[media] cannot create ${store.mediaDir}: ${error.message}`)
      })
      server.middlewares.use((req, res, next) => {
        store.handler(req, res, next)
      })
    },
  }
}
