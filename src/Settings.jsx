import { Box, Divider, Paper, Switch, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import HoldButton from './HoldButton.jsx';
import Swatches from './Swatches.jsx';
import { THEMES } from './storage.js';

function Toggle({ title, text, checked, onChange }) {
  return (
    <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, cursor: 'pointer' }}>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontWeight: 500 }}>{title}</Typography>
        <Typography sx={{ fontSize: 14, color: 'text.secondary' }}>{text}</Typography>
      </Box>
      <Switch checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </Box>
  );
}

export default function Settings({ settings, setSettings }) {
  const set = (key) => (value) => setSettings((s) => ({ ...s, [key]: value }));
  const seconds = (by) => () => setSettings((s) => ({ ...s, ringSeconds: Math.min(10, Math.max(1, s.ringSeconds + by)) }));
  const round = { width: 48, height: 48, borderRadius: '50%' };
  const card = { flex: 'none', borderRadius: '12px', mb: 0.5 };
  return (
    <>
      <Paper elevation={1} sx={{ ...card, p: 2 }}>
        <Typography component="h2" sx={{ fontWeight: 500, mb: 1.5 }}>Theme colour</Typography>
        <Swatches colors={THEMES} value={settings.color} onChange={set('color')} label="Theme colour" />
      </Paper>
      <Paper elevation={1} sx={card}>
        <Toggle title="Screen always on" text={'wakeLock' in navigator ? 'Keeps the screen awake while the app is open' : 'This browser can’t keep the screen awake'} checked={settings.awake} onChange={set('awake')} />
      </Paper>
      <Paper elevation={1} sx={card}>
        <Toggle title="Auto stop alarm" text={settings.autoStop ? 'The alarm rings once, then goes quiet by itself' : 'The alarm rings until you stop or mute it'} checked={settings.autoStop} onChange={set('autoStop')} />
        {settings.autoStop && (
          <>
            <Divider />
            <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1.25 }}>
              <Typography sx={{ flex: 1 }}>Ring for</Typography>
              <HoldButton aria-label="One second less" onStep={seconds(-1)} sx={round}><RemoveIcon /></HoldButton>
              <Typography sx={{ width: 72, textAlign: 'center', fontSize: 18, fontWeight: 500 }}>{settings.ringSeconds} s</Typography>
              <HoldButton aria-label="One second more" onStep={seconds(1)} sx={round}><AddIcon /></HoldButton>
            </Box>
          </>
        )}
      </Paper>
    </>
  );
}
