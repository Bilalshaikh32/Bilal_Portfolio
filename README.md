# Sheikh Muhammad Bilal | Web portfolio

[Open the portfolio](https://bilalshaikh32-portfolio.netlify.app/) · [QA work sample](docs/QA_WORK_SAMPLE.md) · [Project evidence and attribution](PROJECT_EVIDENCE.md)

A static frontend portfolio developed for a frontend internship project. It uses semantic HTML, CSS, and vanilla JavaScript. There is no runtime framework or transpilation step.

## Review in 60 seconds

- **Project gallery:** filter six case studies by category and open their details. Each case study separates what the repository demonstrates from what has not been verified. NEXORA and DispatchGuard include real captures from demo/test runs; other artwork is explicitly illustrative.
- **Contact:** validates input and prepares a draft for the visitor. It does not send email or save submissions.
- **QA:** the [work sample](docs/QA_WORK_SAMPLE.md) documents checkout, API and AI-draft testing in separate demo projects. The regression below covers this portfolio itself.

## Run locally

From the repository root:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/. Stop the server with Ctrl+C. A static deployment should serve the repository root with no build command. Locally hosted pages also run without third-party fonts; the test suite blocks external requests.

## QA: preserve keyboard focus when filtering projects

**Before:** using Enter on the Automation filter updated the cards, but focus dropped because the button was replaced. Reproduced in local Chromium at 1280px and 390px.

**Change:** keep the filter buttons mounted and update their visual and pressed states in place. Re-render only the card grid.

**After:** Enter filters to one card and keeps focus on Automation; Space on All restores all cards and keeps focus on All. The targeted case passed at both viewport widths.

| Local smoke check | 1280px | 390px |
| --- | --- | --- |
| Keyboard filtering and focus | Pass | Pass |
| Case study opens; Escape restores trigger focus | Pass | Pass |
| Contact errors focus the first invalid field; valid input creates a draft | Pass | Pass |
| Mobile menu opens and Escape restores focus | Not applicable | Pass |

**Environment:** Chromium 143.0.7499.0 at emulated viewport widths, local HTTP with synthetic input, no outgoing email. The pre-fix run produced 2 focus failures and 5 passes; the post-fix run passed all 7 checks. These are AI-assisted local tests, not live deployment, physical-device, cross-browser, or complete accessibility verification.

### Re-run the checks

```sh
python checks/validate.py
node --check js/main.js
python -m pip install -r checks/requirements-qa.txt
python -m playwright install chromium
python checks/browser_smoke.py
```

The smoke script starts and stops an ephemeral loopback server automatically. If using another compatible installed Chromium, set `PORTFOLIO_CHROMIUM` to its executable path. No credentials are required.

## Files

| Location | Purpose |
| --- | --- |
| `index.html`, `css/styles.css` | Page structure and visual styles |
| `js/data.js`, `js/main.js` | Portfolio content and interface behavior |
| `checks/` | Static validation and local interaction regression checks |
| `docs/QA_WORK_SAMPLE.md` | Separate QA case study and limits |
