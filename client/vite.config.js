import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // using proxy to avoid CORS issue(this is only good for development purpose for production we can do it from backend) 
//   server: {
//     proxy: {
//       "/api": {
//         target: "http://localhost:4000",
//         changeOrigin: true,
//     }
//   }
// }
})
