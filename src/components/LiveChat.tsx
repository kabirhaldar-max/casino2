import React, { useState } from 'react';

export const LiveChat: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<{sender: 'user'|'agent', text: string}[]>([
    { sender: 'agent', text: 'Hello! Welcome to COSKREA support. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    setInput('');
    
    // Simulate agent response
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'agent', text: 'An agent will be with you shortly. This is a simulated response.' }]);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '320px',
      height: '450px',
      backgroundColor: '#1f2937',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 9999,
      border: '1px solid #374151',
      overflow: 'hidden'
    }} className="animate-fade-in">
      
      {/* Header */}
      <div style={{ padding: '12px 16px', backgroundColor: '#374151', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%' }}></div>
          <span style={{ fontWeight: 'bold' }}>Live Support</span>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            backgroundColor: msg.sender === 'user' ? '#f59e0b' : '#374151',
            color: msg.sender === 'user' ? '#000' : '#fff',
            padding: '8px 12px',
            borderRadius: '12px',
            maxWidth: '80%',
            fontSize: '0.875rem'
          }}>
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: '12px', borderTop: '1px solid #374151', display: 'flex', gap: '8px' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          style={{ flex: 1, padding: '8px 12px', borderRadius: '20px', border: '1px solid #4b5563', backgroundColor: '#111827', color: '#fff', outline: 'none' }}
        />
        <button 
          onClick={handleSend}
          style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#f59e0b', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#000' }}
        >
          ➤
        </button>
      </div>
    </div>
  );
};
