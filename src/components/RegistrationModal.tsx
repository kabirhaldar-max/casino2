import React, { useState } from 'react';
import { auth, googleProvider } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import './RegistrationModal.css';

export const RegistrationModal: React.FC<{ onClose: () => void; initialMode?: 'login' | 'signup' }> = ({ onClose, initialMode = 'signup' }) => {
  const [step, setStep] = useState(1);
  const [isLoginMode, setIsLoginMode] = useState(initialMode === 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      onClose();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleEmailAuth = async () => {
    setError('');
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    
    if (isLoginMode) {
      try {
        await signInWithEmailAndPassword(auth, email, password);
        onClose();
      } catch (err: any) {
        setError(err.message);
      }
    } else {
      // In sign up mode, proceed to step 2
      setStep(2);
    }
  };

  const handleFinalSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      onClose();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="modal-content glass-panel card">
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-secondary">
            {isLoginMode ? 'Sign in to COSKREA' : 'Join COSKREA to start playing'}
          </p>
        </div>

        <div className="modal-body">
          {error && <div style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}

          {step === 1 ? (
            <div className="form-step">
              <button 
                className="btn w-100" 
                style={{ backgroundColor: '#fff', color: '#000', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: '1px solid #d1d5db' }}
                onClick={handleGoogleSignIn}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', margin: '1rem 0' }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#374151' }}></div>
                <span style={{ margin: '0 1rem', color: '#9ca3af', fontSize: '0.8rem' }}>OR</span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#374151' }}></div>
              </div>

              <div className="input-group">
                <label className="input-label">Email</label>
                <input 
                  type="email" 
                  className="input-field" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Password</label>
                <input 
                  type="password" 
                  className="input-field" 
                  placeholder={isLoginMode ? "Enter your password" : "Create a password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {!isLoginMode && (
                <div className="input-group">
                  <label className="input-label">Currency</label>
                  <select className="input-field">
                    <option>INR (₹)</option>
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                  </select>
                </div>
              )}
              <button className="btn btn-primary w-100" onClick={handleEmailAuth}>
                {isLoginMode ? 'Log In' : 'Continue'}
              </button>
              
              <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
                {isLoginMode ? (
                  <>
                    Don't have an account?{' '}
                    <span style={{ color: '#f59e0b', cursor: 'pointer' }} onClick={() => { setIsLoginMode(false); setError(''); }}>Sign Up</span>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <span style={{ color: '#f59e0b', cursor: 'pointer' }} onClick={() => { setIsLoginMode(true); setError(''); }}>Log In</span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="form-step animate-fade-in">
              <div className="input-group">
                <label className="input-label">Promo Code (Optional)</label>
                <input type="text" className="input-field" placeholder="Got a code?" />
              </div>
              <div className="terms-checkbox">
                <input type="checkbox" id="terms" />
                <label htmlFor="terms" className="text-secondary" style={{ fontSize: '0.8rem' }}>
                  I confirm that I am over 18 years old and agree to the Terms & Conditions.
                </label>
              </div>
              <button className="btn btn-primary w-100" onClick={handleFinalSignUp}>
                Register Now
              </button>
              <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
                <span style={{ color: '#9ca3af', cursor: 'pointer' }} onClick={() => setStep(1)}>← Back</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
