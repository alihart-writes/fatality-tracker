# Publish the Fatality Tracker on GitHub Pages

Prepared from the current published tracker website. Data snapshot: 11 December 2026, 306 included records representing 555 deaths. The counts include aggregates and presumed deaths; the website preserves the existing qualifications and preliminary assessments. This export does not update the research or reverify source claims.

## Upload and publish

1. Sign into GitHub using your alihart-writes account.
2. Create a new public repository named **fatality-tracker**. Add a README when creating it so the main branch exists.
3. Download the ZIP and extract it first. On iPhone, save it to Files and tap the ZIP to extract it.
4. Open the repository in Safari. If needed choose Request Desktop Website from Safari’s page menu.
5. Select **Add file → Upload files**. Open the extracted folder and select its contents. Upload the actual files, not the ZIP or the enclosing folder. index.html must be at the top level, beside app.js and data.json.
6. Select **Commit changes**. If prompted about README.md, use the README from this package.
7. Open **Settings → Pages**. Under Build and deployment choose **Deploy from a branch**. Select **main** and **/(root)**, then **Save**.
8. Wait for deployment to finish. Settings → Pages will show the published link and a Visit site button.

Expected address with those account/repository names:
https://alihart-writes.github.io/fatality-tracker/

This is a planned address, not a site already published by this export.

## Files

- index.html — website page
- style.css — styling and responsive layout
- app.js — search, category filters, pagination and case details
- data.json — public records used by the page
- case-evidence-schedule.csv — downloadable public data
- feed.xml — RSS snapshot announcements
- .nojekyll — disables Jekyll processing (optional for these plain files if your upload picker hides it)
- README.md — these instructions

No package installation, token, API key or build command is needed. Keep all these files in the same repository folder. Opening index.html directly from Files may prevent the browser from loading data.json; use the published website to view the register.

## If you choose another repository name or account

The website’s CSS, script, data, download and RSS button links are relative and work under another repository name. In feed.xml, replace every occurrence of https://alihart-writes.github.io/fatality-tracker with your actual published site address (without a trailing slash). The RSS self-link and entry links will then point to the correct site.

Substack and the other archive links still lead to their original sites.

## Future updates

This is a standalone snapshot. It does not sync automatically with Google Sheets or the ChatGPT-hosted website. To update it, reconcile the new data and replace data.json and the CSV together; also update the displayed date, counts, methodology and feed.xml. Keep earlier RSS items as history. The included CSV filename is retained for compatibility with the existing website.

## Troubleshooting

- A 404 usually means Pages is still deploying or the selected branch/folder is wrong.
- If the page displays but records do not load, check that data.json and app.js are beside index.html and that their filenames match exactly.
- If you see only a README, check that index.html was uploaded at repository root, not inside another folder.
- Search and filters operate in the browser; no server database is required.

Official GitHub guide:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Research by Ali Hart / The Autonomous Archive. No additional licensing terms are imposed by this export; linked third-party source material retains its own rights.
