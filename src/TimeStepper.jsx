import { Box, Typography } from '@mui/material';
import HoldButton from './HoldButton.jsx';

export const MAX_MINUTES = 23 * 60 + 59;

function Value({ value, unit }) {
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography sx={{ fontSize: 32, lineHeight: '38px', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{value}</Typography>
      <Typography sx={{ fontSize: 14, lineHeight: '18px', color: 'text.secondary' }}>{unit}</Typography>
    </Box>
  );
}

// Hours and minutes, set with large buttons. `setMinutes` takes an updater.
export default function TimeStepper({ minutes, setMinutes }) {
  const button = (by, text, label) => (
    <HoldButton aria-label={label} onStep={() => setMinutes((m) => Math.min(MAX_MINUTES, Math.max(0, m + by)))} sx={{ height: 60, borderRadius: '16px', fontSize: 22 }}>{text}</HoldButton>
  );
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '10px 8px', alignItems: 'center' }}>
      <span />
      {button(-60, '−', 'One hour less')}
      <Value value={Math.floor(minutes / 60)} unit="hours" />
      {button(60, '+', 'One hour more')}
      <span />
      {button(-5, '−5', 'Five minutes less')}
      {button(-1, '−1', 'One minute less')}
      <Value value={String(minutes % 60).padStart(2, '0')} unit="min" />
      {button(1, '+1', 'One minute more')}
      {button(5, '+5', 'Five minutes more')}
    </Box>
  );
}
