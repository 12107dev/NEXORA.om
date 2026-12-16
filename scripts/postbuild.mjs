// Copies dist/index.html to dist/404.html so static hosts (GitHub Pages,
// Netlify, Cloudflare Pages, S3) serve the app for unknown URLs and the
// in-app router can render the custom 404 page.
import { copyFileSync, existsSync } from 'node:fs';

const src = 'dist/index.html';
if (existsSync(src)) {
  copyFileSync(src, 'dist/404.html');
  console.log('postbuild: wrote dist/404.html');
}
