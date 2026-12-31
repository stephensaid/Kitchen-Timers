import { useRef, useState } from 'react';
import { Box, IconButton, Paper, Typography } from '@mui/material';
import ResetIcon from '@mui/icons-material/Replay';
import CloseIcon from '@mui/icons-material/Close';
import { clock, duration } from './time.js';

// Swipe right to cancel, left to reset. Up and down still scrolls the list.
export default function TimerCard({ timer, now, onReset, onCancel }) {
  const [dx, setDx] = useState(0);
  const from = useRef(null);

  const down = (e) => {
    if (e.isPrimary && e.button === 0) from.current = { x: e.clientX, y: e.clientY, swiping: false };
  };
  const move = (e) => {
    const f = from.current;
    if (!f || !e.isPrimary) return;
    const x = e.clientX - f.x;
    if (!f.swiping) {
      if (Math.abs(x) < 12 || Math.abs(x) < Math.abs(e.clientY - f.y)) return;
      f.swiping = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDx(x);
  };
  const end = (e) => {
    const f = from.current;
    from.current = null;
    if (!f?.swiping) return;
    setDx(0);
    const x = e.clientX - f.x;
    if (e.type === 'pointerup' && Math.abs(x) > 110) (x > 0 ? onCancel : onReset)();
  };

  const left = Math.min(timer.endAt - now, timer.extraMs || timer.durationMs);
  return (
    <Box data-testid="timer" sx={{ position: 'relative', flex: 'none', borderRadius: '10px', overflow: 'hidden', bgcolor: dx > 0 ? '#B3261E' : dx < 0 ? 'primary.main' : 'transparent', color: dx > 0 ? '#fff' : 'primary.contrastText' }}>
      {dx !== 0 && (
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, px: 2, display: 'flex', alignItems: 'center', gap: 1, fontWeight: 500, flexDirection: dx > 0 ? 'row' : 'row-reverse' }}>
          {dx > 0 ? <CloseIcon /> : <ResetIcon />}
          {dx > 0 ? 'Cancel' : 'Reset'}
        </Box>
      )}
      <Paper elevation={1} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
        style={{ transform: `translateX(${dx}px)`, transition: dx ? 'none' : 'transform .2s' }}
        sx={{ height: 60, display: 'flex', alignItems: 'center', overflow: 'hidden', touchAction: 'pan-y', borderRadius: '10px' }}>
        <Box sx={{ width: 7, alignSelf: 'stretch', flex: 'none', bgcolor: timer.color || 'primary.main' }} />
        <Box sx={{ flex: 1, minWidth: 0, pl: 1.5 }}>
          <Typography noWrap sx={{ fontSize: 16, fontWeight: 500, lineHeight: '20px' }}>{timer.name}</Typography>
          <Typography noWrap sx={{ fontSize: 13, lineHeight: '17px', color: 'text.secondary' }}>
            {timer.extraMs ? `${duration(timer.extraMs)} extra` : duration(timer.durationMs)}
          </Typography>
        </Box>
        <Typography role="timer" sx={{ fontSize: 27, fontVariantNumeric: 'tabular-nums', pl: 1, pr: 0.5 }}>{clock(left)}</Typography>
        <IconButton aria-label={`Reset ${timer.name}`} onClick={onReset} sx={{ width: 46, height: 56 }}><ResetIcon /></IconButton>
        <IconButton aria-label={`Cancel ${timer.name}`} onClick={onCancel} sx={{ width: 46, height: 56 }}><CloseIcon /></IconButton>
      </Paper>
    </Box>
  );
}
