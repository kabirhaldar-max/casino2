import React from 'react';

export const Home: React.FC = () => {
  return (
    <div className="app-content animate-fade-in">
      <div className="breadcrumb">
        <span style={{ color: '#9ca3af', marginRight: '0.5rem' }}>&lt;</span> Home Casino
      </div>

      {/* Hero Section */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">JetX</h1>
          <p className="hero-subtitle">SmartSoft • RTP: 97%</p>
          <div className="hero-actions">
            <button className="btn btn-primary" style={{ backgroundColor: '#3b82f6', color: '#fff', boxShadow: 'none' }}>Deposit</button>
            <button className="btn btn-outline" style={{ borderColor: '#4b5563', color: '#fff' }}>Demo</button>
          </div>
        </div>
        <div className="hero-image">
          {/* Placeholder for JetX plane graphic */}
          <div style={{ width: '200px', height: '100px', background: 'linear-gradient(to right, transparent, #fff, transparent)', opacity: 0.5, transform: 'skew(-20deg)' }}></div>
        </div>
      </div>

      {/* Prize Pool */}
      <div className="prize-pool-banner">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ color: '#3b82f6', marginRight: '0.5rem', fontSize: '1.2rem' }}>💎</span>
          <span style={{ fontWeight: 'bold' }}>Prize Pool:</span>
          <span style={{ marginLeft: '0.5rem' }}>₹59486</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', color: '#9ca3af', fontSize: '0.875rem' }}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: '4px' }}>
            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
          </svg>
          18 days left &gt;
        </div>
      </div>

      {/* Horizontal Game Row 1 */}
      <h3 className="section-title">More from SmartSoft</h3>
      <div className="game-row">
        <div className="game-card">
          <div className="game-img" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1540324155970-146aa2788e28?w=200&h=150&fit=crop")' }}>
            <span className="badge-blue">💎</span>
          </div>
          <div className="game-info">
            <span>CricketX</span>
            <span>☆</span>
          </div>
        </div>
        <div className="game-card">
          <div className="game-img" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=200&h=150&fit=crop")' }}>
            <span className="badge-blue">💎</span>
          </div>
          <div className="game-info">
            <span>Mine Island</span>
            <span>☆</span>
          </div>
        </div>
        <div className="game-card">
          <div className="game-img" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=200&h=150&fit=crop")' }}>
            <span className="badge-blue">💎</span>
          </div>
          <div className="game-info">
            <span>Balloon</span>
            <span>☆</span>
          </div>
        </div>
        <div className="game-card">
          <div className="game-img" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=200&h=150&fit=crop")' }}>
            <span className="badge-blue">💎</span>
          </div>
          <div className="game-info">
            <span>PlinkoX</span>
            <span>☆</span>
          </div>
        </div>
      </div>

      {/* Horizontal Game Row 2 */}
      <h3 className="section-title" style={{ marginTop: '2.5rem' }}>Popular Games</h3>
      <div className="game-row">
        <div className="game-card large">
          <div className="game-img" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=400&h=200&fit=crop")' }}>
            <span className="badge-blue">💎</span>
            <span className="badge-free" style={{ left: '30px' }}>FREE</span>
          </div>
          <div className="game-info">
            <div>
              <div style={{ fontWeight: 'bold' }}>Aviator</div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Spribe • RTP: 97%</div>
            </div>
            <span>☆</span>
          </div>
        </div>
        <div className="game-card large">
          <div className="game-img" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=200&fit=crop")' }}>
            <span className="badge-blue">💎</span>
          </div>
          <div className="game-info">
            <div>
              <div style={{ fontWeight: 'bold' }}>JetX</div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>SmartSoft • RTP: 97%</div>
            </div>
            <span>☆</span>
          </div>
        </div>
      </div>

    </div>
  );
};
