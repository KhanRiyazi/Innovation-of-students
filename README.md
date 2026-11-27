# Student Innovation Project Portal (STEM/STEAM, NEP 2020)

Mentor: Rizwan Ali · https://khanriyazi.in

Frontend (this repo on GitHub Pages) + Backend (Google Apps Script) + Database (Google Sheet).

```
index.html       student portal (form, tracking, stage ladder)
config.js        the ONLY file you edit: Apps Script URL + logos
Code.gs          paste into Apps Script (backend)
appsscript.json  optional Apps Script manifest
.nojekyll        tells GitHub Pages to serve files as-is
```

## Two different links (do not mix them)
| Link | What it shows | Who uses it |
|---|---|---|
| `https://script.google.com/macros/s/.../exec` | backend (data service) | only inside `config.js` |
| `https://YOUR-USERNAME.github.io/YOUR-REPO/` | the portal page | students |

Never put a `script.googleusercontent.com/macros/echo?...` link in config.js. It does not work.

## Step 1 - Backend + Google Sheet
1. Create a new Google Sheet ("Student Innovation Projects").
2. Extensions > Apps Script. Delete old code, paste all of `Code.gs`.
3. Change `PORTAL_URL` at the top to your GitHub Pages link (from Step 3).
4. Select function `setup` > Run. Allow permissions (creates the `Projects` sheet).
5. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy.
6. Copy the Web app URL (`.../exec`).
7. After any later code change: Deploy > Manage deployments > Edit > Version: New version > Deploy.

## Step 2 - Connect the portal
Open `config.js` and replace `PASTE_YOUR_APPS_SCRIPT_EXEC_URL_HERE` with the `/exec` URL.

## Step 3 - GitHub Pages
1. Create a public GitHub repository and upload all files from this folder.
2. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
3. After 1-2 minutes your portal is at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
4. Link this page from khanriyazi.in.

## Step 4 - Test
1. Open the portal, fill name + problem + idea, press Submit.
2. A row appears in the `Projects` sheet and the page shows a Project ID.
3. Paste the ID in "Track My Project" and press Check Status.
4. In the sheet set **Official Stage** (dropdown) and **Teacher Feedback**, then check again.

## Teacher controls (in the Sheet)
Block/District, State and National Level are set only by you in Official Stage. Teacher Feedback and Achievement (verified) are also yours.

## Privacy and safety
- The sheet holds student names and ideas. Keep it private. Take school/parent consent as required.
- Tracking shows only name, project name, stage and feedback, and needs the full random Project ID.
- Do not use the State Emblem of India or company logos without written permission.

## Troubleshooting
- You see JSON or "Open Portal" text: you opened the backend link. Use the GitHub Pages link.
- "Network error": deployment access must be **Anyone**; deploy a New version after code changes.
- Message starting "config.js": the URL in config.js is missing or wrong.
