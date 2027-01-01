# Kitchen Timers

Kitchen timers that run side by side, in the browser or installed on your phone. Built with React and Material UI.

**Open it:** https://stephensaid.github.io/Kitchen-Timers/

On a phone, open the link and choose "Add to Home screen" or "Install app" in the browser menu.

## Known limit
The alarm is reliable only while the app is open on screen. With the phone locked or the app in the background it can be late or missed. The Android app, [Timers](https://github.com/stephensaid/Timers), has the same design and rings with the phone locked.

## What is here
- `BRIEF.md`: what the app does and why
- `mockups/`: the approved screens (`source/` holds the files behind them)
- `src/`: the app. All alarm code is in `src/alarm.js`.

## Run it
```
npm install
npm run dev
```

## Publish it
**GitHub Pages:** every push to `main` publishes the app. In the repository's Settings, Pages, the Source must be "GitHub Actions".

**Your own subdomain (Apache):** run `npm run build` and upload everything in `dist/`, including the hidden `.htaccess` file. The site needs HTTPS.
