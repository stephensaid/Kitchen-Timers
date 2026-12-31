import { useRef, useState } from 'react';
import { Box, Button, ButtonBase, IconButton, Typography } from '@mui/material';
import MuteIcon from '@mui/icons-material/VolumeOffOutlined';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Sheet from './Sheet.jsx';
import HoldButton from './HoldButton.jsx';
import { ago } from './time.js';

function Extend({ big, name, onExtend }) {
  const [minutes, setMinutes] = useState(5);
  const step = (by) => () => setMinutes((m) => Math.min(99, Math.max(1, m + by)));
  const round = big ? { width: 60, height: 60, borderRadius: '50%', flex: 'none' } : { width: 44, height: 52, borderRadius: '14px', bgcolor: 'transparent', flex: 'none' };
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: big ? 2.5 : 0, flex: 'none' }}>
      <HoldButton aria-label={`One minute less for ${name}`} onStep={step(-1)} sx={round}><RemoveIcon /></HoldButton>
      <ButtonBase aria-label={`Add ${minutes} minutes to ${name}`} onClick={() => onExtend(minutes)}
        sx={{ bgcolor: 'soft', color: 'softText', flexDirection: 'column', fontFamily: 'inherit', width: big ? 104 : 60, height: big ? 80 : 52, borderRadius: big ? '20px' : '14px' }}>
        <Box component="span" sx={{ fontSize: big ? 32 : 21, fontWeight: 500, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums' }}>+{minutes}</Box>
        <Box component="span" sx={{ fontSize: big ? 15 : 13, lineHeight: 1.2 }}>min</Box>
      </ButtonBase>
      <HoldButton aria-label={`One minute more for ${name}`} onStep={step(1)} sx={round}><AddIcon /></HoldButton>
    </Box>
  );
}

export default function ExpiredSheet({ expired, now, ringing, onMute, onStop, onExtend }) {
  // Keeps the last content in place while the sheet slides away.
  const last = useRef([]);
  if (expired.length) last.current = expired;
  const list = last.current;
  const mute = (
    <IconButton aria-label="Mute alarm" disabled={!ringing} onClick={onMute} sx={{ width: 48, height: 48, color: 'text.primary', flex: 'none' }}><MuteIcon /></IconButton>
  );
  return (
    <Sheet open={expired.length > 0} label="Time’s up">
      {list.length === 1 ? (
        <>
          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <Box sx={{ width: 48, flex: 'none' }} />
            <Box sx={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
              <Typography component="h2" noWrap sx={{ fontSize: 26, fontWeight: 500 }}>{list[0].name}</Typography>
              <Typography sx={{ color: 'text.secondary' }}>Time’s up · {ago(now - list[0].endAt).toLowerCase()}</Typography>
            </Box>
            {mute}
          </Box>
          <Button variant="contained" disableElevation onClick={() => onStop([list[0].id])} sx={{ alignSelf: 'center', flex: 'none', my: 3.5, width: 168, height: 168, borderRadius: '50%', fontSize: 34 }}>Stop</Button>
          <Extend big key={list[0].id + list[0].endAt} name={list[0].name} onExtend={(m) => onExtend(list[0].id, m)} />
          <Box sx={{ height: 12, flex: 'none' }} />
        </>
      ) : (
        <>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1, flex: 'none' }}>
            <Typography component="h2" sx={{ fontSize: 24, fontWeight: 500 }}>{list.length} timers are up</Typography>
            {mute}
          </Box>
          <Box sx={{ overflowY: 'auto', minHeight: 0 }}>
            {list.map((t) => (
              <Box key={t.id + t.endAt} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 1.25, borderTop: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 7, height: 44, borderRadius: '4px', flex: 'none', bgcolor: t.color || 'primary.main' }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontSize: 16, fontWeight: 500, lineHeight: '19px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{t.name}</Typography>
                  <Typography noWrap sx={{ fontSize: 13, color: 'text.secondary' }}>{ago(now - t.endAt)}</Typography>
                </Box>
                <Extend name={t.name} onExtend={(m) => onExtend(t.id, m)} />
                <Button variant="contained" disableElevation aria-label={`Stop ${t.name}`} onClick={() => onStop([t.id])} sx={{ minWidth: 0, width: 66, height: 48, borderRadius: '24px', fontSize: 16, flex: 'none' }}>Stop</Button>
              </Box>
            ))}
          </Box>
          <Button variant="contained" disableElevation onClick={() => onStop(list.map((t) => t.id))} sx={{ mt: 1.75, height: 60, borderRadius: '30px', fontSize: 20, flex: 'none' }}>Stop all</Button>
        </>
      )}
    </Sheet>
  );
}
