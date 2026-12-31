# Maitri Sheta portfolio

Use Node.js 24 and run npm install, then npm run dev. Run npm run lint and npm run build before deploying dist/ at the root of a static host. Use npm run preview to inspect the build.

Download Resume opens the Google Drive folder configured in src/main.jsx. Keep the folder accessible to visitors.

Edit src/data.js for project cards, skills, certificates and social links. The page sections are in src/main.jsx, with the canvas illustration in src/Knot.jsx and responsive rules in src/style.css.

Optional browser smoke test after building, with Playwright and Google Chrome installed, runs via node work/test.cjs. It loads local dist files into Chrome and writes screenshots into work/.
