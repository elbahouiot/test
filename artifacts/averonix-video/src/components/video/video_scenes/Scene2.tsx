import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const FRAMEWORKS = [
  { name: 'SOC 2', desc: 'Trust Services Criteria', color: '#C560CC' },
  { name: 'ISO 27001', desc: 'Information Security', color: '#8B3A92' },
  { name: 'HIPAA', desc: 'Healthcare Compliance', color: '#40CFC8' },
  { name: 'GDPR', desc: 'Data Protection', color: '#E08AE8' },
];

function CheckIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <motion.path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 0),
      setTimeout(() => setPhase(2), 500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-[8vw]"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -60, scale: 0.96 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.p
        className="text-[1.3vw] tracking-[0.3em] uppercase mb-4"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}
        initial={{ opacity: 0 }}
        animate={phase >= 1 ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        Compliance Frameworks
      </motion.p>

      <motion.h2
        className="text-[5vw] font-black tracking-tight mb-10 text-center"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
        initial={{ opacity: 0, y: 30 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        Every Standard. One Platform.
      </motion.h2>

      <div className="grid grid-cols-4 gap-4 w-full max-w-[80vw]">
        {FRAMEWORKS.map((fw, i) => (
          <motion.div
            key={fw.name}
            className="relative rounded-xl border p-6 flex flex-col gap-3"
            style={{
              borderColor: `${fw.color}33`,
              background: `linear-gradient(135deg, ${fw.color}0A 0%, transparent 100%)`,
              backdropFilter: 'blur(8px)',
            }}
            initial={{ opacity: 0, y: 50, scale: 0.92 }}
            animate={phase >= 2 ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.92 }}
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 28,
              delay: phase >= 2 ? i * 0.1 : 0,
            }}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ background: `${fw.color}22`, color: fw.color }}
            >
              <CheckIcon size={20} />
            </div>
            <div>
              <p
                className="text-[1.8vw] font-black leading-none"
                style={{ fontFamily: 'var(--font-display)', color: fw.color }}
              >
                {fw.name}
              </p>
              <p
                className="text-[0.95vw] mt-1"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)' }}
              >
                {fw.desc}
              </p>
            </div>

            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{ border: `1px solid ${fw.color}44` }}
              initial={{ opacity: 0 }}
              animate={phase >= 2 ? { opacity: [0, 1, 0.4] } : { opacity: 0 }}
              transition={{ duration: 1.2, delay: i * 0.1 + 0.3 }}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="flex gap-8 mt-8"
        initial={{ opacity: 0 }}
        animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        {['127 Controls', '94% Coverage', '0 Critical Gaps'].map((stat, i) => (
          <div key={i} className="text-center">
            <p
              className="text-[2.2vw] font-black"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
            >
              {stat.split(' ')[0]}
            </p>
            <p
              className="text-[0.9vw] tracking-wider uppercase"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {stat.split(' ').slice(1).join(' ')}
            </p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
