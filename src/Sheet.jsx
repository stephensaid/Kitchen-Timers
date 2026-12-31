import { Drawer } from '@mui/material';

// The bottom sheet used by every pop-up in the app.
export default function Sheet({ open, onClose, label, children }) {
  return (
    <Drawer anchor="bottom" open={open} onClose={onClose}
      slotProps={{ paper: { role: 'dialog', 'aria-modal': true, 'aria-label': label, sx: { borderRadius: '24px 24px 0 0', p: 2.5, pb: 'calc(20px + env(safe-area-inset-bottom))', maxWidth: 640, mx: 'auto', maxHeight: '94dvh', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' } } }}>
      {children}
    </Drawer>
  );
}
