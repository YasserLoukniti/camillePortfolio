import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 4202,
    open: true,
    watch: {
      // Sources brutes (non utilisées par le site) : des fichiers verrouillés en cours de copie font planter le watcher
      ignored: ['**/public/projects/**'],
    },
  }
})
