import { useNavigate } from 'react-router-dom';
import './Casino.css';

export const Casino: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="app-content animate-fade-in" style={{ paddingBottom: '80px' }}>
      
      {/* Top Promos Horizontal Scroll */}
      <div className="promo-scroll-container">
        <div className="promo-item" style={{ background: 'linear-gradient(to bottom, #1f2937, #111827)' }}>
          <div className="promo-title">Safe platform</div>
          <div className="promo-icon" style={{ fontSize: '3rem' }}>🛡️</div>
        </div>
        
        <div className="promo-item" style={{ background: 'linear-gradient(to bottom, #2563eb, #1e3a8a)', position: 'relative' }} onClick={() => navigate('/games/crash/spin-and-win')}>
          <div className="promo-title">Spin & Win</div>
          <div className="promo-icon" style={{ fontSize: '2.5rem' }}>🚀</div>
          <div className="promo-badge">60 CRORE</div>
        </div>
        
        <div className="promo-item" style={{ background: 'linear-gradient(to bottom, #3b82f6, #1d4ed8)', position: 'relative' }} onClick={() => navigate('/games/crash/smartsoft-battle')}>
          <div className="promo-title" style={{ fontSize: '0.8rem' }}>Smartsoft Battle</div>
          <div className="promo-icon" style={{ fontSize: '2.5rem' }}>✈️</div>
          <div className="promo-badge" style={{ backgroundColor: '#f59e0b', color: '#000' }}>₹60,000</div>
        </div>
        
        <div className="promo-item" style={{ background: 'linear-gradient(to bottom, #059669, #047857)', position: 'relative' }}>
          <div className="promo-title" style={{ fontSize: '0.8rem' }}>Smartsoft</div>
          <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', textAlign: 'center' }}>WORLD CHAMPION</div>
          <div className="promo-badge" style={{ backgroundColor: '#10b981' }}>New Game</div>
        </div>
        
        <div className="promo-item" style={{ background: 'linear-gradient(to bottom, #7e22ce, #581c87)', position: 'relative' }}>
          <div className="promo-title">Fortune Gems 2</div>
          <div className="promo-icon" style={{ fontSize: '2.5rem' }}>💎</div>
          <div className="promo-badge" style={{ backgroundColor: '#fff', color: '#d946ef' }}>New Game</div>
        </div>
        
        <div className="promo-item" style={{ background: 'linear-gradient(to bottom, #b91c1c, #7f1d1d)', position: 'relative' }}>
          <div className="promo-title">CricX</div>
          <div className="promo-icon" style={{ fontSize: '2.5rem' }}>🏏</div>
          <div className="promo-badge" style={{ backgroundColor: '#ef4444' }}>Hot Game</div>
        </div>
      </div>

      {/* Jackpots & Tournaments */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', marginBottom: '1rem' }}>
        <h3 className="section-title" style={{ margin: 0 }}>Jackpots & Tournaments</h3>
        <span style={{ color: '#3b82f6', fontSize: '0.875rem', cursor: 'pointer' }}>See All &gt;</span>
      </div>
      
      <div className="tournaments-grid">
        {/* Tournament Card 1 */}
        <div className="tournament-card" style={{ background: 'linear-gradient(135deg, #1f2937, #111827)' }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', marginBottom: '4px' }}>
              <span style={{ color: '#60a5fa' }}>💎</span> Chicken & Live Weekly Battle
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '2px', color: '#10b981' }}>₹ 50777</div>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '20px' }}>Prize Pool</div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: '8px', fontSize: '0.65rem', color: '#9ca3af' }}>
                  <span>Days</span><span>Hours</span><span>Min</span><span>Sec</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', fontWeight: 'bold', fontSize: '1rem', color: '#fff' }}>
                  <span>03</span>:<span>21</span>:<span>11</span>:<span>23</span>
                </div>
              </div>
              <button className="join-btn" style={{ background: 'linear-gradient(90deg, #06b6d4, #3b82f6)' }}>Join</button>
            </div>
          </div>
          <div className="tournament-bg-graphic">🐔🚜</div>
        </div>

        {/* Tournament Card 2 */}
        <div className="tournament-card" style={{ background: 'linear-gradient(135deg, #1f2937, #111827)' }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', marginBottom: '4px' }}>
              <span style={{ color: '#60a5fa' }}>💎</span> Aviator Weekly Battle
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '2px', color: '#10b981' }}>₹ 50777</div>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '20px' }}>Prize Pool</div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: '8px', fontSize: '0.65rem', color: '#9ca3af' }}>
                  <span>Days</span><span>Hours</span><span>Min</span><span>Sec</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', fontWeight: 'bold', fontSize: '1rem', color: '#fff' }}>
                  <span>03</span>:<span>21</span>:<span>11</span>:<span>23</span>
                </div>
              </div>
              <button className="join-btn" style={{ background: 'linear-gradient(90deg, #06b6d4, #3b82f6)' }}>Join</button>
            </div>
          </div>
          <div className="tournament-bg-graphic" style={{ fontSize: '4rem', opacity: 0.3, color: '#ef4444' }}>Aviator</div>
        </div>
      </div>

      {/* Popular Games */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem', marginBottom: '1rem' }}>
        <h3 className="section-title" style={{ margin: 0 }}>Popular Games</h3>
      </div>

      <div className="games-grid">
        <GameCard 
          title="JetX" 
          provider="SmartSoft" 
          rtp="97%" 
          bg="linear-gradient(to bottom right, #1e3a8a, #000)" 
          icon="✈️" 
          onClick={() => navigate('/games/crash/jetx')}
        />
        <GameCard 
          title="Aviator" 
          provider="Spribe" 
          rtp="97%" 
          bg="linear-gradient(to bottom right, #7f1d1d, #450a0a)" 
          icon="🛩️" 
          tag="FREE"
          onClick={() => navigate('/games/crash/aviator')}
        />
        <GameCard 
          title="Chicken Road 2.0" 
          provider="InOut" 
          rtp="95.5%" 
          bg="linear-gradient(to bottom right, #047857, #064e3b)" 
          icon="🐔🛣️" 
        />
        <GameCard 
          title="Aviatrix" 
          provider="AviatrixDirect" 
          rtp="97%" 
          bg="linear-gradient(to bottom right, #7e22ce, #4c1d95)" 
          icon="👩‍✈️" 
        />
        <GameCard 
          title="Roulette Live" 
          provider="Evolution" 
          rtp="97.3%" 
          bg="linear-gradient(to bottom right, #b45309, #78350f)" 
          icon="🎰" 
        />
        <GameCard 
          title="Tower Rush" 
          provider="SmartSoft" 
          rtp="96%" 
          bg="linear-gradient(to bottom right, #0369a1, #0c4a6e)" 
          icon="🏢" 
        />
        <GameCard 
          title="Crazy Time" 
          provider="Evolution" 
          rtp="95.5%" 
          bg="linear-gradient(to bottom right, #b45309, #000)" 
          icon="🎡" 
        />
        <GameCard 
          title="Mines" 
          provider="Spribe" 
          rtp="97%" 
          bg="linear-gradient(to bottom right, #b91c1c, #000)" 
          icon="💣" 
        />
      </div>

    </div>
  );
};

const GameCard = ({ title, provider, rtp, bg, icon, tag, onClick }: { title: string, provider: string, rtp: string, bg: string, icon: string, tag?: string, onClick?: () => void }) => {
  return (
    <div className="game-card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className="game-thumb" style={{ background: bg }}>
        <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', gap: '4px' }}>
          <span style={{ backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '4px', padding: '2px 4px', fontSize: '0.7rem' }}>💎</span>
          {tag && <span style={{ backgroundColor: '#f59e0b', color: '#000', borderRadius: '4px', padding: '2px 4px', fontSize: '0.7rem', fontWeight: 'bold' }}>{tag}</span>}
        </div>
        <div style={{ fontSize: '4rem' }}>{icon}</div>
        <div className="game-thumb-title">{title}</div>
      </div>
      <div className="game-info">
        <div>
          <div className="game-title">{title}</div>
          <div className="game-provider">{provider} • RTP: {rtp}</div>
        </div>
        <button className="favorite-btn">☆</button>
      </div>
    </div>
  );
};
