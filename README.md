# KRITDEV
Next.js static portfolio migration. The legacy root index.html is retained until production cutover.

## Local verification
Use Node.js 22. Run npm install, npm run typecheck, npm run build, then serve out/ with a static server. Commit the generated package-lock.json before switching CI to npm ci.

## Deployment
After verification, merge the migration and configure GitHub Pages source to GitHub Actions. Deploy the out/ directory, not the repository root. No server runtime is required.
