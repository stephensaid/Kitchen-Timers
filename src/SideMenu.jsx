import { Box, Divider, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Switch, Typography } from '@mui/material';
import ListIcon from '@mui/icons-material/FormatListBulleted';
import TuneIcon from '@mui/icons-material/Tune';
import DarkIcon from '@mui/icons-material/DarkModeOutlined';
import TimerIcon from '@mui/icons-material/TimerOutlined';

export default function SideMenu({ open, onClose, go, dark, setDark }) {
  const item = { height: 56, px: 2.5 };
  return (
    <Drawer open={open} onClose={onClose} slotProps={{ paper: { 'aria-label': 'Menu', sx: { width: 'min(296px, 85vw)' } } }}>
      <Box sx={{ bgcolor: 'bar', color: '#fff', display: 'flex', alignItems: 'flex-end', gap: 1.5, px: 2.5, pb: 2, height: 'calc(120px + env(safe-area-inset-top))', boxSizing: 'border-box', flex: 'none' }}>
        <TimerIcon sx={{ fontSize: 32 }} />
        <Typography sx={{ fontSize: 24, fontWeight: 500, lineHeight: '32px' }}>Timers</Typography>
      </Box>
      <List>
        <ListItemButton sx={item} onClick={() => go('presets')}><ListItemIcon><ListIcon /></ListItemIcon><ListItemText primary="Maintain timers" /></ListItemButton>
        <ListItemButton sx={item} onClick={() => go('settings')}><ListItemIcon><TuneIcon /></ListItemIcon><ListItemText primary="Settings" /></ListItemButton>
        <Divider sx={{ my: 1 }} />
        <ListItemButton component="label" sx={item}>
          <ListItemIcon><DarkIcon /></ListItemIcon><ListItemText primary="Dark mode" />
          <Switch checked={dark} onChange={(e) => setDark(e.target.checked)} />
        </ListItemButton>
      </List>
    </Drawer>
  );
}
