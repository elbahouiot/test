import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Scene5() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 0),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 1300),
      setTimeout(() => setPhase(4), 2200),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const letters = 'AVERONIX'.split('');

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.94, filter: 'blur(12px)' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(197,96,204,0) 0%, transparent 100%)' }}
        animate={phase >= 1 ? {
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(197,96,204,0.18) 0%, transparent 70%)'
        } : {}}
        transition={{ duration: 1.5 }}
      />

      <div className="relative text-center">
        <motion.p
          className="text-[1.2vw] tracking-[0.5em] uppercase mb-6"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}
          initial={{ opacity: 0, y: 15 }}
          animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5 }}
        >
          Introducing
        </motion.p>

        <h1
          className="text-[12vw] font-black tracking-[-0.02em] leading-none select-none"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {letters.map((char, i) => (
            <motion.span
              key={i}
              style={{
                display: 'inline-block',
                background: phase >= 2
                  ? `linear-gradient(135deg, #E08AE8 0%, #C560CC 40%, #8B3A92 100%)`
                  : 'transparent',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: phase >= 2 ? 'transparent' : 'rgba(242,238,255,0.15)',
                backgroundClip: 'text',
                color: phase >= 2 ? 'transparent' : 'rgba(242,238,255,0.15)',
                transition: 'all 0.3s ease',
              }}
              initial={{ opacity: 0, y: 60, rotateY: -30 }}
              animate={phase >= 2 ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0.15, y: 0, rotateY: 0 }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 24,
                delay: phase >= 2 ? i * 0.055 : 0,
              }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.div
          className="mt-2 mx-auto h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #C560CC, transparent)' }}
          initial={{ width: 0 }}
          animate={phase >= 3 ? { width: '60%' } : { width: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.p
          className="text-[2.5vw] font-light tracking-[0.25em] uppercase mt-5"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={phase >= 3 ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.7 }}
        >
          Trust, Automated.
        </motion.p>

        <motion.p
          className="text-[1.1vw] tracking-wider mt-4"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)' }}
          initial={{ opacity: 0 }}
          animate={phase >= 4 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          averonix.io
        </motion.p>
      </div>
    </motion.div>
  );
}
