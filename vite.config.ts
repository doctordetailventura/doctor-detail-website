import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const drDetail = 'doctor=detail-website';

export default defineConfig({
  plugins: [react()],
  //set base path for github pages
  base: `/${drDetail}/`,
})
