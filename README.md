# CracovAutomationHub — Landing + About + Contact (PL/EN)

Stack: React + Vite, TailwindCSS, Bootstrap, React Router, simple i18n context.

## Local dev
```bash
npm i
npm run dev
```

## Build
```bash
npm run build
```

The production files will be in `dist/`.

## Quick Debian/NGINX deploy (example)
1. Build on your machine or the server:
```bash
npm ci
npm run build
```
2. Serve with a static server (choose one):
- NGINX: copy `dist/` to `/var/www/cracovautomationhub` and add a server block.
- Or use a Node static server like `pm2 serve dist 8080 --spa`.

### NGINX snippet
```
server {
  listen 80;
  server_name your.domain;
  root /var/www/cracovautomationhub;
  index index.html;
  location / {
    try_files $uri /index.html;
  }
}
```
