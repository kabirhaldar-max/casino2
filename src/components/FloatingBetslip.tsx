import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Bet } from '../pages/Sports';
import { addOpenBet } from '../store';
import './Betslip.css';

interface BetslipProps {
  bets: Bet[];
  isOpen: boolean;
  onOpen?: () => void;
  onClose: () => void;
  onClear: () => void;
}

export const FloatingBetslip: React.FC<BetslipProps> = ({ bets, isOpen, onOpen, onClose, onClear }) => {
  const [activeTab, setActiveTab] = useState<'single' | 'multibet'>('single');
  const [stake, setStake] = useState<string>('500');
  const [useFreebet, setUseFreebet] = useState(false);
  const portalRootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    portalRootRef.current = document.body;
  }, []);

  // Auto-minimize if no bets
  if (bets.length === 0 || !portalRootRef.current) return null;

  const currentBet = bets[0]; // For Single mode, assuming 1 bet for now
  const numericStake = parseFloat(stake) || 0;
  const maxReturn = (numericStake * currentBet.odds).toFixed(2);
  const totalBet = numericStake.toFixed(2);

  const handleQuickStake = (amount: number) => {
    setStake((numericStake + amount).toString());
  };

  const handleBookBet = () => {
    addOpenBet({
      ...currentBet,
    });
    onClear();
  };

  const content = (
    <div className={`betslip-panel ${!isOpen ? 'minimized' : ''}`}>
      <div className="betslip-header" onClick={!isOpen ? onClose : undefined}>
        <div className="betslip-tabs">
          <button className={`betslip-tab ${activeTab === 'single' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setActiveTab('single'); }}>Single</button>
          <button className={`betslip-tab ${activeTab === 'multibet' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setActiveTab('multibet'); }}>Multibet</button>
        </div>
        <div className="betslip-actions">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" onClick={(e) => { e.stopPropagation(); onClear(); }} style={{ cursor: 'pointer' }}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          {isOpen && (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" onClick={(e) => { e.stopPropagation(); onClose(); }} style={{ cursor: 'pointer' }}><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>
          )}
        </div>
      </div>

      {isOpen && (
        <>
          <div className="betslip-body">
            <div className="bet-item">
              <div className="bet-item-header">
                <div>
                  <h4 className="bet-title">{currentBet.team}</h4>
                  <p className="bet-subtitle">Winner (incl. super over)</p>
                  <div className="bet-match">
                    <span style={{ color: '#3b82f6' }}>🏏</span> {currentBet.matchup}
                  </div>
                </div>
                <div className="bet-odds">{currentBet.odds.toFixed(2)}</div>
              </div>

              <div className="stake-input-container">
                <span className="stake-label">Stake,</span>
                <span className="stake-currency">INR</span>
                <input 
                  type="number" 
                  className="stake-input" 
                  value={stake} 
                  onChange={(e) => setStake(e.target.value)}
                  style={{ paddingLeft: '70px', paddingRight: '50px' }}
                />
              </div>

              <div className="quick-stakes">
                <button className="quick-stake-btn" onClick={() => handleQuickStake(100)}>+100</button>
                <button className="quick-stake-btn" onClick={() => handleQuickStake(300)}>+300</button>
                <button className="quick-stake-btn" onClick={() => handleQuickStake(500)}>+500</button>
                <button className="quick-stake-btn" onClick={() => handleQuickStake(1000)}>+1000</button>
              </div>

              <div className="freebet-toggle">
                <div className="freebet-info">
                  <span style={{ fontSize: '1.2rem' }}>🎟️</span>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Freebet ₹50</div>
                    <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Min Odds 1.10</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Use</span>
                  <div className={`toggle-switch ${useFreebet ? 'active' : ''}`} onClick={() => setUseFreebet(!useFreebet)}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="betslip-footer">
            <div className="betslip-summary">
              <div className="summary-row">
                <span>Total Bet</span>
                <span className="value">INR {totalBet}</span>
              </div>
              <div className="summary-row">
                <span>Max Return</span>
                <span className="value">INR {maxReturn}</span>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-book" onClick={handleBookBet}>Book Bet</button>
              <button className="btn-deposit" onClick={() => alert("Opening Deposit Modal...")}>Deposit</button>
            </div>
            
            <div className="error-text">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
              Insufficient Funds
            </div>
          </div>
        </>
      )}
      
      {!isOpen && (
        <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#3b82f6', borderRadius: '24px', position: 'fixed', bottom: '24px', right: '24px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.5)' }} onClick={() => onOpen && onOpen()}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontWeight: 'bold' }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
            Betslip
            <span style={{ backgroundColor: '#fff', color: '#3b82f6', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem' }}>
              {bets.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return createPortal(content, portalRootRef.current);
};
