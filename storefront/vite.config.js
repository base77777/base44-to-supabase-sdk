import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mediaPlugin from './server/vite-plugin-media.mjs'

// Sandbox preview: the platform proxies port 3000 through a rotating sandbox host.
// The allowlist is only extended when BASE44_PREVIEW_MODE is exactly "1", so the
// production/dev behaviour outside the sandbox is unchanged.
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN
const previewAllowedHosts =
  process.env.BASE44_PREVIEW_MODE === '1' && sandboxDomain ? [`.${sandboxDomain}`] : undefined

export default defineConfig({
  plugins: [react(), mediaPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: previewAllowedHosts,
    watch: {
      usePolling: true,
      interval: 300,
      // Imported media lands in ./media; never let it trigger an HMR reload.
      ignored: ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/media/**'],
    },
  },
})
