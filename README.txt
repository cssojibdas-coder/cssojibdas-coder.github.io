SOJIB DAS — GITHUB PAGES FREE WEBSITE

This package is prepared for GitHub Pages. It contains a static HTML/CSS/JavaScript portfolio.
It does NOT require a VPS to keep the website online, and it contains no VPS IP address.

PUBLISH:
1. Open your public repository: cssojibdas-coder.github.io
2. Upload the CONTENTS of this ZIP to the repository root (not the ZIP file itself).
3. Make sure index.html is directly in the repository root.
4. Commit the files to the main branch.
5. Open Settings > Pages.
6. Choose Deploy from a branch, select main and /(root), then Save.
7. Your site URL will be https://cssojibdas-coder.github.io/

IMPORTANT:
- GitHub Pages serves this static portfolio independently of your VPS.
- The portfolio files in this package do not contain a backend that needs the VPS.
- If you later add a backend/API hosted on your VPS and want to hide its public IP,
  a free Cloudflare Quick Tunnel can expose it through a temporary trycloudflare.com
  URL. That URL changes when the tunnel is restarted and has no uptime guarantee.
- A stable custom hostname for a permanent Cloudflare Tunnel normally requires a domain.
- Do not put passwords, API keys, server credentials, or private telecom data in this public repo.

CONTACT SETTINGS:
Edit config.js to update public contact details and profile photo path.
admin.html only generates a config.js file locally; it is not an online secure admin panel.
