import { useEffect, useRef } from 'react';
import { ButtonBase } from '@mui/material';

// One tap is one step. Holding it down repeats the step.
export default function HoldButton({ onStep, sx, ...props }) {
  const step = useRef(onStep);
  step.current = onStep;
  const timer = useRef();
  const held = useRef(false);

  const release = () => clearTimeout(timer.current);
  useEffect(() => release, []);
  const press = (e) => {
    if (e.button !== 0) return;
    held.current = false;
    const repeat = () => {
      held.current = true;
      step.current();
      timer.current = setTimeout(repeat, 110);
    };
    timer.current = setTimeout(repeat, 450);
  };
  const click = () => {
    release();
    if (!held.current) step.current();
    held.current = false;
  };
  return (
    <ButtonBase onPointerDown={press} onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onContextMenu={(e) => e.preventDefault()} onClick={click}
      sx={[{ bgcolor: 'soft', color: 'softText', fontFamily: 'inherit', fontWeight: 500, touchAction: 'manipulation' }, sx]} {...props} />
  );
}
