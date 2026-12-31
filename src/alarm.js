// Everything that makes the phone ring lives in this file. When the app is
// wrapped with Capacitor, native scheduled notifications replace what is here.
let ctx;
let source;
let buzz;

const embedded = window.self !== window.top;

function audio() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!ctx && Ctx) {
    ctx = new Ctx();
    try {
      // Lets newer iPhones play the alarm with the silent switch on.
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch {
      // Not supported.
    }
  }
  return ctx;
}

// Browsers allow sound only after a tap, so this runs on every one.
export function unlockSound() {
  const c = audio();
  if (c && c.state !== 'running') c.resume().catch(() => {});
}

// One second of sound, three beeps and a pause. It loops inside the audio
// engine, so it keeps ringing when the browser slows the page down.
function pattern(c) {
  const rate = c.sampleRate;
  const buffer = c.createBuffer(1, rate, rate);
  const out = buffer.getChannelData(0);
  const beep = 0.14;
  [0, 0.2, 0.4].forEach((at) => {
    for (let i = 0; i < beep * rate; i++) {
      const t = i / rate;
      const edge = Math.min(1, t / 0.005, (beep - t) / 0.01);
      const wave = Math.sin(2 * Math.PI * 1047 * t) + 0.5 * Math.sin(2 * Math.PI * 2093 * t) + 0.3 * Math.sin(2 * Math.PI * 3140 * t);
      out[Math.floor(at * rate) + i] = 0.55 * edge * wave;
    }
  });
  return buffer;
}

export function startAlarm() {
  stopAlarm();
  const c = audio();
  if (c) {
    unlockSound();
    source = c.createBufferSource();
    source.buffer = pattern(c);
    source.loop = true;
    source.connect(c.destination);
    source.start();
  }
  if (navigator.vibrate) {
    const pulse = () => navigator.vibrate([200, 100, 200, 100, 200]);
    pulse();
    buzz = setInterval(pulse, 1000);
  }
}

export function stopAlarm() {
  if (source) {
    source.stop();
    source.disconnect();
    source = undefined;
  }
  if (buzz) {
    clearInterval(buzz);
    buzz = undefined;
    navigator.vibrate(0);
  }
}

export const canAskToNotify = () => !embedded && 'Notification' in window && Notification.permission === 'default';

export function askToNotify() {
  Promise.resolve(Notification.requestPermission()).catch(() => {});
}

const registration = async () =>
  'serviceWorker' in navigator && !embedded ? navigator.serviceWorker.getRegistration() : undefined;

// Used when the app is not on screen.
export async function notify(timer) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const reg = await registration();
  await reg?.showNotification(`${timer.name}: time’s up`, {
    tag: timer.id,
    icon: './icons/icon-192.png',
    vibrate: [400, 200, 400, 200, 400],
    requireInteraction: true,
  });
}

export async function clearNotifications() {
  const reg = await registration();
  (await reg?.getNotifications?.())?.forEach((n) => n.close());
}
