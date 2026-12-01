// Tiny build step for Vercel: injects environment variables into index.html
// and copies the site to ./dist. No dependencies needed (Node 18+).
const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'dist');
const clean = (v) => (typeof v === 'string' ? v.trim() : '');

const DEFAULT_ENDPOINT = 'https://formsubmit.co/ajax/zerrouguiselma@gmail.com';
const vars = {
  FORMSUBMIT_ENDPOINT: clean(process.env.FORMSUBMIT_ENDPOINT) || DEFAULT_ENDPOINT,
};

// Safety check: the contact form must post to FormSubmit's AJAX endpoint.
if (!/^https:\/\/formsubmit\.co\/ajax\/[^\s'"<>]+$/.test(vars.FORMSUBMIT_ENDPOINT)) {
  console.error('Invalid FORMSUBMIT_ENDPOINT. Expected: https://formsubmit.co/ajax/<email-or-alias>');
  process.exit(1);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
html = html.replace(/%%([A-Z_]+)%%/g, (match, key) => {
  if (!(key in vars)) throw new Error('Unknown placeholder in index.html: ' + match);
  return vars[key];
});
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });

console.log('Build OK -> dist/ (endpoint: ' + vars.FORMSUBMIT_ENDPOINT.replace(/\/ajax\/.*/, '/ajax/***') + ')');
