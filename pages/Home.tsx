
import React from 'react';
import { AppRoute } from '../types';
import SmartRecommendations from '../components/SmartRecommendations';
import LiveIntelligenceFeed from '../components/LiveIntelligenceFeed';

const Home: React.FC<{ navigate: (route: AppRoute) => void }> = ({ navigate }) => {
  const curation = [
    { title: "THE SINGULARITY PROTOCOL", cat: "SYSTEMS", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop" },
    { title: "NON-LINEAR COMMERCE", cat: "BUSINESS", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000&auto=format&fit=crop" },
    { title: "ORCHESTRATING AGENTS", cat: "DEV OPS", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" },
    { title: "PROPRIETARY INTELLIGENCE", cat: "STRATEGY", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop" },
    { title: "THE POST-SaaS ERA", cat: "VISION", img: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?q=80&w=1000&auto=format&fit=crop" },
    { title: "AUTONOMOUS GROWTH", cat: "GROWTH", img: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1000&auto=format&fit=crop" },
  ];

  const pillars = [
    { title: "High Reasoning", desc: "Protocols built for models that think, not just predict.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
    { title: "Agentic Loops", desc: "Autonomous systems that manage growth without human latency.", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
    { title: "Sovereign Stacks", desc: "Own your intelligence. No vendor lock-in, absolute control.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" }
  ];

  return (
    <div className="page-transition pb-24">
      {/* Editorial Hero */}
      <section className="px-6 pt-24 pb-40 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-400 rounded-full blur-[120px] animate-pulse [animation-delay:2s]"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="mb-12">
            <LiveIntelligenceFeed />
          </div>
          
          <span className="text-[10px] font-black tracking-[0.6em] text-neutral-400 mb-8 uppercase">ESTABLISHED 2025 // THE ARCHITECH</span>
          
          <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter leading-[0.82] mb-12 uppercase">
            DESIGNING <br />
            <span className="serif italic font-light text-neutral-300 lowercase">absolute</span> <br />
            ADVANTAGE.
          </h1>
          
          <p className="text-xl md:text-2xl text-neutral-500 max-w-3xl leading-relaxed mb-16 font-light">
            We architect intelligence protocols for those building at the absolute frontier of modern business and engineering. 
          </p>
          
          <div className="flex flex-col md:flex-row gap-6">
            <button 
              onClick={() => navigate(AppRoute.SHOP)} 
              className="group relative px-16 py-6 bg-black text-white rounded-full font-black text-xs tracking-[0.3em] uppercase overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.3)]"
            >
              <span className="relative z-10">Enter The Vault</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
            <button 
              onClick={() => navigate(AppRoute.BLOG)} 
              className="px-16 py-6 border border-neutral-200 rounded-full font-black text-xs tracking-[0.3em] uppercase hover:bg-neutral-50 transition-all active:scale-95"
            >
              Consult Journal
            </button>
          </div>
        </div>
      </section>

      {/* Pillars Bento */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <div key={i} className="p-12 bg-white border border-neutral-100 rounded-[3rem] hover:shadow-2xl transition-all duration-700 group">
              <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-black group-hover:text-white transition-colors duration-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={pillar.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-black tracking-tight mb-4 uppercase">{pillar.title}</h3>
              <p className="text-neutral-500 text-sm font-light leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Recommendation Engine */}
      <SmartRecommendations navigate={navigate} />

      {/* Curation Masonry */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-8 mb-24">
            <div className="space-y-4">
              <span className="text-[10px] font-black tracking-[0.4em] text-blue-600 uppercase">Archive 01</span>
              <h2 className="text-5xl font-black tracking-tighter uppercase">Intelligence Curation</h2>
            </div>
            <button onClick={() => navigate(AppRoute.BLOG)} className="group flex items-center gap-4 text-xs font-black tracking-widest text-neutral-400 hover:text-black transition-all">
              <span>VIEW ALL ARCHIVES</span>
              <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          <div className="pinterest-grid">
            {curation.map((item, i) => (
              <div key={i} className="masonry-item group cursor-pointer" onClick={() => navigate(AppRoute.BLOG)}>
                <div className="relative overflow-hidden bg-neutral-100 mb-8 aspect-[4/5] rounded-[2.5rem] shadow-sm transition-all duration-700 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] group-hover:-translate-y-4">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-8 left-8">
                    <span className="bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full text-[9px] font-black tracking-widest uppercase shadow-xl">{item.cat}</span>
                  </div>
                  <div className="absolute bottom-10 left-10 right-10 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-white text-xs font-black tracking-widest uppercase mb-2">Examine Insight</p>
                    <div className="h-0.5 w-12 bg-white"></div>
                  </div>
                </div>
                <div className="px-6">
                   <h3 className="text-2xl font-black tracking-tighter mb-3 group-hover:text-blue-600 transition-colors uppercase">{item.title}</h3>
                   <div className="flex items-center gap-4">
                     <p className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em]">Protocol 00{i+1}</p>
                     <div className="w-1 h-1 bg-neutral-200 rounded-full"></div>
                     <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.2em]">2025</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-neutral-900 py-64 px-6 text-center relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500 rounded-full blur-[150px]"></div>
         </div>
         <div className="max-w-5xl mx-auto relative z-10">
           <p className="serif text-5xl md:text-8xl font-light italic leading-[1.1] text-white mb-16">
             "To architech is to foresee. In the age of intelligence, foresight is the only currency."
           </p>
           <div className="flex flex-col items-center gap-6">
             <div className="w-12 h-[1px] bg-neutral-700"></div>
             <span className="text-[10px] font-black tracking-[0.8em] text-neutral-500 uppercase">OFFICE OF THE ARCHITECH</span>
           </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
