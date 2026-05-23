import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 0),
      setTimeout(() => setPhase(2), 350),
      setTimeout(() => setPhase(3), 900),
      setTimeout(() => setPhase(4), 1600),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const headline = 'COMPLIANCE';
  const sub = 'Controlled.';

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      animate={{ clipPath: 'inset(0 0% 0 0)' }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative text-center px-8">
        <motion.div
          className="absolute left-0 right-0 top-1/2 h-px bg-[#C560CC]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: phase >= 1 ? 1 : 0 }}
          style={{ transformOrigin: 'left' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        />

        <h1
          className="text-[11vw] font-black tracking-[-0.03em] leading-none select-none"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
        >
          {headline.split('').map((char, i) => (
            <motion.span
              key={i}
              style={{ display: 'inline-block' }}
              initial={{ opacity: 0, y: 80, rotateX: -50 }}
              animate={phase >= 2 ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 80, rotateX: -50 }}
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 28,
                delay: phase >= 2 ? i * 0.042 : 0,
              }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="text-[3.5vw] font-light tracking-[0.35em] uppercase mt-4"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={phase >= 3 ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 20, filter: 'blur(10px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {sub}
        </motion.p>

        <motion.p
          className="text-[1.4vw] mt-8 tracking-[0.15em] uppercase"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}
          initial={{ opacity: 0 }}
          animate={phase >= 4 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          Automated · Continuous · Audit-Ready
        </motion.p>
      </div>
    </motion.div>
  );
}
