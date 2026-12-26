# Physio Health — v3.3 static website

Free static hosting compatible with the existing Netlify site. No server, database, paid API, analytics or npm dependencies. Node is used locally only for building, previewing and testing.

## Edit and test
1. Open this folder in VS Code.
2. Change the brand name, domain or contact information in `config.js`. Brand is defined once; the build generates the HTML titles, header, footer and structured data. If the domain changes, update the Google verification token for the corresponding property.
3. Change page copy in `content.js` (English / Marathi / Hindi).
4. The HTML template is in `build.js`; styles are in `site/styles.css`; browser enquiry logic is in `site/script.js`.
5. Run `npm run build`, `npm test` and `npm start`. Open http://localhost:3000 and use browser responsive mode to inspect the pages.
6. The `site/` directory contains the generated static site, including logo.svg and logo.png. For manual deploy, upload **site/** to the same existing Netlify site, NOT the entire project. If using Git-based deploy, publish directory site and build command npm run build. No dependencies needed.
7. Keep the previous deployment available until checks are complete. Do not deploy from a practice branch automatically.

## Required release checks
- Open English, Marathi and Hindi pages, including FAQ and privacy notices.
- Confirm the desktop header and fixed mobile call and WhatsApp links show the correct number. There is one pair of links per page, repositioned on mobile.
- Verify required form fields and the optional brief problem. Test with fictional data. Confirm WhatsApp opens with the correct message, no message is automatically sent, and user can choose to send it. Do not actually send a test unless the doctor agrees.
- Have the doctor approve the qualifications, service availability, translated copy and yoga/Pilates start date (1 January 2027 assumed).
- Confirm actual Pune neighbourhoods before adding specific areas; currently the FAQ asks visitors to message their locality. Home visits outside Pune are subject to confirmation.
- Inspect layouts on mobile; no fixed fee or hours, no testimonials or unsupported credentials added.
- After deploying to the existing site, visit /robots.txt and /sitemap.xml. Preserve the Google Search Console HTML verification tag in the generated English homepage. The property was already verified and its sitemap processed yesterday; no new verification or submission is required unless the property/domain changes. You may inspect the updated home URL and request indexing once quota permits. Indexing is not guaranteed.

## Git practice
Before making these changes, create a feature branch in your existing website repository. Compare changes with git diff, build, test, stage intended source and generated files, commit, push then create a PR. Keep the old deployed version until review. If the site isn't in Git yet, commit the previous version first in a separate repository and copy this new version onto a feature branch. Do not mix it with the tax-transaction-processor repository.
