# ORLIX Corporate Website

Official corporate website for **PT ORLIX TEKNOLOGI INDONESIA**.

## Positioning

**Building Technology. Empowering Business.**

ORLIX provides technology solutions across artificial intelligence, business process automation, custom software development, digital systems and integration, technology infrastructure, and business technology consulting.

ORLIX CORE is the company's proprietary internal technology foundation. It is not a standalone commercial product.

## Repository

- Repository: `kairaio/orlix-corporate-website`
- Deployment target: Cloudflare Workers Static Assets
- Preview/deployment hostname supplied for this project: `orlix-corporate-website.late-water-c573.workers.dev`
- Official domain: `orlix.tech`

## Structure

- `index.html` — responsive corporate website
- `404.html` — custom not-found page
- `_headers` — baseline security response headers
- `robots.txt` — crawler policy and sitemap reference
- `sitemap.xml` — initial homepage sitemap

## Local preview

Serve the repository root with any static HTTP server. No framework, package installation, build step, or runtime backend is required.

## Deployment notes

Configure the Cloudflare Worker static asset directory to the repository root (`/`). Preserve the existing deployment target and GitHub integration. Confirm the production domain and DNS binding in Cloudflare before relying on `https://orlix.tech` as the canonical URL.

## Content integrity

The website intentionally avoids unverified client names, testimonials, revenue, certifications, awards, registered office details, telephone numbers, and email addresses. Industry categories describe target sectors, not existing client relationships. Official contact channels should be added only after verification.

## Image assets

The homepage currently uses externally hosted Unsplash image URLs. For production hardening, self-host optimized image assets in this repository after confirming licensing and usage requirements.
