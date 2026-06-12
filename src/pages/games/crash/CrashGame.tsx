import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { LiveBets } from './LiveBets';
import type { PlayerBet } from './LiveBets';
import { BettingControls } from './BettingControls';
import { GameCanvas } from './GameCanvas';
import './CrashGame.css';

type GameState = 'WAITING' | 'IN_FLIGHT' | 'CRASHED';

// Dummy initial bets
const INITIAL_BETS: PlayerBet[] = [
  { id: '1', name: 'JohnD', amount: 500 },
  { id: '2', name: 'Alex99', amount: 1200 },
  { id: '3', name: 'MariaK', amount: 300 },
  { id: '4', name: 'Guest441', amount: 50 },
  { id: '5', name: 'HighRoller', amount: 10000 },
];

export const CrashGame: React.FC = () => {
  const { theme } = useParams<{ theme: string }>();
  const activeTheme = theme || 'jetx';

  const [gameState, setGameState] = useState<GameState>('WAITING');
  const [multiplier, setMultiplier] = useState(1.00);
  const [history, setHistory] = useState<number[]>([1.24, 2.50, 1.01, 14.50, 3.20, 1.88, 1.12]);
  const [liveBets, setLiveBets] = useState<PlayerBet[]>(INITIAL_BETS);
  
  const crashPointRef = useRef(1.00);
  const flightStartTimeRef = useRef(0);

  // Game Loop Logic
  useEffect(() => {
    let animationFrameId: number;
    let timeoutId: ReturnType<typeof setTimeout>;

    const startNewRound = () => {
      setGameState('WAITING');
      setMultiplier(1.00);
      setLiveBets(INITIAL_BETS); // Reset dummy bets
      
      // After 5 seconds waiting, start flight
      timeoutId = setTimeout(() => {
        // Generate random crash point (simplified logic for frontend demo)
        // High chance of early crash, rare chance of moon
        const rand = Math.random();
        let point = 1.00;
        if (rand < 0.3) point = 1.00 + Math.random() * 0.5; // 1.00x - 1.50x
        else if (rand < 0.8) point = 1.50 + Math.random() * 3.5; // 1.50x - 5.00x
        else if (rand < 0.95) point = 5.00 + Math.random() * 15; // 5.00x - 20.00x
        else point = 20.00 + Math.random() * 80; // 20.00x - 100.00x

        crashPointRef.current = point;
        flightStartTimeRef.current = performance.now();
        setGameState('IN_FLIGHT');
      }, 5000);
    };

    const updateFlight = (timestamp: number) => {
      if (gameState !== 'IN_FLIGHT') return;

      const elapsedMs = timestamp - flightStartTimeRef.current;
      const elapsedSec = elapsedMs / 1000;
      
      // Calculate multiplier curve: Exponential growth
      // Formula: 1.00 * e^(0.06 * t)
      const currentMult = Math.pow(Math.E, 0.06 * elapsedSec);
      
      if (currentMult >= crashPointRef.current) {
        // Crash!
        setMultiplier(crashPointRef.current);
        setGameState('CRASHED');
        setHistory(prev => [parseFloat(crashPointRef.current.toFixed(2)), ...prev].slice(0, 20));
        
        // Start next round after 3 seconds
        timeoutId = setTimeout(startNewRound, 3000);
      } else {
        setMultiplier(currentMult);
        
        // Simulate random users cashing out
        if (Math.random() < 0.05) {
          setLiveBets(prev => {
            const activeBets = prev.filter(b => !b.multiplier);
            if (activeBets.length > 0) {
              const randomIndex = Math.floor(Math.random() * activeBets.length);
              const betToCashout = activeBets[randomIndex];
              return prev.map(b => 
                b.id === betToCashout.id ? { ...b, multiplier: parseFloat(currentMult.toFixed(2)) } : b
              );
            }
            return prev;
          });
        }
        
        animationFrameId = requestAnimationFrame(updateFlight);
      }
    };

    if (gameState === 'WAITING' && multiplier === 1.00) {
      startNewRound();
    } else if (gameState === 'IN_FLIGHT') {
      animationFrameId = requestAnimationFrame(updateFlight);
    }

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameState]);

  // Handlers for betting panel
  const handleBet = (panelId: number, amount: number) => {
    // Add user to live bets
    setLiveBets(prev => [...prev, { id: `user_${panelId}`, name: 'You', amount }]);
  };

  const handleCashout = (panelId: number, cashoutMult: number) => {
    // Update live bets to show user cashed out
    setLiveBets(prev => prev.map(b => 
      b.id === `user_${panelId}` ? { ...b, multiplier: cashoutMult } : b
    ));
  };

  return (
    <div className="crash-game-container">
      <LiveBets bets={liveBets} gameState={gameState} />
      
      <div className="crash-main-area">
        {/* History Bar */}
        <div className="crash-history-bar">
          {history.map((mult, idx) => (
            <div key={idx} className={`history-item ${mult < 2 ? 'red' : mult < 10 ? 'green' : 'gold'}`}>
              {mult.toFixed(2)}x
            </div>
          ))}
        </div>

        {/* Game Canvas */}
        <GameCanvas gameState={gameState} multiplier={multiplier} theme={activeTheme} />

        {/* Bottom Controls */}
        <div className="crash-betting-area">
          <BettingControls 
            id={1} 
            gameState={gameState} 
            currentMultiplier={multiplier}
            onBet={(amount) => handleBet(1, amount)}
            onCashout={(mult) => handleCashout(1, mult)}
          />
          <BettingControls 
            id={2} 
            gameState={gameState} 
            currentMultiplier={multiplier}
            onBet={(amount) => handleBet(2, amount)}
            onCashout={(mult) => handleCashout(2, mult)}
          />
        </div>
      </div>
    </div>
  );
};
