
import React from 'react';
import { AppRoute, DigitalProduct } from '../types';

export const PRODUCTS: DigitalProduct[] = [
  { 
    id: '1', 
    name: 'THE OMNI PROTOCOL', 
    price: 149, 
    description: 'A holistic framework for multi-agent orchestration and low-latency infrastructure.', 
    category: 'SYSTEMS', 
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800', 
    fileUrl: 'architech_omni_protocol_v1.pdf' 
  },
  { 
    id: '2', 
    name: 'STRATEGIC ALIGNMENT', 
    price: 89, 
    description: 'Advanced prompt libraries and reasoning chains for proprietary intelligence.', 
    category: 'ASSETS', 
    image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800', 
    fileUrl: 'strategic_alignment_v2.pdf' 
  },
  { 
    id: '3', 
    name: 'THE AGENTIC STACK', 
    price: 199, 
    description: 'Masterclass: Deployment blueprints for autonomous growth loops and automated sales funnels.', 
    category: 'COURSES', 
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800', 
    fileUrl: 'agentic_stack_access_code.pdf' 
  },
  { 
    id: '4', 
    name: 'VISION ARCHITECHURE', 
    price: 59, 
    description: 'Synthesized visual asset library for high-end AI brand positioning.', 
    category: 'DESIGN', 
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800', 
    fileUrl: 'vision_architechure_pack.zip' 
  },
  { 
    id: '5', 
    name: 'ARCHITECH INNER CIRCLE', 
    price: 499, 
    description: 'Annual subscription to exclusive protocol updates and agentic templates.', 
    category: 'ACCESS', 
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800', 
    fileUrl: 'inner_circle_onboarding.pdf' 
  },
  { 
    id: '6', 
    name: 'PROMPT MATRIX 3.0', 
    price: 39, 
    description: 'The definitive prompt engineering library for high-reasoning models.', 
    category: 'ASSETS', 
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800', 
    fileUrl: 'prompt_matrix_3_0.pdf' 
  },
];

const Shop: React.FC<{ navigate: (route: AppRoute) => void }> = ({ navigate }) => {
  const handleAcquire = (product: DigitalProduct) => {
    localStorage.setItem('ARCHITECH_CHECKOUT_ITEM', JSON.stringify(product));
    navigate(AppRoute.CHECKOUT);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 page-transition">
      <div className="mb-24 space-y-6">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">The Vault<span className="serif italic font-light text-neutral-300">.</span></h1>
        <p className="text-xl text-neutral-400 max-w-2xl font-light leading-relaxed">Precision-engineered digital assets, masterclasses, and exclusive access protocols designed for asymmetric market advantage.</p>
      </div>

      <div className="pinterest-grid">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="masonry-item group cursor-pointer" onClick={() => handleAcquire(product)}>
             <div className="relative overflow-hidden rounded-[3rem] bg-neutral-100 aspect-[3/4] mb-8 shadow-sm transition-all duration-700 group-hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] group-hover:-translate-y-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" />
                <div className="absolute top-8 left-8">
                   <span className="bg-black text-white text-[9px] font-black px-5 py-2.5 rounded-full uppercase tracking-[0.2em] shadow-lg">{product.category}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                   <button className="w-full bg-white text-black py-5 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase hover:bg-neutral-100 transition-colors">Acquire Asset</button>
                </div>
             </div>
             <div className="px-6 space-y-3">
                <div className="flex justify-between items-baseline">
                   <h3 className="text-2xl font-black tracking-tighter uppercase">{product.name}</h3>
                   <span className="text-xl font-light text-neutral-400 font-mono">${product.price}</span>
                </div>
                <p className="text-sm text-neutral-500 leading-relaxed font-light italic serif">"{product.description}"</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
