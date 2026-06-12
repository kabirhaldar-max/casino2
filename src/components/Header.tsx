import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import { auth } from '../firebase';
import { Link } from 'react-router-dom';
import { DepositModal } from './DepositModal';
import './Header.css';

interface HeaderProps {
  user?: User | null;
  toggleSidebar: () => void;
  onOpenRegistration: () => void;
  onOpenLogin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, toggleSidebar, onOpenRegistration, onOpenLogin }) => {
  const [showDeposit, setShowDeposit] = useState(false);

  const handleSignOut = () => {
    auth.signOut();
  };

  return (
    <>
      <header className="header">
        <div className="header-left">
          <button className="menu-btn" onClick={toggleSidebar}>
            ☰
          </button>
          <div className="logo" style={{ color: '#f59e0b', fontSize: '1.75rem', fontWeight: '900', fontStyle: 'italic' }}>coskrea</div>
        </div>
        
        <div className="header-right">
          {user ? (
            <>
              <Link to="/bonuses" className="btn btn-secondary" style={{ marginRight: '1rem', borderRadius: '20px', backgroundColor: '#1f2937', textDecoration: 'none', color: 'inherit' }}>Bonus</Link>
              <div className="balance-pill">
                <span className="balance-amount">₹ 0.00</span>
                <button className="deposit-btn" onClick={() => setShowDeposit(true)}>+</button>
              </div>
            <button className="profile-btn" title={user.email || 'Profile'}>
              {user.photoURL ? (
                <img src={user.photoURL} alt="Profile" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              )}
            </button>
            <button className="btn btn-outline" style={{ marginLeft: '1rem', color: '#fff', borderColor: '#4b5563', padding: '0.25rem 0.75rem', fontSize: '0.8rem' }} onClick={handleSignOut}>Sign Out</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline" style={{ marginRight: '0.5rem', color: '#fff', borderColor: '#4b5563' }} onClick={onOpenLogin}>Log In</button>
            <button className="btn btn-primary" style={{ backgroundColor: '#f59e0b', color: '#000', fontWeight: 'bold' }} onClick={onOpenRegistration}>Sign Up</button>
          </>
        )}
      </div>
    </header>
    {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} />}
    </>
  );
};
