import react from '@vitejs/plugin-react'
import { config } from 'dotenv'
import { defineConfig } from 'vite'

config()

const parsedPort = Number.parseInt(process.env.PORT ?? '')
const port = Number.isNaN(parsedPort) ? 3000 : parsedPort

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    sourcemap: true,
    rolldownOptions: { output: { entryFileNames: 'assets/index-main-[hash].js' }, external: ['events'] },
    outDir: 'build',
  },
  server: { port },
})
