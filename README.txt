ClubDesk - app package (works in Chrome, no login to any other service)

1. Upload this whole folder to a free static host (GitHub Pages, Netlify or Cloudflare Pages).
   The site must open with https:// (Chrome only installs apps from https).
2. Open the link in Chrome. First time: set up your club (name, logo, tables, rates, owner login).
   Then use Install in Chrome's menu, or More > Install app inside the app.
3. Your club's name, logo and colour can be changed later in Settings > Branding.
4. Data stays in that browser on that device. Use More > Backup and Excel export regularly.
5. To release a new version: upload the new files over the old ones and change clubdesk-v1 to
   clubdesk-v2 in sw.js.
6. Home screen icon: replace icon-192.png, icon-512.png and icon-maskable-512.png with your club's
   icon before publishing, and change "name" in manifest.webmanifest.
