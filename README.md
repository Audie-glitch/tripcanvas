# TripCanvas

A trip board, not a 20-step planner.

Lightweight, local-first canvas for loose itineraries: name a trip, park ideas, drop place cards onto days, then share a markdown itinerary. No login, no paywall, no maps API key.

## What it does

- Create a trip with a name and optional dates. One screen. No wizard.
- Add days. Add loose place or activity cards (title, optional note, optional URL).
- Drag cards between days, or park them in the Ideas pile (unscheduled).
- Move cards with a dropdown if you would rather not drag.
- Persist the board in localStorage on this browser.
- Export a shareable markdown itinerary (copy button) and an optional print view.
- Load a sample 3-day Lisbon weekend so the board is demoable immediately.

## How to run

Needs Node.js 20+.

    cd /workspace/builds/tripcanvas

Install with the package manager, then start the dev script. Vite is bound to 127.0.0.1 port 5178 (strict).

    http://127.0.0.1:5178

Scripts in package.json: dev, build, preview.

## Build

Production build and preview both live in package.json scripts. Preview uses 127.0.0.1 port 5178.

## How to try

1. Open the app.
2. Click Try a Lisbon weekend.
3. You should see Friday and Saturday scheduled, Sunday open, and three ideas parked.
4. Drag a card from Ideas onto Sunday, or use Move.
5. Click Export and Copy markdown, or Print.
6. Or start empty: name a trip and go.

## Scope

Local Vite + React + TypeScript app only. Client-side. Nothing is posted. Does not clone remotes or deploy.

