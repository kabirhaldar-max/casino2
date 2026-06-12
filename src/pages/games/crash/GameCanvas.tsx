import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface GameCanvasProps {
  gameState: 'WAITING' | 'IN_FLIGHT' | 'CRASHED';
  multiplier: number;
  theme?: string;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ gameState, multiplier, theme = 'jetx' }) => {
  const rocketControls = useAnimation();
  const [waitingTime, setWaitingTime] = useState(5);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (gameState === 'WAITING') {
      setWaitingTime(5);
      interval = setInterval(() => {
        setWaitingTime((prev) => Math.max(0, prev - 0.1));
      }, 100);
      
      // Reset rocket position
      rocketControls.set({ x: 0, y: 0, rotate: 0 });
    }

    return () => clearInterval(interval);
  }, [gameState, rocketControls]);

  useEffect(() => {
    if (gameState === 'IN_FLIGHT') {
      // Animate rocket wiggling and moving slightly up/right
      rocketControls.start({
        x: [0, 10, 5, 20, 15],
        y: [0, -10, -5, -20, -15],
        rotate: [-5, 5, -2, 2, 0],
        transition: { 
          duration: 2, 
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut'
        }
      });
    } else if (gameState === 'CRASHED') {
      // Crash animation
      rocketControls.start({
        y: 100,
        opacity: 0,
        rotate: 45,
        transition: { duration: 0.5, ease: 'easeIn' }
      });
    }
  }, [gameState, rocketControls]);

  const getBackgroundClass = () => {
    switch (theme) {
      case 'aviator': return 'bg-aviator';
      case 'spin-and-win': return 'bg-spin';
      case 'smartsoft-battle': return 'bg-battle';
      default: return '';
    }
  };

  return (
    <div className={`crash-canvas-container ${getBackgroundClass()}`}>
      <div className="stars-bg"></div>
      
      <div className="multiplier-display">
        {gameState === 'WAITING' ? (
          <>
            <div className="multiplier-value waiting">{waitingTime.toFixed(1)}s</div>
            <div className="status-text">Starting Soon</div>
          </>
        ) : (
          <>
            <div className={`multiplier-value ${gameState === 'CRASHED' ? 'crashed' : 'flying'}`}>
              {multiplier.toFixed(2)}x
            </div>
            {gameState === 'CRASHED' && <div className="status-text" style={{ color: '#ef4444' }}>Crashed!</div>}
          </>
        )}
      </div>

      <motion.div 
        className="rocket-container"
        animate={rocketControls}
        initial={{ x: 0, y: 0, opacity: 1 }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Flame */}
          {gameState === 'IN_FLIGHT' && (
            <motion.path 
              d="M30 70 Q10 90 20 100 Q40 80 40 60 Z" 
              fill={theme === 'aviator' ? '#ef4444' : '#f59e0b'}
              animate={{ 
                scale: [1, 1.2, 0.9, 1.1],
                opacity: [0.8, 1, 0.7, 1]
              }}
              transition={{ duration: 0.3, repeat: Infinity }}
            />
          )}
          {/* Vehicle Body based on theme */}
          {theme === 'aviator' ? (
            // Red Biplane
            <>
              <path d="M40 30 C60 30 80 40 80 50 C80 60 40 60 30 50 C20 40 30 30 40 30 Z" fill="#ef4444" />
              <path d="M35 45 L50 25 L55 25 L45 45 Z" fill="#dc2626" />
              <circle cx="60" cy="45" r="5" fill="#1e293b" />
            </>
          ) : theme === 'spin-and-win' ? (
            // UFO / Spin Wheel
            <>
              <ellipse cx="50" cy="50" rx="30" ry="10" fill="#a855f7" />
              <path d="M35 45 C35 30 65 30 65 45 Z" fill="#60a5fa" opacity="0.8" />
              <circle cx="40" cy="50" r="2" fill="#fff" />
              <circle cx="50" cy="50" r="2" fill="#fff" />
              <circle cx="60" cy="50" r="2" fill="#fff" />
            </>
          ) : theme === 'smartsoft-battle' ? (
            // Fighter Jet
            <>
              <path d="M20 50 L80 50 L70 40 L30 40 Z" fill="#475569" />
              <path d="M40 40 L60 40 L50 20 Z" fill="#334155" />
              <path d="M20 50 L40 60 L60 60 L80 50 Z" fill="#1e293b" />
              <circle cx="65" cy="45" r="3" fill="#38bdf8" />
            </>
          ) : (
            // Default JetX
            <>
              <path d="M40 20 C50 10 70 0 80 10 C90 20 80 40 70 50 L40 80 L30 70 L60 40 L40 20 Z" fill="#3b82f6" />
              <path d="M45 25 C55 15 65 10 75 15 C85 20 80 30 70 40 L45 65 L35 55 L60 30 L45 25 Z" fill="#60a5fa" />
              <circle cx="65" cy="25" r="5" fill="#1e293b" />
              <circle cx="64" cy="24" r="2" fill="#94a3b8" />
              <path d="M30 70 L20 80 L10 70 L30 50 Z" fill="#1d4ed8" />
              <path d="M60 40 L70 30 L80 40 L60 60 Z" fill="#1d4ed8" />
            </>
          )}
        </svg>
      </motion.div>
    </div>
  );
};
