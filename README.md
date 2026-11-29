# Brother Jarju's Smart Learning

A responsive, static educational website prepared for free hosting on GitHub Pages.

## Files
- `index.html` — website content and sections
- `styles.css` — responsive design and styling
- `script.js` — mobile navigation, resource search and sample PPC quiz

## Before publishing
1. Open `script.js` and replace `STUDENT_PORTAL_URL = '#contact'` with the full URL of your existing student portal.
2. In `index.html`, replace `YOUR_EMAIL@example.com` with your official contact email.
3. Update the subject/resource cards and contact details with your approved information.

## Publish with GitHub Pages
1. Sign in at https://github.com/ and create a new **public** repository named `brother-jarju-smart-learning`.
2. Upload `index.html`, `styles.css`, `script.js` and this README to the repository's root (not inside another folder).
3. Open the repository's **Settings** → **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your website address will be `https://YOUR-GITHUB-USERNAME.github.io/brother-jarju-smart-learning/`.

GitHub Pages is static hosting. This website's sample quiz and resource search run in the visitor's browser. Student accounts, private marks, uploads and database-backed features require a separate backend or your existing student portal.


## Existing Student Portal

The Student Login links open the existing Google Apps Script student portal in a new tab. This connects the public website to the existing portal without duplicating student accounts. Changes to student records, authentication, results, and private data remain managed by the existing portal.
