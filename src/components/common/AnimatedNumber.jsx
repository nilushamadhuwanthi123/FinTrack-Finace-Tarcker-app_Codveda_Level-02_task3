import { useEffect, useRef, useState } from 'react';
import { formatCurrency } from '../../utils/format.js';

// Animates from the previous value to the new one whenever `value` changes.
// Used for balance/income/expense figures so updates feel alive rather than
// snapping instantly.
export default function AnimatedNumber({ value, signed = false, duration = 700, className = '' }) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const rafRef = useRef(null);

  useEffect(() => {
    const from = fromRef.current;
    const to = value;
    const start = performance.now();

    if (from === to) {
      setDisplay(to);
      return;
    }

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(from + (to - from) * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span className={`font-mono-num tabular-nums ${className}`}>{formatCurrency(display, { signed })}</span>;
}
