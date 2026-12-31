import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeProvider, createTheme, lighten, darken, alpha } from '@mui/material/styles';
import { AppBar, Box, Button, CssBaseline, Fab, IconButton, Snackbar, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import BackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import TimerIcon from '@mui/icons-material/TimerOutlined';
import { DEFAULT_SETTINGS, STARTER_PRESETS, newId, useSaved } from './storage.js';
import { MIN, duration } from './time.js';
import * as alarm from './alarm.js';
import useWakeLock from './useWakeLock.js';
import useRoute from './useRoute.js';
import TimerCard from './TimerCard.jsx';
import StartSheet from './StartSheet.jsx';
import ExpiredSheet from './ExpiredSheet.jsx';
import SideMenu from './SideMenu.jsx';
import Presets from './Presets.jsx';
import Settings from './Settings.jsx';

function makeTheme({ color, dark }) {
  const main = dark ? lighten(color, 0.5) : color;
  return createTheme({
    palette: {
      mode: dark ? 'dark' : 'light',
      primary: { main, contrastText: dark ? darken(color, 0.7) : '#fff' },
      background: dark ? { default: '#12151B', paper: '#1F242D' } : { default: '#F3F5F9', paper: '#fff' },
      text: dark ? { primary: '#EEF1F6', secondary: '#AAB3C1' } : { primary: '#1B1F27', secondary: '#565E6C' },
      bar: dark ? darken(color, 0.4) : color,
      soft: alpha(main, dark ? 0.24 : 0.15),
      softText: dark ? lighten(color, 0.8) : darken(color, 0.25),
    },
    shape: { borderRadius: 10 },
    typography: { fontFamily: 'Roboto, system-ui, sans-serif', button: { textTransform: 'none' } },
    components: { MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } } },
  });
}

export default function App() {
  const [timers, setTimers] = useSaved('timers.running', []);
  const [presets, setPresets] = useSaved('timers.presets', STARTER_PRESETS);
  const [settings, setSettings] = useSaved('timers.settings', DEFAULT_SETTINGS);
  const [route, open, close] = useRoute();
  const [now, setNow] = useState(Date.now);
  const [undo, setUndo] = useState(null);
  const [ring, setRing] = useState(0); // 0 is quiet; any other number is one alarm
  const rung = useRef(new Set());

  const theme = useMemo(() => makeTheme(settings), [settings.color, settings.dark]);
  useEffect(() => {
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme.palette.bar);
  }, [theme]);
  useWakeLock(settings.awake);

  // The tick only refreshes the screen. Time left always comes from endAt.
  const active = timers.length > 0;
  useEffect(() => {
    if (!active) return undefined;
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [active]);

  const running = timers.filter((t) => t.endAt > now);
  const expired = timers.filter((t) => t.endAt <= now).sort((a, b) => b.endAt - a.endAt);

  // Ring once for each timer that runs out.
  const expiredKeys = expired.map((t) => `${t.id}:${t.endAt}`).join();
  useEffect(() => {
    if (!expiredKeys) {
      rung.current.clear();
      setRing(0);
      alarm.clearNotifications().catch(() => {});
      return;
    }
    const fresh = expired.filter((t) => !rung.current.has(`${t.id}:${t.endAt}`));
    if (!fresh.length) return;
    fresh.forEach((t) => {
      rung.current.add(`${t.id}:${t.endAt}`);
      if (document.hidden) alarm.notify(t).catch(() => {});
    });
    setRing((n) => n + 1);
  }, [expiredKeys]);

  useEffect(() => {
    if (!ring) return undefined;
    alarm.startAlarm();
    const id = settings.autoStop && setTimeout(() => setRing(0), settings.ringSeconds * 1000);
    return () => {
      clearTimeout(id);
      alarm.stopAlarm();
    };
  }, [ring, settings.autoStop, settings.ringSeconds]);

  const start = ({ name, durationMs, color }) => {
    const t = Date.now();
    setNow(t);
    setTimers((all) => [...all, { id: newId(), name: name || duration(durationMs), durationMs, color, endAt: t + durationMs }]);
    close();
    if (!settings.askedToNotify && alarm.canAskToNotify()) {
      setSettings((s) => ({ ...s, askedToNotify: true }));
      alarm.askToNotify();
    }
  };

  const offerUndo = (message, restore) => setUndo({ key: newId(), message, restore });

  const cancel = (timer) => {
    const index = timers.indexOf(timer);
    setTimers((all) => all.filter((t) => t.id !== timer.id));
    offerUndo(`${timer.name} cancelled`, () => setTimers((all) => all.toSpliced(index, 0, timer)));
  };

  const reset = (timer) => {
    const t = Date.now();
    setNow(t);
    setTimers((all) => all.map((x) => (x.id === timer.id ? { ...x, endAt: t + x.durationMs, extraMs: 0 } : x)));
    offerUndo(`${timer.name} reset`, () => setTimers((all) => all.map((x) => (x.id === timer.id ? timer : x))));
  };

  const stop = (ids) => setTimers((all) => all.filter((t) => !ids.includes(t.id)));

  const extend = (id, minutes) => {
    const t = Date.now();
    setNow(t);
    setTimers((all) => all.map((x) => (x.id === id ? { ...x, endAt: t + minutes * MIN, extraMs: minutes * MIN } : x)));
  };

  const mute = useCallback(() => setRing(0), []);
  const page = route.startsWith('presets') ? 'presets' : route === 'settings' ? 'settings' : 'home';
  const title = { home: 'Timers', presets: 'Maintain timers', settings: 'Settings' }[page];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ height: '100dvh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <AppBar position="static" elevation={0} sx={{ flex: 'none', bgcolor: 'bar', color: '#fff', backgroundImage: 'none', pt: 'env(safe-area-inset-top)' }}>
          <Toolbar disableGutters sx={{ minHeight: '60px !important', px: 1, gap: 1 }}>
            <IconButton color="inherit" aria-label={page === 'home' ? 'Open menu' : 'Back'} onClick={() => (page === 'home' ? open('menu') : close())} sx={{ width: 48, height: 48 }}>
              {page === 'home' ? <MenuIcon /> : <BackIcon />}
            </IconButton>
            <Typography component="h1" sx={{ fontSize: 21, fontWeight: 500 }}>{title}</Typography>
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', p: 1.5, pb: 13, width: '100%', maxWidth: 640, mx: 'auto', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 1 }}>
          {page === 'home' && (running.length ? (
            running.map((t) => <TimerCard key={t.id} timer={t} now={now} onReset={() => reset(t)} onCancel={() => cancel(t)} />)
          ) : (
            <Box sx={{ m: 'auto', textAlign: 'center' }}>
              <TimerIcon color="primary" sx={{ fontSize: 120 }} />
              <Typography sx={{ fontSize: 22, fontWeight: 500, mt: 1 }}>Start a timer</Typography>
            </Box>
          ))}
          {page === 'presets' && <Presets presets={presets} setPresets={setPresets} route={route} open={open} close={() => close('presets')} offerUndo={offerUndo} />}
          {page === 'settings' && <Settings settings={settings} setSettings={setSettings} />}
        </Box>

        {page !== 'settings' && (
          <Fab color="primary" aria-label={page === 'home' ? 'Start a timer' : 'Add a saved timer'} onClick={() => open(page === 'home' ? 'start' : 'presets/new')}
            sx={{ position: 'absolute', right: 20, bottom: 'calc(24px + env(safe-area-inset-bottom))', width: 60, height: 60, borderRadius: '18px' }}>
            <AddIcon sx={{ fontSize: 32 }} />
          </Fab>
        )}

        <SideMenu open={route === 'menu'} onClose={() => close()} go={(r) => open(r, true)} dark={settings.dark} setDark={(dark) => setSettings((s) => ({ ...s, dark }))} />
        <StartSheet open={route === 'start'} onClose={() => close()} presets={presets} onStart={start} />
        <ExpiredSheet expired={expired} now={now} ringing={ring > 0} onMute={mute} onStop={stop} onExtend={extend} />
        <Snackbar key={undo?.key} open={!!undo} autoHideDuration={5000} onClose={(_, reason) => reason !== 'clickaway' && setUndo(null)} message={undo?.message}
          sx={{ right: { xs: 96 }, left: { xs: 12 }, bottom: { xs: 'calc(28px + env(safe-area-inset-bottom))' } }}
          action={<Button color="inherit" sx={{ fontWeight: 700, minHeight: 44, fontSize: 16 }} onClick={() => { undo.restore(); setUndo(null); }}>Undo</Button>} />
      </Box>
    </ThemeProvider>
  );
}
