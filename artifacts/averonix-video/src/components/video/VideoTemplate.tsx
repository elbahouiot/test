import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';

export const SCENE_DURATIONS = {
  open: 4500,
  frameworks: 5500,
  vendors: 5000,
  insights: 5000,
  close: 5000,
};

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  open: Scene1,
  frameworks: Scene2,
  vendors: Scene3,
  insights: Scene4,
  close: Scene5,
};

const bgPositions = [
  { x: '50%', y: '50%', scale: 1.8, opacity: 0.22 },
  { x: '25%', y: '30%', scale: 1.2, opacity: 0.18 },
  { x: '75%', y: '60%', scale: 1.4, opacity: 0.20 },
  { x: '40%', y: '70%', scale: 1.0, opacity: 0.18 },
  { x: '50%', y: '50%', scale: 2.0, opacity: 0.28 },
];

const orb2Positions = [
  { x: '80%', y: '20%' },
  { x: '70%', y: '70%' },
  { x: '20%', y: '65%' },
  { x: '60%', y: '20%' },
  { x: '50%', y: '45%' },
];

const gridLine1 = [
  { top: '50%', opacity: 0.04 },
  { top: '30%', opacity: 0.06 },
  { top: '45%', opacity: 0.05 },
  { top: '55%', opacity: 0.06 },
  { top: '50%', opacity: 0.08 },
];

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  muted = false,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  muted?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '') as keyof typeof SCENE_DURATIONS;
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  const bg = bgPositions[sceneIndex] ?? bgPositions[0];
  const orb2 = orb2Positions[sceneIndex] ?? orb2Positions[0];
  const gl1 = gridLine1[sceneIndex] ?? gridLine1[0];

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Persistent radial glow — morphs between scenes */}
      <motion.div
        className="absolute w-[80vw] h-[80vh] rounded-full blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(197,96,204,0.25) 0%, transparent 70%)',
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          left: bg.x,
          top: bg.y,
          scale: bg.scale,
          opacity: bg.opacity,
        }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Secondary accent orb */}
      <motion.div
        className="absolute w-[40vw] h-[40vw] rounded-full blur-[80px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(64,207,200,0.12) 0%, transparent 70%)',
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ left: orb2.x, top: orb2.y, opacity: sceneIndex === 4 ? 0.3 : 0.12 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Floating grid lines — persistent, subtle */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{ background: 'rgba(197,96,204,0.12)' }}
        animate={{ top: gl1.top, opacity: gl1.opacity }}
        transition={{ duration: 1.6 }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{ background: 'rgba(197,96,204,0.06)', top: '25%' }}
        animate={{ opacity: [0.03, 0.07, 0.03] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{ background: 'rgba(197,96,204,0.06)', top: '75%' }}
        animate={{ opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Floating accent shapes */}
      <motion.div
        className="absolute w-[3px] pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(197,96,204,0.5), transparent)', height: '20vh' }}
        animate={{
          left: ['15%', '18%', '12%', '22%', '50%'][sceneIndex],
          top: ['20%', '40%', '55%', '30%', '35%'][sceneIndex],
          opacity: 0.6,
        }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="absolute rounded-full border pointer-events-none"
        style={{ borderColor: 'rgba(197,96,204,0.15)', width: '20vw', height: '20vw' }}
        animate={{
          left: ['70%', '80%', '10%', '65%', '50%'][sceneIndex],
          top: ['10%', '60%', '20%', '70%', '40%'][sceneIndex],
          scale: [1, 0.8, 1.2, 0.9, 1.4][sceneIndex],
          opacity: 0.4,
          rotate: sceneIndex * 45,
        }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Small drifting dots */}
      {[0, 1, 2, 3, 4].map(i => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full pointer-events-none"
          style={{ background: 'rgba(197,96,204,0.5)' }}
          animate={{
            x: [0, (i % 2 === 0 ? 20 : -20), 0],
            y: [0, (i % 3 === 0 ? -15 : 15), 0],
          }}
          initial={{
            left: `${15 + i * 17}%`,
            top: `${20 + i * 14}%`,
          }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
        />
      ))}

      {/* Scene foreground content */}
      <AnimatePresence mode="popLayout">
        {SceneComponent && <SceneComponent key={currentSceneKey} />}
      </AnimatePresence>

      {/* Audio */}
      <audio
        src={`${import.meta.env.BASE_URL}audio/bg_music.mp3`}
        preload="auto"
        autoPlay
        muted={muted}
      />
    </div>
  );
}
