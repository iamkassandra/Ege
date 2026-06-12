
import React, { useState, useEffect } from 'react';
import { AppRoute } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Shop from './pages/Shop';
import Hub from './pages/Hub';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import Account from './pages/Account';
import Login from './pages/Login';
import ArchitechBot from './components/ArchitechBot';
import EmailSignup from './components/EmailSignup';
import { AuthProvider, useAuth } from './components/AuthProvider';

const AppContent: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [isBotOpen, setIsBotOpen] = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as AppRoute;
      if (Object.values(AppRoute).includes(hash)) {
        setCurrentRoute(hash);
      } else if (!hash) {
        setCurrentRoute(AppRoute.HOME);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial load

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!loading) {
      if (!user && currentRoute !== AppRoute.LOGIN) {
        navigate(AppRoute.LOGIN);
      } else if (user && currentRoute === AppRoute.LOGIN) {
        navigate(AppRoute.HOME);
      }
    }
  }, [user, loading, currentRoute]);

  const navigate = (route: AppRoute) => {
    window.location.hash = route;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="flex flex-col items-center gap-6">
          <div className="w-12 h-12 border-2 border-neutral-100 border-t-black rounded-full animate-spin"></div>
          <p className="text-[10px] font-black tracking-[0.4em] text-neutral-400 uppercase">Synchronizing Node...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    if (!user && currentRoute !== AppRoute.LOGIN) return null;

    switch (currentRoute) {
      case AppRoute.HOME: return <Home navigate={navigate} />;
      case AppRoute.BLOG: return <Blog />;
      case AppRoute.SHOP: return <Shop navigate={navigate} />;
      case AppRoute.HUB: return <Hub />;
      case AppRoute.CHECKOUT: return <Checkout navigate={navigate} />;
      case AppRoute.SUCCESS: return <Success navigate={navigate} />;
      case AppRoute.ACCOUNT: return <Account navigate={navigate} />;
      case AppRoute.LOGIN: return <Login navigate={navigate} />;
      default: return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 overflow-x-hidden">
      {user && (
        <Navbar 
          currentRoute={currentRoute} 
          navigate={navigate} 
          onToggleBot={() => setIsBotOpen(!isBotOpen)} 
          isBotOpen={isBotOpen}
        />
      )}
      <main className={`flex-grow ${user ? 'pt-20' : ''}`}>
        {renderPage()}
      </main>
      
      {user && currentRoute === AppRoute.HOME && <EmailSignup />}

      <ArchitechBot isOpen={isBotOpen} onClose={() => setIsBotOpen(false)} />

      {user && (
        <footer className="bg-white border-t border-neutral-200 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl font-bold tracking-tight">THE ARCHITECH</h2>
              <p className="text-neutral-500 max-w-xs text-xs font-medium tracking-tight uppercase">Elevating AI insights through expert curation and high-performance digital protocols.</p>
            </div>
            <div className="flex gap-12">
              <div className="flex flex-col gap-3">
                <span className="font-semibold text-xs text-neutral-400 uppercase tracking-widest">Platform</span>
                <a href="#/" className="text-xs hover:text-black transition-colors uppercase font-bold">Archives</a>
                <a href="#/shop" className="text-xs hover:text-black transition-colors uppercase font-bold">Vault</a>
                <a href="#/hub" className="text-xs hover:text-black transition-colors uppercase font-bold">Orchestrator</a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-semibold text-xs text-neutral-400 uppercase tracking-widest">User</span>
                <a href="#/account" className="text-xs hover:text-black transition-colors uppercase font-bold">Identity Node</a>
                <a href="#/account" className="text-xs hover:text-black transition-colors uppercase font-bold">Asset History</a>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-neutral-100 text-center text-neutral-400 text-[10px] font-black tracking-widest uppercase">
            &copy; {new Date().getFullYear()} THE ARCHITECH. All Rights Reserved.
          </div>
        </footer>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
