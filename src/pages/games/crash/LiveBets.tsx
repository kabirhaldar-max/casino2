import React from 'react';
import { Users } from 'lucide-react';

export interface PlayerBet {
  id: string;
  name: string;
  amount: number;
  multiplier?: number; // if cashed out
}

interface LiveBetsProps {
  bets: PlayerBet[];
  gameState: 'WAITING' | 'IN_FLIGHT' | 'CRASHED';
}

export const LiveBets: React.FC<LiveBetsProps> = ({ bets }) => {
  const totalBets = bets.reduce((sum, bet) => sum + bet.amount, 0);

  return (
    <div className="crash-live-bets">
      <div className="live-bets-header">
        <h3>
          <Users size={16} /> All Bets
        </h3>
        <div className="live-bets-stats">
          <div>{bets.length} Bets</div>
          <div style={{ color: '#fff', fontWeight: 'bold' }}>₹{totalBets.toFixed(2)}</div>
        </div>
      </div>
      
      <div className="live-bets-list">
        {bets.map((bet) => (
          <div key={bet.id} className="live-bet-item">
            <div className="live-bet-user">
              <div className="user-avatar">{bet.name.substring(0, 2).toUpperCase()}</div>
              <span>{bet.name}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="live-bet-amount">₹{bet.amount.toFixed(2)}</span>
              {bet.multiplier && (
                <span className="live-bet-multiplier">
                  {bet.multiplier.toFixed(2)}x
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
