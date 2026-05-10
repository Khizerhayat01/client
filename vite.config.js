import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// ✅ CHANGE 4: Import dotenv to read PORT from .env file
import dotenv from 'dotenv'

// Load environment variables from parent .env
dotenv.config({ path: '../.env' })

// ✅ CHANGE 5: Dynamically read PORT from .env (default to 3000)
const backendPort = process.env.PORT || 3000

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        // ✅ CHANGE 6: Use dynamic port instead of hardcoded 3000
        target: `http://localhost:${backendPort}`,
      }
    }
  }
})
