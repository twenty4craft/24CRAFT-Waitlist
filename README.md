# 24Craft — Waitlist & R&D Survey

Minimalist, mobile-first waitlist and 8-step R&D survey built in pure HTML, CSS, and JavaScript. Zero build step, zero frameworks, ready to host for free on GitHub Pages with Google Sheets (Apps Script) as the backend.

## Files

- `index.html` — Hero screen, 8-step survey shell, Founding Member Pass card, direct Instagram & YouTube links
- `styles.css` — 85/10/5 brand system (Pitch Black `#000000`, Pure White `#FFFFFF`, Warm Cream `#F8F6F0`, `#262626` hairlines, max 5% spectrum accents)
- `app.js` — Top-level config constants, 24 crafts, 8-step state machine, `?src=` tracking, Canvas PNG pass generator, invite copy helper
- `24craft-logo-transparent.png` — True transparent-background PNG logo (`816×360`, zero black box, extracted cleanly from `24craft unwatermark.jpg`) used across the intro, hero, all 8 survey headers, success top bar, invite card, and exported PNG pass
- `24craft unwatermark.jpg` — Original high-res dark-background source logo kept for reference
- `google-apps-script/Code.gs` — Copy-paste Google Sheets `doPost(e)` backend

## 1. Connect Google Sheets (Free Backend)

1. Create a new Google Sheet (e.g. **24Craft Waitlist**).
2. Open **Extensions → Apps Script**.
3. Paste the contents of `google-apps-script/Code.gs` into the editor and save.
4. Click **Deploy → New deployment**.
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Approve permissions and copy the Web App URL (ends in `/exec`).
6. Open `app.js` and paste the URL into:
   ```js
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";
   ```

> While `GOOGLE_SCRIPT_URL` is empty, the app runs in explicit **local preview mode** so you can click through all 8 steps, check the personalized pass hook, and test PNG export before connecting your sheet.

## 2. Host for Free on GitHub Pages

1. Push all files (`index.html`, `styles.css`, `app.js`, `24craft-logo-transparent.png`) to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. Your site will be live at `https://<username>.github.io/<repo>/`.

## 3. Source Tracking Links

Append `?src=` to track where creators join from:

- Instagram bio: `?src=ig`
- YouTube description: `?src=yt`
- College film clubs: `?src=clg`
- WhatsApp groups: `?src=wa`

The value is persisted for the session and saved in the **Source (`?src=`)** column in Google Sheets.

## Community Links

Edit these constants at the top of `app.js` (and keep the matching `href` in `index.html` in sync if you ever change handles):

- Instagram: `https://www.instagram.com/24_craft/` (`@24_craft`)
- YouTube: `https://www.youtube.com/@twenty4CRAFT` (`@twenty4CRAFT`)
