import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { config } from './src/config.ts'

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Fills the page title and Open Graph tags in index.html from src/config.ts. */
function invitationMeta(): Plugin {
  return {
    name: 'invitation-meta',
    transformIndexHtml(html) {
      const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
      const site = (config.meta.siteUrl || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')
      const image = /^https?:\/\//.test(config.meta.image) ? config.meta.image : `${site}${config.meta.image}`
      return html
        .replaceAll('%WEDDING_TITLE%', escape(config.meta.title))
        .replaceAll('%WEDDING_DESCRIPTION%', escape(config.meta.description))
        .replaceAll('%WEDDING_IMAGE%', escape(image))
        .replace('%WEDDING_URL_TAG%', site ? `<meta property="og:url" content="${escape(site)}/" />` : '')
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), invitationMeta()],
})
