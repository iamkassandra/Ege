
import React, { useState } from 'react';
import { AppRoute } from '../types';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';

interface NavbarProps {
  currentRoute: AppRoute;
  navigate: (route: AppRoute) => void;
  onToggleBot: () => void;
  isBotOpen: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ currentRoute, navigate, onToggleBot, isBotOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'ARCHIVES', route: AppRoute.BLOG },
    { label: 'VAULT', route: AppRoute.SHOP },
    { label: 'IDENTITY', route: AppRoute.ACCOUNT },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] bg-white/95 neo-blur border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-24 items-center">
          {/* Brand */}
          <div className="flex-shrink-0 cursor-pointer group" onClick={() => navigate(AppRoute.HOME)}>
            <span className="text-2xl font-black tracking-[0.2em] text-black transition-colors">THE ARCHITECH</span>
          </div>
          
          {/* Navigation Items */}
          <div className="hidden md:flex space-x-12">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.route)}
                className={`text-[11px] font-bold tracking-widest transition-all hover:text-black ${
                  currentRoute === item.route ? 'text-black underline underline-offset-8 decoration-2' : 'text-neutral-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
             {/* THE SENTINEL - Clean Monochromatic Icon */}
             <button 
                onClick={onToggleBot}
                className={`relative group flex items-center justify-center w-14 h-14 rounded-full transition-all duration-700 ${isBotOpen ? 'bg-black scale-110 shadow-2xl' : 'bg-neutral-50 hover:bg-neutral-100'}`}
                title="Consult architech"
             >
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <svg className={`absolute inset-0 w-full h-full transition-transform duration-1000 ${isBotOpen ? 'rotate-180 scale-125' : 'group-hover:rotate-90'}`} viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" className={isBotOpen ? 'text-neutral-600' : 'text-neutral-300'} />
                    <rect x="7" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" className={isBotOpen ? 'text-white' : 'text-black'} />
                    <path d="M12 9V15M9 12H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={isBotOpen ? 'text-neutral-400' : 'text-black'} />
                    <circle cx="10" cy="11.5" r="0.8" fill="currentColor" className={isBotOpen ? 'text-white' : 'text-black'} />
                    <circle cx="14" cy="11.5" r="0.8" fill="currentColor" className={isBotOpen ? 'text-white' : 'text-black'} />
                  </svg>
                </div>
             </button>

             <button 
                onClick={() => navigate(AppRoute.SHOP)}
                className="hidden md:block bg-black text-white px-8 py-3 rounded-full text-[10px] font-black tracking-widest hover:bg-neutral-800 hover:scale-105 transition-all uppercase shadow-xl shadow-black/5"
             >
                Access Vault
             </button>

             <button 
                onClick={async () => {
                  try {
                    await signOut(auth);
                  } catch (err) {
                    console.error('Logout failed', err);
                  }
                }}
                className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-neutral-50 hover:bg-red-50 hover:text-red-500 transition-all group"
                title="Disconnect Node"
             >
                <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
             </button>

             <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-black p-2 bg-neutral-100 rounded-full">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden bg-white border-b border-neutral-100 p-8 space-y-6 animate-in slide-in-from-top-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => { navigate(item.route); setIsOpen(false); }}
              className={`block w-full text-left text-lg font-black tracking-tight ${currentRoute === item.route ? 'text-black' : 'text-neutral-500'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => { navigate(AppRoute.SHOP); setIsOpen(false); }}
            className="w-full bg-black text-white py-4 rounded-2xl font-bold tracking-widest uppercase text-xs"
          >
            Access Vault
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
