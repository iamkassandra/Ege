
import React, { useState } from 'react';
import * as gemini from '../services/geminiService';

const BLOG_POSTS = [
  { id: '1', title: 'The Non-Linear Economy: Why AI Agents will dominate SaaS by 2026', category: 'Economy', date: 'Feb 15, 2025', excerpt: 'We are moving away from simple API integrations to autonomous agents that manage entire departments.', content: 'Full analysis of agentic workflows...', image: 'https://picsum.photos/1200/800?random=40', readingTime: '8 min', level: 'Strategic' },
  { id: '2', title: 'Orchestrating Intelligence: A Masterclass in RAG Architechure', category: 'Tech', date: 'Feb 12, 2025', excerpt: 'Deep dive into vector databases and semantic search for high-performance applications.', content: 'Technical breakdown...', image: 'https://picsum.photos/1200/800?random=41', readingTime: '12 min', level: 'Technical' },
  { id: '3', title: 'The Sovereign AI Stack: Building for Independence', category: 'Strategy', date: 'Feb 10, 2025', excerpt: 'How to build proprietary intelligence without vendor lock-in.', content: 'Strategic framework...', image: 'https://picsum.photos/1200/800?random=42', readingTime: '6 min', level: 'Visionary' },
];

const Blog: React.FC = () => {
  const [activePost, setActivePost] = useState<typeof BLOG_POSTS[0] | null>(null);
  const [audioLoading, setAudioLoading] = useState(false);

  const handlePlayExcerpt = async (text: string) => {
    setAudioLoading(true);
    try {
      const base64Audio = await gemini.generateSpeech(text);
      if (base64Audio) {
        const audioBytes = gemini.decode(base64Audio);
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const buffer = await gemini.decodeAudioData(audioBytes, ctx, 24000, 1);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAudioLoading(false);
    }
  };

  if (activePost) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 animate-in slide-in-from-bottom-8">
        <button onClick={() => setActivePost(null)} className="mb-12 text-neutral-400 hover:text-black font-bold flex items-center gap-2">
          ← Back to Journal
        </button>
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="bg-blue-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">{activePost.category}</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">{activePost.title}</h1>
            <div className="flex items-center gap-6 text-neutral-400 font-bold uppercase text-[10px] tracking-widest">
              <span>{activePost.date}</span>
              <span>&bull;</span>
              <span>{activePost.readingTime}</span>
              <span>&bull;</span>
              <span className="text-blue-600">{activePost.level}</span>
            </div>
          </div>
          <img src={activePost.image} alt={activePost.title} className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl" />
          <div className="prose prose-xl max-w-none text-neutral-800 leading-relaxed font-light serif italic">
             {activePost.excerpt}
             <div className="mt-12 not-italic font-sans text-neutral-600 space-y-8">
                <p>The convergence of generative models and low-latency inference is creating a new paradigm for digital commerce. What we are seeing is not just a replacement for old tools, but the birth of completely autonomous business units.</p>
                <p>Strategic positioning requires more than just an API key; it requires a proprietary dataset and a uniquely fine-tuned user experience that lives at the edge of what is possible.</p>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex justify-between items-end mb-24">
        <div>
          <h1 className="text-6xl font-black tracking-tight mb-4 uppercase">The Journal</h1>
          <p className="text-xl text-neutral-400 max-w-lg font-light">Daily dispatches from the bleeding edge of the intelligence revolution.</p>
        </div>
      </div>

      <div className="space-y-24">
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className="grid grid-cols-1 md:grid-cols-12 gap-12 group">
            <div className="md:col-span-7 relative overflow-hidden rounded-[3rem] aspect-video md:aspect-[16/10]">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button 
                  onClick={() => setActivePost(post)}
                  className="bg-white text-black px-12 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-110 transition-transform"
                 >
                    Read Post
                 </button>
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col justify-center space-y-8">
               <div className="space-y-4">
                  <div className="flex items-center gap-4">
                     <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">{post.category}</span>
                     <div className="w-1 h-1 bg-neutral-200 rounded-full"></div>
                     <span className="text-[10px] font-black uppercase text-neutral-400 tracking-widest">{post.level}</span>
                  </div>
                  <h3 className="text-4xl font-black tracking-tight leading-tight group-hover:text-blue-600 transition-colors">{post.title}</h3>
                  <p className="text-neutral-500 text-lg font-light leading-relaxed serif italic">"{post.excerpt}"</p>
               </div>
               <div className="flex items-center gap-6">
                 <button 
                  disabled={audioLoading}
                  onClick={() => handlePlayExcerpt(post.excerpt)}
                  className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 transition-all"
                 >
                   {audioLoading ? (
                     <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                   ) : (
                     <svg className="w-5 h-5 text-neutral-400" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                   )}
                 </button>
                 <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Listen to summary</span>
               </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
