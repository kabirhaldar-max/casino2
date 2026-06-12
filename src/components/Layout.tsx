import React, { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { RightSidebar } from './RightSidebar';
import { RegistrationModal } from './RegistrationModal';
import { LiveChat } from './LiveChat';
import './Layout.css';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [modalMode, setModalMode] = useState<'login' | 'signup' | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="layout-container">
      <Header 
        user={user}
        toggleSidebar={toggleSidebar} 
        onOpenRegistration={() => setModalMode('signup')} 
        onOpenLogin={() => setModalMode('login')}
      />
      <div className="main-content-wrapper">
        <Sidebar isOpen={isSidebarOpen} onOpenChat={() => setIsChatOpen(true)} />
        <main className={`main-center ${isSidebarOpen ? 'sidebar-open' : ''}`}>
          <div className="container">
            {children}
          </div>
        </main>
        <RightSidebar />
      </div>
      
      {modalMode && (
        <RegistrationModal 
          initialMode={modalMode} 
          onClose={() => setModalMode(null)} 
        />
      )}
      
      <LiveChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};
