# Project evidence, scope and honest portfolio claims

This document explains what supports the public-facing portfolio text. No project source or private credentials are bundled with this website. NEXORA and DispatchGuard feature real app captures from synthetic demo/test runs. Other project covers are illustrations.

## EventSphere (featured; private)
- **Source reviewed:** `eventsphere-complete-v4.zip`, including setup README, React frontend components/pages and Express backend models/routes/controllers.
- **Grounded stack:** React, Redux Toolkit, Node.js, Express, MongoDB/Mongoose.
- **Grounded features:** common login for admin, organizer, exhibitor, attendee roles; dashboards; booth floor planning; analytics; session scheduling.
- **Limits:** source structure reviewed, but production deployment, role-based security, full integration tests and actual end-user metrics are not confirmed.
- **Portfolio presentation:** private source; no fake GitHub public link.

## LeadFlow AI (featured; public overview / local implementation)
- **Source reviewed:** `rufgdj.zip`, including `app.py`, `README.md`, source directories, `.env.example` and automated test files.
- **Grounded stack:** Python, Streamlit, Playwright, external business-search API, AI API, Excel workbook export.
- **Grounded workflow:** business search -> site audit/screenshot/outreach draft -> Excel export with resumable checkpoints.
- **Limits:** services require users' own API credentials; full GitHub implementation availability is not presumed; actual running screenshot not received.
- **Safety:** NEVER publish the supplied `.env`, raw lead exports, personal customer data or private API keys. Only a sanitized repository documentation draft is supplied separately.

## Vaccination Booking System (featured; public)
- **Evidence:** public repository supplied by owner, with previously reviewed login, registration, booking, and administration page structure.
- **Safe claims:** PHP academic booking workflow and admin-related pages.
- **Limits:** production-grade security, fully working deployment and end-to-end testing are not independently verified.

## Gamaxy (additional; public)
- **Evidence:** public repository link and owner-provided resume.
- **Resume-reported stack:** .NET, JavaScript, Three.js, SQL. These should be confirmed in a follow-up deep review before making feature-specific claims.
- **Limits:** exact live behavior, deployment, and running screenshots not verified here.

## EarthScape (featured; private source)
- **Evidence:** [No-login guest workspace](https://earthscape-demo.onrender.com/guest/) and [Gilgit historical comparison](https://earthscape-demo.onrender.com/guest/compare/pakistan?city_a=Karachi&city_b=Gilgit). The screenshot shows the separate synthetic practice dataset.
- **Verified scope:** Eight-city ERA5 comparisons, matched dates and coverage gaps, a rolling outlier lab, exports, and a separate forecast page. Historical estimates are not weather-station observations. The guest workspace does not access account data.
- **Attribution:** Bilal led the Aptech team and flagged the Gilgit reading, suggesting a grid-elevation mismatch. Public demo and QA polish were AI-assisted. The repository remains private; this is not production climate analysis.

## NEXORA TECH
- The public React project demonstrates cart and wishlist state, stock constraints, and a demo checkout.
- Storefront and checkout screenshots use synthetic content. They are not evidence of live payment processing.
- The AI-assisted keyboard focus fix and regression results are documented in NEXORA TECH pull request #1.

## DispatchGuard QA
- The screenshot comes from the repository’s desktop Chromium evidence; the app uses synthetic data.
- Hosted release testing passed 21 checks after an inventory fix. The case study discloses the AI-assisted project scope.
