// Removed unused React import
import { Layout } from './components/Layout';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Sports } from './pages/Sports';
import { Casino } from './pages/Casino';
import { CrashGame } from './pages/games/crash/CrashGame';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/casino" element={<Casino />} />
          <Route path="/games/crash/:theme?" element={<CrashGame />} />
          <Route path="/bonuses" element={<div style={{ padding: '2rem', textAlign: 'center' }}><h1>Bonuses & Promotions</h1><p>Coming Soon</p></div>} />
          <Route path="/vip" element={<div style={{ padding: '2rem', textAlign: 'center' }}><h1>VIP Club</h1><p>Coming Soon</p></div>} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
