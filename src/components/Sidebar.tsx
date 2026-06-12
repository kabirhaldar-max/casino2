import React from 'react';
import './Sidebar.css';
import { Link } from 'react-router-dom';

export const Sidebar: React.FC<{ isOpen: boolean; onOpenChat?: () => void }> = ({ isOpen, onOpenChat }) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-content">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" placeholder="Search" />
        </div>

        <div className="game-grid">
          <Link to="/sports" className="game-tile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="tile-icon">🏏</div>
            <span>Sports</span>
          </Link>
          <Link to="/casino" className="game-tile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="tile-icon">🎰</div>
            <span>Casino</span>
          </Link>
          <Link to="/casino" className="game-tile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="tile-icon">🚀</div>
            <span>JetX</span>
          </Link>
          <Link to="/casino" className="game-tile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="tile-icon">✈️</div>
            <span>Aviator</span>
          </Link>
          <Link to="/casino" className="game-tile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="tile-icon">🎡</div>
            <span>Crazy Time</span>
          </Link>
          <Link to="/casino" className="game-tile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="tile-icon">🐔</div>
            <span>Chicken 2.0</span>
          </Link>
        </div>

        <div className="nav-section">
          <h3 className="nav-title">Quick Links</h3>
          <Link to="/casino" className="nav-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className="nav-icon" style={{ color: '#3b82f6' }}>💎</span> Jackpot
            <span className="badge new">New ⚡</span>
          </Link>
          <Link to="/bonuses" className="nav-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className="nav-icon">🎁</span> Bonuses
          </Link>
          <Link to="/bonuses" className="nav-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className="nav-icon">🎟️</span> Promocode
          </Link>
          <Link to="/vip" className="nav-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className="nav-icon" style={{ color: '#fbbf24' }}>👑</span> VIP Club
          </Link>

          <a href="#" className="nav-item" onClick={(e) => { e.preventDefault(); onOpenChat && onOpenChat(); }}>
            <span className="nav-icon" style={{ color: '#f59e0b' }}>💬</span> Live Support
          </a>
        </div>
      </div>
    </aside>
  );
};
