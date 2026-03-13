# Vercel Deployment Guide

## Current setup
This project is configured so Vercel serves files from the `site/` directory using `vercel.json` rewrites.

## Deploy steps
1. Push this repository to GitHub.
2. In Vercel, click **Add New Project** and import the repo.
3. Keep defaults (no build command required).
4. Deploy.

## Important before production
1. Update `site/deploy-config.json` with your real domain and affiliate URL.
2. Run:

```powershell
./scripts/apply-production-config.ps1
```

3. Commit and push changes.
4. Re-deploy on Vercel.

## Verify after deploy
- `/` loads homepage
- `/alano-dt5-review/` loads review page
- `/sitemap.xml` returns sitemap
- `/robots.txt` returns robots
