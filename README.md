# ibrahimDataEng.github.io

Personal portfolio site for Ibrahim Shahen, built with Next.js (static export) and deployed to GitHub Pages.

## Update the site

1. Edit files in `app/` (content lives in `app/content.js`, both English and Arabic).
2. Build: `npx next build` (outputs static files to `out/`).
3. Publish the build to the `gh-pages` branch:

   ```bash
   git checkout gh-pages
   git rm -rf .
   cp -r out/* .
   touch .nojekyll
   git add -A && git commit -m "Update site"
   git push origin gh-pages
   git checkout main
   ```

GitHub Pages serves the `gh-pages` branch at https://ibrahimDataEng.github.io
