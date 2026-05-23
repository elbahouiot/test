import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const METRICS = [
  { label: 'Controls Implemented', value: 94, total: 100, color: '#40CFC8' },
  { label: 'Evidence Collected', value: 87, total: 100, color: '#C560CC' },
  { label: 'Policies Updated', value: 78, total: 100, color: '#E08AE8' },
  { label: 'Risks Mitigated', value: 91, total: 100, color: '#40CFC8' },
];

function AnimatedNumber({ target, delay }: { target: number; delay: number }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const start = performance.now();
      const duration = 1200;
      const step = () => {
        const elapsed = performance.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setVal(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(timeout);
  }, [target, delay]);

  return <>{val}</>;
}

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 0),
      setTimeout(() => setPhase(2), 450),
      setTimeout(() => setPhase(3), 700),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-[8vw]"
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-full max-w-[80vw]">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 25 }}
          animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="text-[1.2vw] tracking-[0.3em] uppercase mb-1"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}
          >
            Real-Time Insights
          </p>
          <h2
            className="text-[4.5vw] font-black tracking-tight"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
          >
            Always Audit-Ready
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-5">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              className="rounded-xl p-6"
              style={{
                background: 'rgba(197,96,204,0.05)',
                border: '1px solid rgba(197,96,204,0.15)',
              }}
              initial={{ opacity: 0, y: 35 }}
              animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 28,
                delay: phase >= 2 ? i * 0.1 : 0,
              }}
            >
              <div className="flex items-end justify-between mb-4">
                <p
                  className="text-[1.05vw] leading-tight"
                  style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}
                >
                  {m.label}
                </p>
                <p
                  className="text-[2.8vw] font-black tabular-nums leading-none"
                  style={{ fontFamily: 'var(--font-display)', color: m.color }}
                >
                  <AnimatedNumber target={m.value} delay={phase >= 3 ? i * 100 + 200 : 0} />%
                </p>
              </div>
              <div
                className="h-2 rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${m.color}99, ${m.color})` }}
                  initial={{ width: 0 }}
                  animate={phase >= 3 ? { width: `${m.value}%` } : { width: 0 }}
                  transition={{ duration: 1.0, delay: i * 0.1 + 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex gap-6 mt-6 justify-center"
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {['Continuous Monitoring', 'Automated Evidence', 'Instant Reports'].map((tag, i) => (
            <span
              key={i}
              className="text-[0.85vw] tracking-wider uppercase px-4 py-1.5 rounded-full"
              style={{
                border: '1px solid rgba(197,96,204,0.3)',
                color: 'var(--color-primary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
