// Exports the printable CV route (#/cv) to a PDF in public/.
// Usage: npm run build && (npx vite preview --port 4173 &) && npm run cv
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const url = process.env.CV_URL || 'http://localhost:4173/#/cv';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: 'public/Riham-Awol-Full-Stack-Developer-CV.pdf', format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } });
await browser.close();
console.log('CV written to public/Riham-Awol-Full-Stack-Developer-CV.pdf');
