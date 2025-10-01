# Group Upgrade — Node.js + Static Frontend (Ready-to-run)

## What this is
A small Node.js project that serves your static website and provides a tiny API + admin page
so you can update the WhatsApp group link and status without editing HTML.

## Files
- server.js            (Node.js server)
- db.json              (simple JSON "database")
- package.json
- public/index.html    (your website)
- public/admin.html    (admin panel to update group)

## Run locally (Termux / Linux / macOS)
1. Install Node.js and npm.
2. In project folder: `npm install`
3. Set an admin password BEFORE starting (very important):
   - Linux/macOS/Termux: `export ADMIN_PASSWORD=yourStrongPassword`
   - Windows (PowerShell): `$env:ADMIN_PASSWORD = 'yourStrongPassword'`
4. Start the server: `npm start`
5. Open browser: `http://localhost:3000` (site) and `http://localhost:3000/admin.html` (admin)

## Notes
- Admin auth is a simple header-based password. For production, add proper authentication.
- db.json persists updates. For larger use, switch to a real DB (Postgres, MongoDB).
- To expose your local server to the internet temporarily, use `npx localtunnel --port 3000`.

## Need help?
Tell me if you want:
- The project zipped (already provided)
- A guide for deploying to Render / Railway / VPS
- A stronger auth (username/password + JWT) implemented
