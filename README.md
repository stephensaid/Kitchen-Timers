# Timers

Kitchen timers that run side by side. An installable web app built with React and Material UI.

- `BRIEF.md`: what the app does and why
- `mockups/`: the approved screens (`source/` holds the files behind them)
- `src/`: the app. All alarm code is in `src/alarm.js`, ready to be swapped for native notifications when the app is wrapped with Capacitor.

## Run it
```
npm install
npm run dev
```

## Publish it
**GitHub Pages:** in the repository's Settings, Pages, set Source to "GitHub Actions". Every push to `main` then publishes the app.

**Your own subdomain (Apache):** run `npm run build` and upload everything in `dist/`, including the hidden `.htaccess` file. The site needs HTTPS.

## Known limit
The alarm is reliable only while the app is open on screen. With the phone locked or the app in the background it can be late or missed.
