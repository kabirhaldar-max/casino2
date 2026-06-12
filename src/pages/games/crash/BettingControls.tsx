import React, { useState } from 'react';

interface BettingControlsProps {
  id: number;
  gameState: 'WAITING' | 'IN_FLIGHT' | 'CRASHED';
  currentMultiplier: number;
  onBet: (amount: number, autoCashout?: number) => void;
  onCashout: (multiplier: number) => void;
}

export const BettingControls: React.FC<BettingControlsProps> = ({ gameState, currentMultiplier, onBet, onCashout }) => {
  const [betAmount, setBetAmount] = useState<string>('100');
  const [autoCashout, setAutoCashout] = useState<string>('');
  const [isBetPlaced, setIsBetPlaced] = useState(false);
  const [isNextRoundBet, setIsNextRoundBet] = useState(false);
  const [cashedOutAt, setCashedOutAt] = useState<number | null>(null);

  // Reset when game goes back to WAITING
  React.useEffect(() => {
    if (gameState === 'WAITING') {
      if (isNextRoundBet) {
        setIsBetPlaced(true);
        setIsNextRoundBet(false);
      } else {
        setIsBetPlaced(false);
      }
      setCashedOutAt(null);
    }
  }, [gameState]);

  // Handle auto-cashout logic
  React.useEffect(() => {
    if (gameState === 'IN_FLIGHT' && isBetPlaced && !cashedOutAt && autoCashout) {
      const target = parseFloat(autoCashout);
      if (target && currentMultiplier >= target) {
        handleCashout(target);
      }
    }
  }, [currentMultiplier, gameState, isBetPlaced, cashedOutAt, autoCashout]);

  const handleBet = () => {
    const amount = parseFloat(betAmount);
    if (!amount || amount <= 0) return;

    if (gameState === 'IN_FLIGHT' || gameState === 'CRASHED') {
      setIsNextRoundBet(true);
      return;
    }

    setIsBetPlaced(true);
    onBet(amount, autoCashout ? parseFloat(autoCashout) : undefined);
  };

  const handleCancelBet = () => {
    if (gameState === 'WAITING') {
      setIsBetPlaced(false);
    } else {
      setIsNextRoundBet(false);
    }
  };

  const handleCashout = (overrideMultiplier?: number) => {
    const mult = overrideMultiplier || currentMultiplier;
    setCashedOutAt(mult);
    setIsBetPlaced(false);
    onCashout(mult);
  };

  const currentWin = (parseFloat(betAmount) * currentMultiplier).toFixed(2);

  return (
    <div className={`bet-panel ${isBetPlaced ? 'active-bet' : ''}`}>
      <div className="bet-panel-header">
        <button className="bet-type-btn active">Bet</button>
        <button className="bet-type-btn">Auto</button>
      </div>

      <div className="bet-controls-row">
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="input-group">
            <input 
              type="number" 
              value={betAmount} 
              onChange={(e) => setBetAmount(e.target.value)} 
              disabled={isBetPlaced || isNextRoundBet}
            />
            <span>INR</span>
          </div>
          <div className="quick-bet-buttons">
            <button className="quick-btn" onClick={() => setBetAmount('100')} disabled={isBetPlaced || isNextRoundBet}>100</button>
            <button className="quick-btn" onClick={() => setBetAmount('200')} disabled={isBetPlaced || isNextRoundBet}>200</button>
            <button className="quick-btn" onClick={() => setBetAmount('500')} disabled={isBetPlaced || isNextRoundBet}>500</button>
            <button className="quick-btn" onClick={() => setBetAmount('1000')} disabled={isBetPlaced || isNextRoundBet}>1000</button>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="input-group">
            <input 
              type="number" 
              placeholder="Auto Cashout"
              value={autoCashout} 
              onChange={(e) => setAutoCashout(e.target.value)} 
              disabled={isBetPlaced || isNextRoundBet}
            />
            <span>X</span>
          </div>
          <div style={{ color: '#9ca3af', fontSize: '0.75rem', textAlign: 'center', marginTop: 'auto', marginBottom: '8px' }}>
            Auto cashout multiplier
          </div>
        </div>
      </div>

      {cashedOutAt ? (
        <div style={{ padding: '16px', textAlign: 'center', backgroundColor: 'rgba(16, 185, 129, 0.2)', borderRadius: '12px', color: '#10b981', fontWeight: 'bold' }}>
          Cashed out at {cashedOutAt.toFixed(2)}x
        </div>
      ) : isNextRoundBet ? (
        <button className="main-action-btn cancel" onClick={handleCancelBet}>
          Cancel (Next Round)
        </button>
      ) : isBetPlaced && gameState === 'WAITING' ? (
        <button className="main-action-btn bet" onClick={handleCancelBet} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Click to Cancel</span>
          <span style={{ fontSize: '1.2rem', fontWeight: 900 }}>BET ACCEPTED</span>
        </button>
      ) : isBetPlaced && gameState === 'IN_FLIGHT' ? (
        <button className="main-action-btn bet" onClick={() => handleCashout()} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom, #4ade80, #16a34a)', color: '#000' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: 900 }}>{currentWin} INR</span>
          <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>COLLECT</span>
        </button>
      ) : (
        <button className="main-action-btn bet" onClick={handleBet}>
          Bet
        </button>
      )}
    </div>
  );
};
