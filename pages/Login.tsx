
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';
import { AppRoute } from '../types';

const Login: React.FC<{ navigate: (route: AppRoute) => void }> = ({ navigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate(AppRoute.HOME);
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full space-y-12 text-center animate-in fade-in zoom-in-95 duration-1000">
        <div className="space-y-4">
          <span className="text-[10px] font-black tracking-[0.5em] text-neutral-400 uppercase">Nexus Access Gate</span>
          <h1 className="text-5xl font-black tracking-tighter uppercase">Admin <br />Authentication.</h1>
          <p className="text-neutral-500 text-sm font-light leading-relaxed">Identity verification required for intelligence orchestration.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ADMIN EMAIL"
              required
              className="w-full bg-neutral-50 border border-neutral-100 px-8 py-6 rounded-3xl text-center text-xs font-black tracking-[0.3em] uppercase focus:outline-none focus:border-black transition-all"
            />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="ACCESS PROTOCOL"
              required
              className="w-full bg-neutral-50 border border-neutral-100 px-8 py-6 rounded-3xl text-center text-xs font-black tracking-[0.3em] uppercase focus:outline-none focus:border-black transition-all"
            />
          </div>

          {error && (
            <p className="text-[9px] font-black text-red-500 uppercase tracking-widest animate-bounce">
              {error}
            </p>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-6 rounded-3xl font-black text-xs tracking-[0.3em] uppercase hover:bg-neutral-800 transition-all shadow-2xl active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Authorize Entry'}
          </button>
        </form>

        <div className="pt-12">
          <p className="text-[9px] font-bold text-neutral-300 uppercase tracking-widest">
            End-to-End Encrypted Admin Node
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
