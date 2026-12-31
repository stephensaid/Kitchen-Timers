import { Box, ButtonBase } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

export default function Swatches({ colors, value, onChange, label }) {
  return (
    <Box role="group" aria-label={label} sx={{ display: 'grid', gridTemplateColumns: `repeat(${colors.length}, minmax(0, 44px))`, justifyContent: 'space-between', gap: 1 }}>
      {colors.map(([name, hex]) => (
        <ButtonBase key={hex} aria-label={name} aria-pressed={value === hex} onClick={() => onChange(hex)}
          sx={{ width: '100%', aspectRatio: '1', borderRadius: '50%', bgcolor: hex, color: '#fff', outline: value === hex ? '3px solid' : 'none', outlineColor: (t) => t.palette.text.primary, outlineOffset: '-1px' }}>
          {value === hex && <CheckIcon />}
        </ButtonBase>
      ))}
    </Box>
  );
}
