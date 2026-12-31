import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { unlockSound } from './alarm.js';

document.addEventListener('pointerup', unlockSound);
document.addEventListener('keydown', unlockSound);

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);

if (import.meta.env.MODE === 'production') {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
  // Asks the browser not to clear saved timers when space runs low.
  navigator.storage?.persist?.().catch(() => {});
}
