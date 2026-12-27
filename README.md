# ORLIX Corporate Website

Official corporate website for **PT ORLIX TEKNOLOGI INDONESIA**.

## Positioning

**Building Technology. Empowering Business.**

ORLIX develops and delivers technology solutions shaped by business requirements, including artificial intelligence, business process automation, custom software development, digital systems integration, technology infrastructure, and business technology consulting.

ORLIX CORE is the company's proprietary internal technology foundation. It is not a standalone commercial product or service.

## Repository

- Repository: `kairaio/orlix-corporate-website`
- Deployment target: Cloudflare Workers Static Assets
- Worker hostname: `orlix-corporate-website.late-water-c573.workers.dev`
- Official domain: `orlix.tech`

## Site structure

- `index.html` — corporate homepage
- `about.html` — company profile
- `services.html` — technology solutions
- `portfolio.html` — initiatives and case study disclosure standards
- `orlix-core.html` — internal technology foundation
- `vision-mission.html` — corporate direction
- `leadership.html` — founder and governance approach
- `404.html` — not-found page
- `corporate.css` — single consolidated design system
- `assets/site.js` — shared navigation and footer behavior
- `assets/orlix-ai-symbol.svg` — official ORLIX symbol

## Design and implementation

The website uses a shared enterprise design system, shared navigation/footer behavior, responsive layouts, semantic page structure, and a consistent dark navy technology palette. It is a static website and does not require a framework or build step.

## Deployment

Configure the Cloudflare Worker static asset directory to the repository root (`/`). Preserve the existing Worker deployment target and GitHub integration. Confirm production domain binding and DNS before treating `https://orlix.tech` as live.

## Content integrity

The website avoids unverified client names, testimonials, revenue, certifications, awards, registered office details, and unsupported business achievements. Portfolio content distinguishes internal initiatives and solution exploration from verified client engagements. The leadership page identifies the founder without implying an unverified statutory director or commissioner appointment.
