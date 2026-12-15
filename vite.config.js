import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

const caseStudyPages = [
  'ubl-rozgar-referral-program',
  'jira-project-delivery-management',
  'facial-liveness-biometric-verification',
  'data-analytics-reporting'
]

const input = { main: resolve(process.cwd(), 'index.html') }
caseStudyPages.forEach((slug) => {
  input[slug] = resolve(process.cwd(), 'case-studies', slug, 'index.html')
})

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  build: {
    rollupOptions: { input }
  }
})
