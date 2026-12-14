import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const googleClientId = env.VITE_GOOGLE_CLIENT_ID
  const invalidGoogleClientIds = new Set([
    'YOUR_GOOGLE_CLIENT_ID_HERE',
    'your_google_client_id.apps.googleusercontent.com',
  ])

  if (
    mode === 'production' &&
    (!googleClientId || invalidGoogleClientIds.has(googleClientId))
  ) {
    throw new Error(
      'VITE_GOOGLE_CLIENT_ID is required for a production build. Set it in the deployment environment before running docker compose build.'
    )
  }

  return {
    plugins: [react()],
    server: {
      headers: {
        "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
        "Cross-Origin-Embedder-Policy": "credentialless",
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            utils: ['axios', 'socket.io-client']
          },
        },
      },
    },
  }
})
