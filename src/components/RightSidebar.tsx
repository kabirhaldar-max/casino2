import React, { useState } from 'react';
import { useOpenBets } from '../store';
import './RightSidebar.css';

export const RightSidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tracker' | 'games'>('games');
  const [betsTab, setBetsTab] = useState<'open' | 'settled'>('open');
  const openBets = useOpenBets();

  return (
    <aside className="right-sidebar">
      <div className="rs-tabs">
        <button 
          className={`rs-tab ${activeTab === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveTab('tracker')}
        >
          <span style={{ color: '#f59e0b', marginRight: '4px' }}>⚽</span> Match Tracker
        </button>
        <button 
          className={`rs-tab ${activeTab === 'games' ? 'active' : ''}`}
          onClick={() => setActiveTab('games')}
        >
          <span style={{ color: '#f59e0b', marginRight: '4px' }}>🎰</span> Games <span style={{ marginLeft: 'auto', fontSize: '0.6rem' }}>▲</span>
        </button>
      </div>

      {activeTab === 'tracker' ? (
        <div style={{ padding: '1rem', textAlign: 'center', color: '#9ca3af', fontSize: '0.875rem' }}>
          <p>No live matches currently tracked.</p>
          <button className="btn btn-outline" style={{ marginTop: '1rem', borderColor: '#4b5563', color: '#fff', width: '100%' }}>Browse Sports</button>
        </div>
      ) : (
        <div className="rs-widget quick-games">
          <h4 className="widget-title">Quick Games</h4>
          <div className="quick-game-item">
            <div className="game-thumb">Magic Wheel</div>
          </div>
        </div>
      )}

      <div className="rs-tabs" style={{ marginTop: '1rem', borderBottom: '1px solid #374151' }}>
        <button 
          className={`rs-tab-sm ${betsTab === 'open' ? 'active' : ''}`}
          onClick={() => setBetsTab('open')}
        >
          Open Bets {openBets.length > 0 && <span style={{ backgroundColor: '#10b981', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '0.7rem', marginLeft: '4px' }}>{openBets.length}</span>}
        </button>
        <button 
          className={`rs-tab-sm ${betsTab === 'settled' ? 'active' : ''}`}
          onClick={() => setBetsTab('settled')}
        >
          Settled Bets <span style={{ marginLeft: 'auto', fontSize: '0.6rem' }}>▲</span>
        </button>
      </div>

      {betsTab === 'open' && openBets.length > 0 ? (
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {openBets.map((bet, idx) => (
            <div key={idx} style={{ backgroundColor: '#1f2937', padding: '12px', borderRadius: '8px', border: '1px solid #374151' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>{bet.team}</span>
                <span style={{ color: '#f59e0b', fontWeight: 'bold', fontSize: '0.9rem' }}>{bet.odds.toFixed(2)}</span>
              </div>
              <div style={{ color: '#9ca3af', fontSize: '0.75rem', marginBottom: '4px' }}>Winner (incl. super over)</div>
              <div style={{ color: '#6b7280', fontSize: '0.7rem' }}>🏏 {bet.matchup}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bets-empty-state">
          <div className="empty-icon">
            <div className="circle-bg"></div>
            <svg viewBox="0 0 24 24" width="40" height="40" fill="#fff" style={{ position: 'relative', zIndex: 2 }}>
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill={betsTab === 'open' ? "#10b981" : "#6b7280"}/>
            </svg>
          </div>
          <p>{betsTab === 'open' ? 'You have no Open Bets' : 'No Settled Bets recently'}</p>
        </div>
      )}
    </aside>
  );
};
