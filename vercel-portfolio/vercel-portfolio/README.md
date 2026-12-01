# Selma Zerrougui - Portfolio (Vercel)

## Structure
```
index.html        the whole site (HTML + CSS + JS), with one placeholder: %%FORMSUBMIT_ENDPOINT%%
assets/           Ads Manager screenshots + CV (PDF)
build.js          tiny build step: injects environment variables and writes ./dist
vercel.json       Vercel config (build command, output folder, security headers, caching)
package.json      scripts (build, dev, deploy), no dependencies
.env.example      the environment variable(s) used
```

## Environment variables
| Name | Required | Default | Used for |
|------|----------|---------|----------|
| `FORMSUBMIT_ENDPOINT` | no | `https://formsubmit.co/ajax/zerrouguiselma@gmail.com` | Contact form endpoint |

Add it in Vercel: **Project > Settings > Environment Variables** (Production + Preview), then redeploy.
Locally: copy `.env.example` to `.env` and run `FORMSUBMIT_ENDPOINT=... npm run build`.

Important: the value is injected at build time into the page, so visitors can still read it in the page source. It keeps your address out of the Git repository, not out of the browser. FormSubmit's random alias (below) is the practical way to avoid exposing your Gmail address.

## Deploy
**Option A - GitHub + Vercel dashboard**
1. Push this folder to a GitHub repository.
2. vercel.com > Add New > Project > import the repository.
3. Leave the settings from `vercel.json` (Build Command `node build.js`, Output Directory `dist`).
4. (Optional) add `FORMSUBMIT_ENDPOINT`, then Deploy.

**Option B - CLI**
```
npm i -g vercel
vercel login
vercel           # preview
vercel --prod    # production
```

## Contact form - one-time FormSubmit activation
1. Open the deployed site and send one test inquiry.
2. FormSubmit emails an activation link to zerrouguiselma@gmail.com (check Spam / Promotions). Click it.
3. Send a second test: you should receive "Portfolio Inquiry - <company>".
4. Find all inquiries in Gmail: `subject:"Portfolio Inquiry"`
5. Optional: after activation FormSubmit shows a random alias for your address. Put `https://formsubmit.co/ajax/<alias>` in `FORMSUBMIT_ENDPOINT` and redeploy.

If the request fails (network, ad blocker...), the visitor gets a link that opens Gmail with the 4 answers pre-filled, so no lead is lost.

## Updating content
- Screenshots: replace the files in `assets/` keeping the same names (browser cache is 1 day; rename the file to force an update).
- CV: replace `assets/Selma_Zerrougui_CV.pdf`.
- Custom domain: Vercel > Project > Settings > Domains.

## Notes
- Tailwind is loaded from the CDN (pinned 3.4.17). Fine for a small static site.
- Requires Node 18+ for the build step (Vercel uses it by default).
