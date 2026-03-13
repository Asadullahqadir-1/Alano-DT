# Static SEO Affiliate Site

## What is included
- 40+ SEO pages generated from the architecture map
- Conversion-focused CTA blocks on every page
- FAQ schema on key informational/commercial pages
- Responsive design with mobile sticky CTA

## Before publishing
1. Replace all `YOUR_REFERRAL_LINK` values with your real affiliate URL.
2. Replace `https://example.com` with your real domain in canonical tags and sitemap.
3. Add your legal pages text for compliance in your jurisdiction.

## One-command production wiring
When your domain and affiliate URL are ready:

1. Edit `site/deploy-config.json` and set:
	- `siteDomain`: your live domain with protocol
	- `affiliateUrl`: your full referral URL
2. Run from project root:

```powershell
./scripts/apply-production-config.ps1
```

This updates all HTML CTA links, canonical URLs, `robots.txt`, and `sitemap.xml`.

## Deploy options
- Netlify: drag and drop the `site` folder.
- Vercel static: deploy `site` as output directory.
- Shared hosting: upload all files from `site` to your web root.

## Notes
This project is content-first and static by design. You can later connect it to a CMS if needed.
