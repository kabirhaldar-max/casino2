import React, { useState } from 'react';
import { MatchCard } from '../components/MatchCard';
import { FloatingBetslip } from '../components/FloatingBetslip';

export interface Bet {
  id: string;
  team: string;
  matchup: string;
  odds: number;
}

export const Sports: React.FC = () => {
  const [bets, setBets] = useState<Bet[]>([]);
  const [isBetslipOpen, setIsBetslipOpen] = useState(false);

  const handleAddBet = (bet: Bet) => {
    // Replace existing if single bet, or implement logic for multibet
    setBets([bet]);
    setIsBetslipOpen(true);
  };

  const clearBets = () => {
    setBets([]);
    setIsBetslipOpen(false);
  };

  return (
    <div className="app-content animate-fade-in" style={{ paddingBottom: '80px' }}>
      
      {/* Top Leagues */}
      <h3 className="section-title" style={{ marginTop: 0 }}>Top leagues</h3>
      <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '16px', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
        {[
          { icon: '🏏', name: 'ICC T20 World Cup, Women' },
          { icon: '⚽', name: 'FIFA World Cup' },
          { icon: '🏏', name: 'ICC Cricket World Cup League 2' }
        ].map((league, idx) => (
          <button key={idx} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#1f2937',
            border: '1px solid #374151',
            borderRadius: '24px',
            padding: '8px 16px',
            color: '#fff',
            whiteSpace: 'nowrap',
            cursor: 'pointer'
          }} className="hover-scale">
            <span>{league.icon}</span> {league.name}
          </button>
        ))}
      </div>

      {/* Jackpots & Tournaments */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
        <h3 className="section-title" style={{ margin: 0 }}>Jackpots & Tournaments</h3>
        <span style={{ color: '#3b82f6', fontSize: '0.875rem', cursor: 'pointer' }}>See All &gt;</span>
      </div>
      
      <div style={{
        marginTop: '16px',
        background: 'linear-gradient(135deg, #10b981, #059669)',
        borderRadius: '16px',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        boxShadow: '0 10px 25px rgba(16, 185, 129, 0.2)'
      }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', marginBottom: '8px' }}>
            <span style={{ color: '#60a5fa' }}>💎</span> World Cup 2 Weeks Battle
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '4px' }}>₹ 67837</div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '24px' }}>Prize Pool</div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: '8px', fontSize: '0.7rem', opacity: 0.8 }}>
                <span>Days</span><span>Hours</span><span>Min</span><span>Sec</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', fontWeight: 'bold', fontSize: '1.2rem' }}>
                <span>10</span>:<span>21</span>:<span>38</span>:<span>05</span>
              </div>
            </div>
            <button style={{
              backgroundColor: '#3b82f6',
              color: '#fff',
              border: 'none',
              borderRadius: '24px',
              padding: '8px 32px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginLeft: 'auto'
            }} className="hover-scale" onClick={() => alert("Joined Tournament!")}>Join</button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div style={{ position: 'absolute', right: '-20px', top: '0', bottom: '0', width: '150px', background: 'linear-gradient(45deg, transparent, rgba(239, 68, 68, 0.8), #ef4444)', transform: 'skew(-20deg)', zIndex: 1 }}></div>
        <div style={{ position: 'absolute', right: '40px', top: '20px', fontSize: '3rem', zIndex: 2 }}>🏆</div>
      </div>

      {/* Top Selections */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem', marginBottom: '1rem' }}>
        <h3 className="section-title" style={{ margin: 0 }}>Top selections</h3>
        <span style={{ color: '#3b82f6', fontSize: '0.875rem', cursor: 'pointer' }}>See All &gt;</span>
      </div>

      <div style={{ backgroundColor: '#1e3a8a', padding: '12px 16px', borderRadius: '12px 12px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontWeight: 'bold' }}>
          <span>🚀</span> Best Cricket
        </div>
      </div>

      <div style={{ padding: '16px 0' }}>
        <MatchCard 
          title="USA"
          subtitle="Canada - USA"
          timeInfo="Today 20:00"
          odds={[{ label: '1', value: 1.40 }]}
          onOddClick={() => handleAddBet({ id: '1', team: 'USA', matchup: 'Canada - USA', odds: 1.40 })}
        />
        <MatchCard 
          title="Sobisco Smashers Malda"
          subtitle="Lux Shyam Kolkata Tigers - Sobisco Smashers Malda"
          timeInfo="Today 19:00"
          odds={[{ label: '1', value: 1.57 }]}
          onOddClick={() => handleAddBet({ id: '2', team: 'Sobisco Smashers Malda', matchup: 'Lux Shyam Kolkata Tigers - Sobisco Smashers Malda', odds: 1.57 })}
        />
        <MatchCard 
          title="Malwa Stallions"
          subtitle="Malwa Stallions - Jabalpur Lions"
          timeInfo="Tomorrow 10:00"
          odds={[{ label: '1', value: 2.40 }]}
          onOddClick={() => handleAddBet({ id: '3', team: 'Malwa Stallions', matchup: 'Malwa Stallions - Jabalpur Lions', odds: 2.40 })}
        />
        <MatchCard 
          title="Rewa Jaguars"
          subtitle="Ujjain Falcons - Rewa Jaguars"
          timeInfo="Tomorrow 15:00"
          odds={[{ label: '1', value: 1.60 }]}
          onOddClick={() => handleAddBet({ id: '4', team: 'Rewa Jaguars', matchup: 'Ujjain Falcons - Rewa Jaguars', odds: 1.60 })}
        />
        <MatchCard 
          title="Royals of Rayalaseema"
          subtitle="Royals of Rayalaseema - Tungabhadra Warriors"
          timeInfo="Today 18:30"
          odds={[{ label: '1', value: 1.75 }]}
          onOddClick={() => handleAddBet({ id: '5', team: 'Royals of Rayalaseema', matchup: 'Royals of Rayalaseema - Tungabhadra Warriors', odds: 1.75 })}
        />
        <MatchCard 
          title="Antwerp Anchors"
          subtitle="Antwerp Anchors - Jb Bruges"
          timeInfo="Today 20:00"
          odds={[{ label: '1', value: 1.60 }]}
          onOddClick={() => handleAddBet({ id: '6', team: 'Antwerp Anchors', matchup: 'Antwerp Anchors - Jb Bruges', odds: 1.60 })}
        />
        <MatchCard 
          title="Arcs Andheri"
          subtitle="Arcs Andheri - Msc Maratha Royals"
          timeInfo="Tomorrow 19:00"
          odds={[{ label: '1', value: 1.52 }]}
          isMultiBet={true}
          multiBetData={{ boost: '+20%', before: '35.92', after: '43.10', items: 7 }}
          onOddClick={() => handleAddBet({ id: '7', team: 'Arcs Andheri', matchup: 'Arcs Andheri - Msc Maratha Royals', odds: 1.52 })}
        />
      </div>

      <FloatingBetslip 
        bets={bets} 
        isOpen={isBetslipOpen} 
        onOpen={() => setIsBetslipOpen(true)}
        onClose={() => setIsBetslipOpen(false)}
        onClear={clearBets}
      />
    </div>
  );
};
