# Review Report: Harbor & Hearth
**Status: FAIL**
**Live URL:** https://harbor-and-hearth.vercel.app
**Date:** 2026-03-28

## Screenshots
- Desktop: site/qa/desktop.png
- Tablet: site/qa/tablet.png
- Mobile: site/qa/mobile.png

## Checklist
- [x] Site is live and accessible (HTTP 200)
- [x] All pages from brief exist and render
- [x] Content matches brief — no placeholder text
- [x] Images load on all pages
- [x] Logo present in header
- [x] Favicon present
- [x] Navigation works (all links)
- [x] Responsive layout holds at all viewports
- [x] Meta tags present (title, description, OG)
- [x] Color palette matches design spec
- [x] Typography matches design spec
- [x] Footer complete with contact info

## Issues Found
- Live sitemap.xml is fixed and now only lists implemented guest-facing routes: `/`, `/about/`, `/rooms/`, `/experiences/`, and `/contact/`.
- robots.txt is live, returns HTTP 200, and points to the correct sitemap URL.
- However, the live site still exposes two extra implemented routes that do not belong to the Harbor & Hearth brief: `/menu` and `/private-dining`.
- Both extra routes render restaurant-focused Portland, Maine content ("Seafood restaurant menu in Portland Maine" and "Private dining in Portland Maine") that conflicts with the inn brand, location, and required page set.
- Because these pages are live and publicly accessible, the site content does not fully match the brief even though they were removed from the sitemap.

## Verdict
The sitemap/robots issue was fixed correctly: the sitemap now matches the intended primary Harbor & Hearth pages and no longer lists the previously flagged extra URLs. The core inn pages are live, responsive, on-brand, and free of placeholder content. But the deployment still includes live `/menu` and `/private-dining` pages with unrelated restaurant content, so the site remains out of scope for the approved Harbor & Hearth brief. Final result: FAIL until those stray routes are removed, redirected, or replaced with content that belongs to this project.
