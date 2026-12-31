# Timers: project brief (version 2)

An installable timer web app for the kitchen, used while cooking, in Material Design style, hosted on its own subdomain. Android is the priority. It will be wrapped with Capacitor later, so that alarms can also go off with the phone locked.

## Architecture
- React and Material UI, a service worker, a web app manifest and `.htaccess` for Apache. Static hosting only, no server.
- Locked to the full viewport height, with a top app bar, a navigation drawer and a bottom-right + button.
- Version one's alarm is reliable only while the app is open. All alarm code lives in one module, so Capacitor's native notifications can replace it later.
- Each timer stores its end time, and the time left is calculated from that.
- Presets, settings and running timers are saved on the device and survive a reload.

## Active timers
- Empty state: stopwatch icon and "Start a timer".
- Cards stay in a fixed order and are kept low, so that many fit on screen.
- Each card has two touch-friendly icon buttons, Reset and Cancel.
- Shortcuts: swipe right to cancel, swipe left to reset. Undo shows for a few seconds.
- No pause or resume.
- The + button opens a sheet to start a preset or a custom time.
- Custom time is hours and minutes only, no seconds, set with large buttons: minus and plus 1 for hours; minus and plus 1 and 5 for minutes. No typing needed.

## Expired timers (bottom sheet)
- One timer: a big Stop button in the middle, the extend row under it, and Mute in a corner.
- Extend row: minus, a large "+5" with a smaller "min" under it, plus. Minus and plus change the number by 1 minute. Tapping the number itself restarts the timer with that time.
- Several timers: one sheet lists them all, each with its own Stop and extend controls, and a "Stop all" button. Extending one takes it off the list while the others keep ringing.
- Mute silences the sound and leaves the sheet open.

## Navigation drawer
- Maintain timers, Settings, and a dark mode switch.

## Maintain timers
- Preset cards with a colour bar, a drag handle for reordering (touch-friendly library), edit and delete.

## Settings
- Theme colour (default blue).
- Screen always on, requested again whenever the user returns to the app.
- Auto stop alarm: a switch (on by default), plus how long the alarm rings, from 1 to 10 seconds (default 3). It rings once and does not repeat, so nobody has to stop cooking to silence it. The sheet stays open afterwards. If another timer runs out later, that one rings too.
- Timer Style is dropped. There is one style.

## Known limits of version one
- With the phone locked or the app in the background, an alarm can be late or missed. Expired timers show when the app is opened again.
- On iPhone, the silent switch may mute the alarm. This is accepted for now.

## Deployment
- `index.html`, `manifest.json`, `sw.js`, `.htaccess`, the app bundle, and icons including a maskable one for Android.
- `index.html` and `sw.js` are not cached for long, so that updates come through.

## Order of work
1. Mockups for approval.
2. Working version to try in the chat.
3. GitHub Pages for now, then the subdomain.
