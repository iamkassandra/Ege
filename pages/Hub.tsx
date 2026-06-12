
import React, { useState, useRef, useEffect } from 'react';
import { UserDraft, OrchestrationLog } from '../types';
import * as gemini from '../services/geminiService';
import * as storage from '../services/storageService';
import { Chat } from '@google/genai';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';

const Hub: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'agent', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [logs, setLogs] = useState<OrchestrationLog[]>([]);
  const [activeTab, setActiveTab] = useState<'oracle' | 'staging' | 'logs'>('oracle');
  const [session, setSession] = useState<Chat | null>(null);
  const [stagedContent, setStagedContent] = useState<any>(null);
  const [stagingTarget, setStagingTarget] = useState<'blog' | 'vault'>('blog');
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!session) {
      setSession(gemini.createOracleSession());
    }
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    addLog(`Ingesting Asset: ${file.name}`, 'Oracle Ingest');
    setIsThinking(true);

    // Simulate reading file content
    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      setMessages(prev => [...prev, { role: 'user', text: `[UPLOADED ASSET: ${file.name}]\n${text.substring(0, 500)}...` }]);
      
      try {
        const response = await session?.sendMessage({ message: `I have uploaded a file named ${file.name}. Please analyze it and tell me if we should deploy this to the BLOG or the VAULT.` });
        setMessages(prev => [...prev, { role: 'agent', text: response?.text || "Asset indexed. Awaiting deployment directive." }]);
      } catch (err) {
        setMessages(prev => [...prev, { role: 'agent', text: "Ingestion error. Re-try link." }]);
      } finally {
        setIsThinking(false);
      }
    };
    reader.readAsText(file);
  };

  const prepareDeployment = async (target: 'blog' | 'vault') => {
    setIsThinking(true);
    setStagingTarget(target);
    addLog(`Refining for ${target.toUpperCase()}`, 'Oracle Refine');
    
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user')?.text || "";
    
    try {
      const refined = await gemini.refineContent(lastUserMessage, target);
      const parsed = JSON.parse(refined);
      setStagedContent(parsed);
      setActiveTab('staging');
      addLog('Refinement Complete', 'Staging');
    } catch (e) {
      addLog('Refinement Failed', 'Error');
    } finally {
      setIsThinking(false);
    }
  };

  const deployContent = () => {
    if (!stagedContent) return;
    
    addLog(`Deploying to ${stagingTarget.toUpperCase()}`, 'System Deploy');
    
    if (stagingTarget === 'blog') {
      const newPost = {
        id: Math.random().toString(36).substr(2, 9),
        title: stagedContent.title,
        excerpt: stagedContent.excerpt,
        content: stagedContent.content,
        author: 'architech',
        date: new Date().toLocaleDateString(),
        image: 'https://picsum.photos/seed/tech/1200/600',
        category: 'Intelligence',
        status: 'published' as const
      };
      storage.saveBlogPost(newPost);
      console.log('Deployed Blog Post:', newPost);
    } else {
      const newAsset = {
        id: Math.random().toString(36).substr(2, 9),
        name: stagedContent.name,
        description: stagedContent.description,
        price: parseFloat(stagedContent.price) || 99,
        image: 'https://picsum.photos/seed/asset/600/600',
        fileUrl: '#',
        category: 'Digital'
      };
      storage.saveVaultAsset(newAsset);
      console.log('Deployed Vault Asset:', newAsset);
    }

    setTimeout(() => {
      addLog('Deployment Successful', 'Global Node');
      setStagedContent(null);
      setActiveTab('oracle');
    }, 2000);
  };

  const addLog = (action: string, platform: string = 'System') => {
    const newLog: OrchestrationLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      action,
      status: 'processing',
      platform
    };
    setLogs(prev => [newLog, ...prev]);
    setTimeout(() => {
      setLogs(prev => prev.map(l => l.id === newLog.id ? {...l, status: 'success'} : l));
    }, 1500);
  };

  const handleSend = async (customPrompt?: string) => {
    const userMsg = customPrompt || input;
    if (!userMsg.trim() || !session) return;
    
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    if (!customPrompt) setInput('');
    setIsThinking(true);
    addLog('Processing Owner Instruction', 'Oracle');

    try {
      const response = await session.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'agent', text: response.text || "Neural link stable." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'agent', text: "Signal lost. Reconnecting to the architech network..." }]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 page-transition">
      <div className="lg:col-span-3 space-y-4">
        <h1 className="text-xs font-black tracking-[0.4em] uppercase text-neutral-400 mb-8">Management Chamber</h1>
        <div className="space-y-2">
          {[
            { id: 'oracle', label: 'THE ORACLE', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
            { id: 'staging', label: 'STAGING AREA', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
            { id: 'logs', label: 'SYSTEM PULSE', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-4 px-6 py-5 rounded-[2rem] transition-all ${
                activeTab === tab.id ? 'bg-black text-white shadow-2xl scale-105' : 'hover:bg-neutral-100 text-neutral-500'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} /></svg>
              <span className="text-[10px] font-black tracking-widest">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-12 p-8 bg-black rounded-[3rem] text-white">
           <p className="text-[9px] font-black tracking-widest uppercase text-neutral-400 mb-2">Subscriber Node Count</p>
           <p className="text-3xl font-black">1,402</p>
           <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-black text-neutral-500 uppercase tracking-widest">System Health</span>
                <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Optimal</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-emerald-500 animate-pulse"></div>
              </div>
           </div>
        </div>

        <div className="mt-8 space-y-4">
          <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-neutral-400 px-4">Quick Actions</h2>
          {[
            { label: 'Weekly Dispatch', prompt: 'Analyze recent blog posts and generate a "Weekly Dispatch" newsletter draft for the Inner Circle.' },
            { label: 'Vault Audit', prompt: 'Review all current Vault assets and suggest 3 new high-value digital products we should develop.' },
            { label: 'Voice Refinement', prompt: 'Analyze our recent communications and suggest 3 ways to further elevate the "Architech" persona.' }
          ].map((action, i) => (
            <button 
              key={i}
              onClick={() => handleSend(action.prompt)}
              className="w-full text-left px-8 py-4 rounded-2xl bg-white border border-neutral-100 hover:border-black transition-all group"
            >
              <p className="text-[9px] font-black tracking-widest uppercase group-hover:text-black transition-colors">{action.label}</p>
            </button>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-8 flex items-center justify-center gap-3 px-6 py-5 rounded-[2rem] bg-red-50 text-red-500 border border-red-100 hover:bg-red-100 transition-all font-black text-[10px] tracking-widest uppercase"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Disconnect Node
        </button>
      </div>

      <div className="lg:col-span-9">
        {activeTab === 'oracle' && (
          <div className="bg-white border border-neutral-100 rounded-[3.5rem] shadow-xl h-[800px] flex flex-col overflow-hidden">
            <div ref={scrollRef} className="flex-1 p-12 overflow-y-auto space-y-10">
               {messages.map((m, i) => (
                 <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[80%] p-10 rounded-[2.5rem] ${
                     m.role === 'user' ? 'bg-black text-white shadow-xl' : 'bg-neutral-50 text-neutral-800 border border-neutral-100'
                   }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{m.text}</p>
                   </div>
                 </div>
               ))}
               {isThinking && <div className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300 animate-pulse ml-4">Oracle Thinking...</div>}
            </div>
            <div className="p-10 bg-white border-t border-neutral-100">
               <div className="flex gap-4 items-center mb-4">
                  <button 
                    onClick={() => prepareDeployment('blog')}
                    className="px-4 py-2 bg-neutral-100 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all"
                  >
                    Refine for Blog
                  </button>
                  <button 
                    onClick={() => prepareDeployment('vault')}
                    className="px-4 py-2 bg-neutral-100 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all"
                  >
                    Refine for Vault
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                    className="hidden" 
                    accept=".txt,.md,.pdf"
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="ml-auto p-3 bg-neutral-50 rounded-full hover:bg-neutral-100 transition-all"
                    title="Ingest Asset"
                  >
                    <svg className="w-5 h-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  </button>
               </div>
               <div className="flex gap-4 items-end bg-neutral-50 p-4 rounded-[3rem] border border-neutral-100">
                  <textarea 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Command the Oracle..."
                    className="flex-1 bg-transparent px-8 py-4 min-h-[60px] max-h-[250px] resize-none focus:outline-none text-base font-medium"
                  />
                  <button onClick={handleSend} className="w-16 h-16 flex items-center justify-center bg-black text-white rounded-full hover:scale-105 transition-all shadow-2xl">
                     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'staging' && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="bg-white p-12 rounded-[3.5rem] border border-neutral-100 shadow-xl space-y-8">
               <div className="flex justify-between items-center">
                  <h3 className="text-3xl font-black tracking-tighter uppercase">Staging Area</h3>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-neutral-300">Target: {stagingTarget}</span>
                    <button 
                      onClick={() => setStagedContent(null)}
                      className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:underline"
                    >
                      Discard
                    </button>
                  </div>
               </div>
               
               <div className="p-10 bg-neutral-50 rounded-[2rem] border border-neutral-100 min-h-[400px]">
                  {stagedContent ? (
                    <div className="space-y-6">
                      {stagingTarget === 'blog' ? (
                        <>
                          <h4 className="text-2xl font-black uppercase tracking-tight">{stagedContent.title}</h4>
                          <p className="text-sm italic text-neutral-500 serif">"{stagedContent.excerpt}"</p>
                          <div className="prose prose-sm font-medium leading-relaxed whitespace-pre-wrap">
                            {stagedContent.content}
                          </div>
                        </>
                      ) : (
                        <div className="space-y-8">
                           <div className="flex justify-between items-start">
                              <h4 className="text-2xl font-black uppercase tracking-tight">{stagedContent.name}</h4>
                              <span className="text-2xl font-black">${stagedContent.price}</span>
                           </div>
                           <p className="text-lg font-medium leading-relaxed italic serif">"{stagedContent.description}"</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full opacity-20 text-center space-y-6 py-24">
                       <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                       <p className="text-xs font-black tracking-widest uppercase">No content in staging.</p>
                    </div>
                  )}
               </div>

               <button 
                disabled={!stagedContent || isThinking}
                onClick={deployContent}
                className="w-full bg-black text-white py-6 rounded-2xl font-black text-xs tracking-[0.3em] uppercase hover:bg-neutral-800 transition-all shadow-2xl disabled:opacity-50"
               >
                  {isThinking ? 'DEPLOYING...' : `Authorize ${stagingTarget.toUpperCase()} Deployment`}
               </button>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="bg-black text-neutral-400 p-16 rounded-[4rem] shadow-2xl space-y-8 font-mono text-xs h-[750px] overflow-y-auto">
             <div className="flex items-center gap-4 border-b border-neutral-800 pb-10 mb-12">
                <div className="w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>
                <span className="ml-4 font-bold text-white tracking-widest uppercase text-sm">ORACLE CRM STATUS // LOG STREAM</span>
             </div>
             {logs.map(log => (
               <div key={log.id} className="flex gap-10 group items-center border-b border-white/5 pb-4">
                  <span className="text-neutral-700 font-bold w-24">[{log.timestamp}]</span>
                  <span className="text-neutral-500 uppercase tracking-widest w-32">SOURCE::{log.platform}</span>
                  <span className="text-white uppercase tracking-tight flex-1">{log.action}</span>
                  <span className={log.status === 'success' ? 'text-blue-500' : 'text-yellow-500 animate-pulse'}>
                     {log.status === 'success' ? '● SYNCED' : '○ PENDING'}
                  </span>
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Hub;
