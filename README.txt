ClubDesk - app for snooker, pool and gaming clubs

1. Upload ALL these files to a free static host (GitHub Pages, Netlify or Cloudflare Pages). The link must start with https://
2. Open the link in Chrome. First time: set up your club (name, logo, tables and rates, owner login).
3. In the app: More, then Settings, then Branding to change logo, tagline, city and colour.
4. Data stays on that phone. Download a backup regularly (More, then Backup).
5. Home screen icon: replace icon-192.png, icon-512.png and icon-maskable-512.png with your own logo, and change "name" in manifest.webmanifest.
6. New version: upload the new files over the old ones and change clubdesk-v1 to clubdesk-v2 in sw.js.

Sharing data between phones (optional): each club needs its OWN Firebase project. Paste its config at the top of index.html (window.FB_CFG). Never share one Firebase project between two clubs, their data would mix.
