'use client';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// Лоадер «Будується міст»: опори виростають, ванти розходяться віялом,
// настил проходить проліт, з'являється монограма MB, завіса йде вгору.
const E = [0.22, 1, 0.36, 1];
const CABLES = [-1, 1].flatMap((side) => [0, 1, 2, 3].map((i) => ({ side, i })));

export default function Loader({ onDone }) {
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const total = reduce ? 500 : 2300;
    const t1 = setTimeout(() => setLeaving(true), total);
    const t2 = setTimeout(() => { document.documentElement.style.overflow = ''; onDone?.(); }, total + 800);
    return () => { clearTimeout(t1); clearTimeout(t2); document.documentElement.style.overflow = ''; };
  }, [onDone, reduce]);

  const d = (s) => (reduce ? { duration: 0 } : { duration: 0.7, delay: s, ease: E });

  return (
    <motion.div className="loader" aria-hidden="true" initial={{ y: 0 }} animate={{ y: leaving ? '-100%' : 0 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <svg className="loader__svg" viewBox="0 0 320 170">
        {/* вода */}
        <motion.path d="M0 150 H320" stroke="var(--sky)" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={d(0)} />
        {/* опори */}
        {[96, 224].map((x, k) => (
          <motion.rect key={x} x={x - 4} width="8" y="30" height="120" fill="var(--ink)" style={{ transformOrigin: `${x}px 150px` }}
            initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={d(0.15 + k * 0.12)} />
        ))}
        {/* ванти */}
        {[96, 224].map((x) => CABLES.map(({ side, i }) => (
          <motion.path key={`${x}${side}${i}`} d={`M${x} ${38 + i * 9} L${x + side * (22 + i * 16)} 112`} stroke="var(--brass)" strokeWidth="1.2" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={d(0.65 + i * 0.07)} />
        )))}
        {/* настил */}
        <motion.path d="M18 112 H302" stroke="var(--ink)" strokeWidth="5" strokeLinecap="square" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ ...d(1.05), duration: reduce ? 0 : 0.8 }} />
      </svg>
      <motion.div className="loader__mark" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={d(1.55)}>
        <span>MedBridge</span>
        <small>Dental &amp; Implant Studio</small>
      </motion.div>
    </motion.div>
  );
}
