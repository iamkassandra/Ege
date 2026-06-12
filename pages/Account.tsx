
import React from 'react';
import { getUser, clearSession } from '../services/storageService';
import { AppRoute } from '../types';
import { PRODUCTS } from './Shop';

const Account: React.FC<{ navigate: (r: AppRoute) => void }> = ({ navigate }) => {
  const user = getUser();

  const insights = [
    { date: 'Feb 16, 2025', text: 'Multi-agent orchestration nodes seeing 40% efficiency gains in low-latency envs.' },
    { date: 'Feb 12, 2025', text: 'Strategic pivot detected: Sovereignty over subscription is the 2026 meta.' },
    { date: 'Feb 08, 2025', text: 'New prompt matrix refinement: Semantic clarity > Length.' },
  ];

  if (!user || !user.email) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-12 px-6 text-center page-transition">
        <div className="w-24 h-24 bg-neutral-50 rounded-full flex items-center justify-center border border-neutral-100 mb-4 animate-pulse">
           <svg className="w-10 h-10 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 20c4.478 0 8.268-2.943 9.542-7H21c-4.478 0-8.268-2.943-9.542-7H12A10.003 10.003 0 002.753 5.429L2.7 5.47a9.992 9.992 0 001.666 12.091" /></svg>
        </div>
        <div className="space-y-6">
          <h2 className="text-5xl font-black tracking-tighter uppercase">Identity Locked<span className="serif italic text-neutral-300">.</span></h2>
          <p className="text-neutral-500 max-w-sm font-light leading-relaxed italic serif">"Secure your node by acquiring an asset or subscribing to the loop."</p>
        </div>
        <button onClick={() => navigate(AppRoute.SHOP)} className="px-16 py-6 bg-black text-white rounded-full font-black text-[11px] tracking-[0.3em] uppercase shadow-2xl hover:scale-105 transition-all">Synchronize Vault</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 page-transition">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 mb-24">
        <div className="space-y-6">
          <span className="text-[10px] font-black tracking-[0.5em] text-blue-600 uppercase">Identity Node Verified</span>
          <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter uppercase leading-none">{user.email.split('@')[0]}<span className="serif italic font-light text-neutral-200">.</span></h1>
          <div className="flex items-center gap-4">
             <div className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div>
             <p className="text-sm font-black text-black tracking-[0.2em] uppercase font-mono">{user.email}</p>
          </div>
        </div>
        <button onClick={() => { clearSession(); navigate(AppRoute.HOME); }} className="px-8 py-3 rounded-full border border-neutral-200 text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-red-500 hover:border-red-500 transition-all">Purge Session</button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-20">
        <div className="xl:col-span-7 space-y-16">
          <div className="space-y-10">
            <h2 className="text-3xl font-black tracking-tighter uppercase">Proprietary Assets</h2>
            <div className="h-[1px] w-full bg-neutral-100"></div>
          </div>

          {user.purchasedAssetIds.length === 0 ? (
            <div className="p-24 border-2 border-dashed border-neutral-100 rounded-[4rem] text-center space-y-8 bg-neutral-50/20">
              <p className="text-neutral-400 font-medium text-lg leading-relaxed italic serif">"Your library node is currently dormant. Access the Vault to begin orchestration."</p>
              <button onClick={() => navigate(AppRoute.SHOP)} className="text-[10px] font-black uppercase tracking-[0.4em] underline underline-offset-8 decoration-neutral-200 hover:decoration-black transition-all">Initialize Acquisition</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {user.purchasedAssetIds.map(id => {
                const product = PRODUCTS.find(p => p.id === id);
                return (
                  <div key={id} className="group flex flex-col gap-10 p-10 bg-white border border-neutral-100 rounded-[3.5rem] hover:border-black transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)] hover:shadow-2xl">
                    <div className="relative h-48 rounded-[2rem] overflow-hidden bg-neutral-100">
                      <img src={product?.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
                      <div className="absolute inset-0 bg-black/10"></div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-black text-2xl tracking-tighter uppercase">{product?.name || `ASSET_${id}`}</h4>
                      <p className="text-[10px] text-neutral-400 font-bold tracking-[0.2em] uppercase">V1.04 // {id}</p>
                    </div>
                    <button className="w-full py-5 bg-neutral-50 text-black border border-neutral-100 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase hover:bg-black hover:text-white transition-all">Access Asset</button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="xl:col-span-5 space-y-16">
          {/* Insights Log */}
          <div className="bg-black text-white p-12 rounded-[4rem] shadow-2xl space-y-12">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-black tracking-tight uppercase">Neural Insight Feed</h3>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            </div>
            
            <div className="space-y-10">
               {insights.map((insight, idx) => (
                 <div key={idx} className="space-y-3 pb-8 border-b border-white/10 last:border-0 last:pb-0">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">{insight.date}</p>
                   <p className="text-sm font-medium leading-relaxed text-neutral-300 italic serif">"{insight.text}"</p>
                 </div>
               ))}
            </div>

            <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10">
               <p className="text-[10px] text-neutral-500 font-black uppercase tracking-[0.4em] mb-4">Node Connectivity</p>
               <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-widest text-neutral-300">
                  <span>Latency</span>
                  <span className="text-white">12ms</span>
               </div>
            </div>
          </div>

          <div className="bg-white p-12 rounded-[4rem] border border-neutral-100 space-y-10">
             <h3 className="text-2xl font-black tracking-tight uppercase">System Status</h3>
             <div className="space-y-8">
               <div className="flex justify-between items-center group">
                 <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest group-hover:text-black transition-colors">Subscription</span>
                 <span className={`text-[10px] font-black uppercase ${user.subscribed ? 'text-green-500' : 'text-neutral-300'}`}>
                    {user.subscribed ? 'ACTIVE' : 'DORMANT'}
                 </span>
               </div>
               <div className="flex justify-between items-center group">
                 <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest group-hover:text-black transition-colors">Vault Tier</span>
                 <span className="text-[10px] font-black uppercase text-black">architech 0.1</span>
               </div>
             </div>
             {!user.subscribed && (
               <button onClick={() => navigate(AppRoute.HOME)} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-[10px] tracking-[0.3em] uppercase shadow-lg shadow-blue-500/20">Resume Subscription</button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
