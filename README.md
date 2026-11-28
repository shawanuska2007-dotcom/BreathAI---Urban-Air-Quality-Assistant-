# BreatheAI: Know Your Air. Protect Your Health. Breathe Better.

An AI-assisted urban air quality web app for Indian cities. It helps citizens understand current air quality, its health impact, the forecast, cleaner travel options and when to be active outdoors.

> **DEMO MODE.** All pollutant readings, forecasts, history and weather are **simulated demonstration data**, not live measurements. The app shows a DEMO badge on every page. The chatbot is a **rule-based assistant, not a connected AI model**.

## Chosen vertical
Environmental health: urban air quality awareness and personal exposure reduction.

## Approach and logic
- **AQI engine** (`js/aqi.js`): implements the India NAQI method. For each pollutant (PM2.5, PM10, NO2, SO2, CO, O3) a sub-index is linearly interpolated within its breakpoint band, and the overall AQI is the **maximum** sub-index. An AQI is calculated only if at least 3 pollutants including PM2.5 or PM10 are present, otherwise it is shown as unavailable and no value is invented.
- **Data layer**: a deterministic demo generator creates city-level pollutants with realistic rush-hour patterns. It is isolated in `poll()` so a real API (CPCB, OpenAQ, Open-Meteo) can replace it.
- **Modules**: Dashboard, Pollution Map, AI Assistant, AQI Forecast, Clean Air Routes, Health Alerts, Community Reports, Pollution Analytics, What-If Simulator, Clean Air Planner, Settings.

## How it works
1. Pick a city. Pollutants are generated, converted to AQI, categorised (Good to Severe) and shown with health advice.
2. Forecast, analytics and planner views reuse the same generator for future or past hours.
3. **Alerts**: if the next 24 h forecast exceeds your threshold, an in-app alert is stored in the history.
4. **Reports**: validated, saved in the browser (`localStorage`) with an optional photo (JPG/PNG up to 5 MB, resized to 320 px).
5. **Simulator**: an illustrative model that reduces AQI by assumed source shares (traffic 30%, dust 25%, EV 15%). It is hypothetical.
6. **Routes**: straight-line distance estimates between demo cities with three illustrative route options. Exposure is AQI x time and is labelled an estimate.

## Run locally
No build step and no dependencies.
```bash
npm start        # serves on http://localhost:8080  (or just open index.html)
npm test         # runs unit tests (Node 18+)
```

## Project structure
```
index.html          page shell + Content-Security-Policy
css/styles.css      design system (green/blue/orange on off-white)
js/aqi.js           pure NAQI logic (unit tested)
js/app.js           UI, demo data, pages, state
tests/aqi.test.js   unit tests for AQI calculation
```

## Security
- No API keys or secrets in the code; `.env` is git-ignored.
- Content-Security-Policy restricts scripts, images and forms; no external requests.
- User text is stripped of `< > & " '` and rendered as text; uploads are type and size checked and re-encoded through a canvas.
- Known limitation: the CSP allows `unsafe-inline` because pages use inline handlers. This is acceptable for a client-only demo and would be tightened in a production refactor.

## Accessibility
Skip link, semantic landmarks (`nav`, `main`), `aria-label` on all form controls, `aria-current` navigation, `aria-live` chat log, visible focus outline, reduced-motion support, responsive mobile-first layout.

## Testing
`npm test` verifies breakpoint mapping, linear interpolation, the max-sub-index rule, insufficient-data handling, the 500 cap and category bands. UI workflows were checked manually.

## Assumptions and limitations
- No live data, so all values are demo. Weather values are fixed demo values.
- Persistence is browser-local only; there is no server or database.
- Map is a schematic SVG, not OpenStreetMap or Leaflet; markers are demo markers.
- AQI thresholds are guidance, not a guarantee of medical safety.
- Planned: Node/Express + SQLite backend, live CPCB/OpenAQ data, real routing, Leaflet map, real LLM via a secure backend.

## License
MIT
