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
        <motion.div
          className="mb-6 flex justify-center"
          initial={{ opacity: 0, scale: 0.5, filter: 'blur(12px)' }}
          animate={phase >= 1 ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 0.5, filter: 'blur(12px)' }}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.05 }}
        >
          <svg viewBox="0 0 88 100" style={{ width: '4.5vw', height: 'auto' }} xmlns="http://www.w3.org/2000/svg" fill="none" aria-label="Averonix">
            <defs>
              <linearGradient id="s5ShieldGrad" x1="6" y1="6" x2="82" y2="94" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E08AE8"/>
                <stop offset="100%" stopColor="#8B3A92"/>
              </linearGradient>
            </defs>
            <path d="M44 6 L82 20 L82 60 Q82 80 44 94 Q6 80 6 60 L6 20 Z" fill="url(#s5ShieldGrad)"/>
            <g stroke="white" strokeWidth="6.5" strokeLinecap="round" fill="none">
              <polyline points="21,76 44,24 67,76" strokeLinejoin="miter" strokeMiterlimit="12"/>
              <line x1="31" y1="55" x2="57" y2="55"/>
            </g>
          </svg>
        </motion.div>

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
