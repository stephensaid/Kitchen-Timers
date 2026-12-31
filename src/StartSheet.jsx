import { useState } from 'react';
import { Box, Button, ButtonBase, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PlayIcon from '@mui/icons-material/PlayArrowOutlined';
import Sheet from './Sheet.jsx';
import TimeStepper from './TimeStepper.jsx';
import { MIN, duration } from './time.js';

export default function StartSheet({ open, onClose, presets, onStart }) {
  return <Sheet open={open} onClose={onClose} label="Start a timer"><Content onClose={onClose} presets={presets} onStart={onStart} /></Sheet>;
}

function Content({ onClose, presets, onStart }) {
  const [minutes, setMinutes] = useState(10);
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 'none' }}>
        <Typography component="h2" sx={{ fontSize: 22, fontWeight: 500 }}>Start a timer</Typography>
        <IconButton aria-label="Close" onClick={onClose} sx={{ width: 48, height: 48, mr: -1, color: 'text.primary' }}><CloseIcon /></IconButton>
      </Box>
      <Box sx={{ overflowY: 'auto', minHeight: 56, flexShrink: 1, display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
        {presets.map((p) => (
          <ButtonBase key={p.id} onClick={() => onStart(p)} sx={{ height: 52, flex: 'none', borderRadius: '10px', overflow: 'hidden', bgcolor: 'background.default', gap: 1.5, pr: 1.75, fontSize: 16, textAlign: 'left' }}>
            <Box sx={{ width: 7, alignSelf: 'stretch', flex: 'none', bgcolor: p.color }} />
            <Typography component="span" noWrap sx={{ flex: 1, fontWeight: 500 }}>{p.name}</Typography>
            <Box component="span" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{duration(p.durationMs)}</Box>
            <PlayIcon color="primary" />
          </ButtonBase>
        ))}
        {!presets.length && <Typography color="text.secondary" sx={{ py: 2 }}>No saved timers yet. Add some in Maintain timers.</Typography>}
      </Box>
      <Typography component="h3" sx={{ fontSize: 16, fontWeight: 500, mt: 2, mb: 1, flex: 'none' }}>Custom time</Typography>
      <Box sx={{ flex: 'none' }}><TimeStepper minutes={minutes} setMinutes={setMinutes} /></Box>
      <Button variant="contained" disableElevation disabled={!minutes} onClick={() => onStart({ durationMs: minutes * MIN })} sx={{ flex: 'none', mt: 2, height: 54, borderRadius: '27px', fontSize: 18 }}>Start</Button>
    </>
  );
}
