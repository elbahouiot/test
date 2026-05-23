import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const VENDORS = [
  { name: 'AWS', category: 'Cloud Infrastructure', risk: 'LOW', score: 92, color: '#40CFC8' },
  { name: 'Salesforce', category: 'CRM Platform', risk: 'LOW', score: 87, color: '#40CFC8' },
  { name: 'Stripe', category: 'Payment Processing', risk: 'MED', score: 71, color: '#F0A050' },
  { name: 'Zendesk', category: 'Customer Support', risk: 'MED', score: 68, color: '#F0A050' },
  { name: 'Segment', category: 'Data Analytics', risk: 'HIGH', score: 44, color: '#EF4444' },
];

function RiskBadge({ risk, color }: { risk: string; color: string }) {
  return (
    <span
      className="text-[0.75vw] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
      style={{ background: `${color}22`, color }}
    >
      {risk}
    </span>
  );
}

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 0),
      setTimeout(() => setPhase(2), 400),
      setTimeout(() => setPhase(3), 800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-[8vw]"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(100% 0 0 0)' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-full max-w-[80vw]">
        <motion.div
          className="flex items-end justify-between mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p
              className="text-[1.2vw] tracking-[0.3em] uppercase mb-1"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}
            >
              Vendor Risk
            </p>
            <h2
              className="text-[4.5vw] font-black tracking-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
            >
              Third-Party Intelligence
            </h2>
          </div>

          <motion.div
            className="text-right"
            initial={{ opacity: 0 }}
            animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-[2.5vw] font-black" style={{ color: '#EF4444', fontFamily: 'var(--font-display)' }}>
              1
            </p>
            <p className="text-[0.9vw] tracking-wider uppercase" style={{ color: 'var(--color-text-muted)' }}>
              High Risk
            </p>
          </motion.div>
        </motion.div>

        <div className="flex flex-col gap-2">
          {VENDORS.map((v, i) => (
            <motion.div
              key={v.name}
              className="flex items-center gap-4 rounded-lg px-5 py-3"
              style={{
                background: 'rgba(197,96,204,0.04)',
                border: '1px solid rgba(197,96,204,0.12)',
              }}
              initial={{ opacity: 0, x: 60 }}
              animate={phase >= 2 ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 28,
                delay: phase >= 2 ? i * 0.08 : 0,
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[0.9vw] font-black shrink-0"
                style={{ background: 'rgba(197,96,204,0.12)', color: 'var(--color-primary)', fontFamily: 'var(--font-mono)' }}
              >
                {v.name.slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[1.1vw] font-bold"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
                  >
                    {v.name}
                  </span>
                  <RiskBadge risk={v.risk} color={v.color} />
                </div>
                <p className="text-[0.85vw]" style={{ color: 'var(--color-text-muted)' }}>
                  {v.category}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-[8vw] h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: v.color }}
                    initial={{ width: 0 }}
                    animate={phase >= 3 ? { width: `${v.score}%` } : { width: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span
                  className="text-[1vw] font-bold w-10 text-right tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)', color: v.color }}
                >
                  {v.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
