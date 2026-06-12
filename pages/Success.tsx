
import React, { useEffect, useState } from 'react';
import { AppRoute, DigitalProduct } from '../types';

const Success: React.FC<{ navigate: (route: AppRoute) => void }> = ({ navigate }) => {
  const [product, setProduct] = useState<DigitalProduct | null>(null);

  useEffect(() => {
    const cartItem = localStorage.getItem('ARCHITECH_CHECKOUT_ITEM');
    if (cartItem) {
      setProduct(JSON.parse(cartItem));
      // Cleanup cart after successful load
      localStorage.removeItem('ARCHITECH_CHECKOUT_ITEM');
    }
  }, []);

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-6 py-24 page-transition bg-neutral-50/30">
      <div className="max-w-2xl w-full text-center space-y-16">
        <div className="space-y-8">
          <div className="relative mx-auto w-32 h-32 flex items-center justify-center bg-black rounded-[2.5rem] shadow-2xl rotate-12 transition-transform hover:rotate-0 duration-700">
            <svg className="w-12 h-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            <div className="absolute -inset-4 bg-black/5 rounded-[3rem] -z-10 animate-pulse"></div>
          </div>
          
          <div className="space-y-6">
            <span className="text-[10px] font-black tracking-[0.5em] text-blue-600 uppercase">Synchronized & Secured</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">Asset Secured<span className="serif italic text-neutral-300">.</span></h1>
            <p className="text-xl text-neutral-400 font-light max-w-sm mx-auto leading-relaxed italic serif">"Your intelligence node has been updated with high-performance protocols."</p>
          </div>
        </div>

        <div className="bg-white p-12 rounded-[4rem] border border-neutral-100 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] space-y-10">
          <div className="flex items-center gap-8 text-left group">
            <div className="w-20 h-24 bg-neutral-50 rounded-[1.5rem] flex items-center justify-center border border-neutral-100 group-hover:bg-black transition-colors duration-500 overflow-hidden">
              {product?.image ? (
                <img src={product.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100" alt="" />
              ) : (
                <svg className="w-8 h-8 text-neutral-300 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )}
            </div>
            <div className="flex-1 space-y-2">
              <h4 className="font-black text-xs tracking-[0.2em] uppercase mb-1">{product?.name || 'INTELLIGENCE_ASSET'}</h4>
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Digital License Secured // High-Res Protocol</p>
            </div>
          </div>

          <div className="space-y-4">
            <button className="w-full bg-black text-white py-6 rounded-[2rem] font-black text-[11px] tracking-[0.4em] uppercase hover:bg-neutral-800 transition-all flex items-center justify-center gap-6 group shadow-2xl">
               Download Intelligence
               <span className="transition-transform group-hover:translate-x-2">→</span>
            </button>
            
            <div className="flex items-center justify-center gap-4 py-6 bg-neutral-50 rounded-[2rem] border border-neutral-100">
               <div className="w-2 h-2 bg-green-500 rounded-full"></div>
               <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Identity Node Sync Confirmed</span>
            </div>
          </div>
        </div>

        <div className="pt-12">
          <button 
            onClick={() => navigate(AppRoute.ACCOUNT)}
            className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300 hover:text-black transition-all border-b border-transparent hover:border-black"
          >
            Go to Identity Node
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;
