import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
    host: true,
  },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    nitro({ debug: true, logLevel: 4, preset: 'bun' }),
    viteReact(),
  ],
})

export default config
