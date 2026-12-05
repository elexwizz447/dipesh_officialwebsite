/** Tailwind v3 config. The site used the Tailwind Play CDN; this builds the same
 *  utility classes ahead of time into assets/css/tailwind.css.
 *  After adding new Tailwind classes to index.html, run:  npm run build:css  */
module.exports = {
  content: ['./index.html'],
  theme: { extend: {} },
  plugins: [],
};
