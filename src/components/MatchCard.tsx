import React from 'react';

export interface OddsOption {
  label: string;
  value: number;
}

export interface MatchCardProps {
  title: string;
  subtitle: string;
  timeInfo: string;
  odds: OddsOption[];
  onOddClick: () => void;
  isMultiBet?: boolean;
  multiBetData?: { boost: string; before: string; after: string; items: number };
}

export const MatchCard: React.FC<MatchCardProps> = ({ title, subtitle, timeInfo, odds, onOddClick, isMultiBet, multiBetData }) => {
  return (
    <div style={{
      backgroundColor: '#1f2937',
      borderRadius: '12px',
      padding: '16px',
      marginBottom: '16px',
      border: '1px solid #374151',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h4 style={{ margin: 0, color: '#f59e0b', fontSize: '1rem', fontWeight: 600 }}>{title}</h4>
          <div style={{ color: '#d1d5db', fontSize: '0.875rem', marginTop: '4px' }}>Winner (incl. super over)</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', fontSize: '0.8rem', color: '#9ca3af' }}>
            <span style={{ color: '#3b82f6' }}>🏏</span> {subtitle}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '4px' }}>{timeInfo}</div>
        </div>
        
        {/* Simple single odds layout */}
        {!isMultiBet && odds.length === 1 && (
          <button 
            onClick={onOddClick}
            className="hover-scale"
            style={{
              backgroundColor: '#374151',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              cursor: 'pointer',
              fontWeight: 'bold',
              minWidth: '60px',
              textAlign: 'center'
            }}
          >
            {odds[0].value.toFixed(2)}
          </button>
        )}
      </div>

      {/* Multi-bet layout */}
      {isMultiBet && multiBetData && (
        <div style={{ borderTop: '1px solid #374151', paddingTop: '12px', marginTop: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#9ca3af', marginBottom: '8px' }}>
            <div style={{ display: 'flex', gap: '24px' }}>
              <div style={{ textAlign: 'center' }}><div style={{ color: '#3b82f6' }}>+ 5%</div><div>3 outcomes</div></div>
              <div style={{ textAlign: 'center' }}><div style={{ color: '#3b82f6' }}>+ 8%</div><div>4 outcomes</div></div>
              <div style={{ textAlign: 'center' }}><div style={{ color: '#3b82f6' }}>+ 12%</div><div>5 outcomes</div></div>
              <div style={{ textAlign: 'center' }}><div style={{ color: '#3b82f6' }}>+ 15%</div><div>6 outcomes</div></div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ fontWeight: 'bold' }}>Total Odds <span style={{ color: '#3b82f6', fontSize: '0.8rem', fontWeight: 'normal' }}>{multiBetData.boost} boost</span></div>
            <div style={{ fontWeight: 'bold' }}>
              <span style={{ color: '#9ca3af', textDecoration: 'line-through', marginRight: '8px' }}>{multiBetData.before}</span>
              <span style={{ color: '#10b981' }}>→ {multiBetData.after}</span>
            </div>
          </div>
          <button 
            onClick={onOddClick}
            style={{
              width: '100%',
              backgroundColor: '#f59e0b',
              color: '#000',
              border: 'none',
              borderRadius: '8px',
              padding: '12px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
            className="hover-scale"
          >
            Add {multiBetData.items} items to Betslip
          </button>
        </div>
      )}
    </div>
  );
};
