'use client';

import { useEffect, useState } from 'react';
import styles from './Title.module.css';

const LINE_1 = 'Welcome!!';
const LINE_2 = "Let's check your health condition";

// Typing speeds (ms per character)
const TYPE_SPEED = 75;
const LINE_PAUSE = 450;       // pause after finishing line 1
const HOLD_AT_END = 2800;     // hold full text before restarting
const ERASE_SPEED = 35;       // erase speed when looping

export default function Title() {
  const [mounted, setMounted] = useState(false);
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  // phases: type1 -> pause1 -> type2 -> hold -> erase2 -> erase1 -> restart
  const [phase, setPhase] = useState<
    'type1' | 'pause1' | 'type2' | 'hold' | 'erase2' | 'erase1'
  >('type1');

  // Wait one frame after mount so server HTML matches client first paint.
  // This prevents the "Cannot read properties of null (reading 'removeChild')"
  // hydration error that happens when timers mutate the DOM before hydration finishes.
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    let timeout: ReturnType<typeof setTimeout>;

    switch (phase) {
      case 'type1':
        if (line1.length < LINE_1.length) {
          timeout = setTimeout(
            () => setLine1(LINE_1.slice(0, line1.length + 1)),
            TYPE_SPEED
          );
        } else {
          timeout = setTimeout(() => setPhase('pause1'), 50);
        }
        break;

      case 'pause1':
        timeout = setTimeout(() => setPhase('type2'), LINE_PAUSE);
        break;

      case 'type2':
        if (line2.length < LINE_2.length) {
          timeout = setTimeout(
            () => setLine2(LINE_2.slice(0, line2.length + 1)),
            TYPE_SPEED
          );
        } else {
          timeout = setTimeout(() => setPhase('hold'), 50);
        }
        break;

      case 'hold':
        timeout = setTimeout(() => setPhase('erase2'), HOLD_AT_END);
        break;

      case 'erase2':
        if (line2.length > 0) {
          timeout = setTimeout(
            () => setLine2(line2.slice(0, -1)),
            ERASE_SPEED
          );
        } else {
          timeout = setTimeout(() => setPhase('erase1'), 200);
        }
        break;

      case 'erase1':
        if (line1.length > 0) {
          timeout = setTimeout(
            () => setLine1(line1.slice(0, -1)),
            ERASE_SPEED
          );
        } else {
          timeout = setTimeout(() => setPhase('type1'), 500);
        }
        break;
    }

    return () => clearTimeout(timeout);
  }, [mounted, phase, line1, line2]);

  // Where the cursor should appear — only after mount so SSR markup is empty.
  const cursorOnLine1 =
    mounted && (phase === 'type1' || phase === 'pause1' || phase === 'erase1');
  const cursorOnLine2 =
    mounted && (phase === 'type2' || phase === 'hold' || phase === 'erase2');

  return (
    <header className={styles.wrap}>
      <div className={styles.badge}>
        <span className={styles.badgeDot} />
        Your Personal Wellness Suite
      </div>

      <h1 className={styles.title}>
        <span className={styles.line1} suppressHydrationWarning>
          {line1}
          {cursorOnLine1 && <span className={styles.cursor} aria-hidden="true" />}
          {/* invisible placeholder to lock height when empty */}
          {line1.length === 0 && !cursorOnLine1 && '\u00A0'}
        </span>

        <span className={styles.line2} suppressHydrationWarning>
          {line2}
          {cursorOnLine2 && <span className={styles.cursor} aria-hidden="true" />}
          {line2.length === 0 && !cursorOnLine2 && '\u00A0'}
        </span>
      </h1>

      <div className={styles.divider} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </header>
  );
}
