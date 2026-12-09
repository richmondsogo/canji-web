# Canji Website

Product website for [Canji](https://github.com/richmondsogo/canji) ("Prices, in your currency.").

- **Live site:** https://canji-nu.vercel.app
- **Firefox Add-ons:** https://addons.mozilla.org/en-US/firefox/addon/canji/
- **Extension repository:** https://github.com/richmondsogo/canji

## Routes

- `/` (`index.html`): Landing page with interactive in-page conversion preview, live price tester, feature overview, and FAQ
- `/chrome` (`chrome.html`): Chrome, Arc, Brave, and Edge coming soon page with local GitHub unpacked install steps
- `/changelog` (`changelog.html`): Release timeline compiled from Canji's commit history
- `/privacy` (`privacy.html`): Privacy Policy, exchange-rate endpoints, and browser permissions table
- `/terms` (`terms.html`): Terms of Use
- `404.html`: Custom not-found page

## Structure

- `assets/styles.css`: Shared light/dark tokens, Inter Variable typography, buttons, topbar, subpage editorial layout, changelog timeline, and Deep Pine footer
- `assets/home.css`: Landing page hero, interactive storefront frame, try-any-price box, capability grid, and accordion
- `assets/theme.js`: Shared theme persistence (`localStorage`) and scroll-aware topbar
- `assets/home.js`: Interactive storefront converter, live price parser, and single-open accordion (native DOM APIs only)
- `favicon.svg`: Canji nested hexagonal mark
- `vercel.json`: Clean URLs (`cleanUrls: true`, `trailingSlash: false`) and security headers

## Local Preview

Because routes and assets are root-relative, serve the folder over HTTP:

```bash
npx serve .
```

## Deployment

Connected to Vercel project `richmondsogo/canji`. Pushing to `main` automatically triggers a production deployment to https://canji-nu.vercel.app.
