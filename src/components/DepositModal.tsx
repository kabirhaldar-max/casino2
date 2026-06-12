import React, { useState } from 'react';
import './RegistrationModal.css'; // Reuse modal styles

export const DepositModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [amount, setAmount] = useState('1000');

  const handleDeposit = () => {
    alert(`Successfully deposited ₹${amount}! (Simulation)`);
    onClose();
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="modal-content glass-panel card" style={{ maxWidth: '400px' }}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Deposit Funds</h2>
          <p className="text-secondary">Add money to your COSKREA wallet</p>
        </div>

        <div className="modal-body">
          <div className="input-group">
            <label className="input-label">Amount (₹)</label>
            <input 
              type="number" 
              className="input-field" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {['500', '1000', '5000', '10000'].map(val => (
              <button 
                key={val}
                className="btn btn-outline" 
                style={{ flex: 1, padding: '0.5rem', borderColor: amount === val ? '#f59e0b' : '#4b5563', color: amount === val ? '#f59e0b' : '#fff' }}
                onClick={() => setAmount(val)}
              >
                ₹{val}
              </button>
            ))}
          </div>

          <button className="btn btn-primary w-100" onClick={handleDeposit}>
            Deposit Now
          </button>
        </div>
      </div>
    </div>
  );
};
