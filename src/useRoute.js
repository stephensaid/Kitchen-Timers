import { useCallback, useEffect, useState } from 'react';

// Screens and sheets are history entries, so Android's Back button closes them.
// Inside another page (the chat preview) the browser history is left alone.
const own = window.self === window.top;

export default function useRoute() {
  const [route, setRoute] = useState('home');
  useEffect(() => {
    if (!own) return undefined;
    history.replaceState({ route: 'home' }, '');
    const pop = (e) => setRoute(e.state?.route ?? 'home');
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, []);
  const open = useCallback((next, replace = false) => {
    if (own) history[replace ? 'replaceState' : 'pushState']({ route: next }, '');
    setRoute(next);
  }, []);
  // Every screen is one step from home, except the preset form.
  const close = useCallback((to = 'home') => {
    if (own) history.back();
    else setRoute(to);
  }, []);
  return [route, open, close];
}
