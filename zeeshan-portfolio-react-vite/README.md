# Engr. M. Zeeshan Shoukat – Civil Engineering Portfolio

React + Vite portfolio website built from the 14-page portfolio PDF. All photos, drawings and renders were extracted from that PDF (`src/assets/images`).

## Run on your computer
1. Install Node.js 18+ (LTS) from https://nodejs.org
2. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the address shown (usually http://localhost:5173).

Build for production: `npm run build` (output in `dist/`). Test it: `npm run preview`.

## Deploy to Vercel (via GitHub)
1. Create a free account at https://github.com and click **New repository** (name it e.g. `portfolio`, leave it empty).
2. Upload the project: on the new repository page choose **uploading an existing file**, drag in everything from this folder (the *contents*, not the folder; do not upload `node_modules` or `dist`), then **Commit changes**.
3. Create a free account at https://vercel.com using **Continue with GitHub**.
4. Click **Add New → Project**, pick your `portfolio` repository, click **Import**.
5. Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Click **Deploy**.
6. After about a minute you get a permanent public URL like `https://portfolio-yourname.vercel.app`. Every future GitHub commit redeploys automatically. Optional: **Settings → Domains** to add your own domain.

## Contact form
Without configuration the form validates input and opens the visitor's email app with the message pre-filled (it does not send from the site). To receive messages directly: create a free form at https://formspree.io, copy the form ID, and in Vercel go to **Settings → Environment Variables**, add `VITE_FORMSPREE_ID` with that ID, then redeploy. For local use copy `.env.example` to `.env`.

## Editing content
All text lives in `src/data.js`. Images are in `src/assets/images`. The downloadable PDF is `public/Zeeshan-Shoukat-Portfolio.pdf`.

## Structure
```
src/
  components/  Navbar, Hero, Projects, Showcase, Lightbox, Contact, Sections...
  assets/images/  photos and drawings extracted from the PDF
  data.js  styles.css  App.jsx  main.jsx
public/  favicon, portfolio PDF
```
