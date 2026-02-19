
import React, { useState } from 'react';
import { Protocol, AppView } from '../types';
import { aiSearchProtocols } from '../services/geminiService';
import { LEVEL_MAP } from '../constants';

interface DashboardProps {
  protocols: Protocol[];
  onViewLog: (id: string) => void;
  setView: (view: AppView) => void;
  myContributions: Protocol[];
}

const Dashboard: React.FC<DashboardProps> = ({ protocols, onViewLog, setView, myContributions }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Protocol[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    const results = await aiSearchProtocols(searchQuery, protocols);
    setSearchResults(results);
    setIsSearching(false);
  };

  const recentProtocols = [...protocols]
    .filter(p => p.status !== 'Flagged')
    .sort((a, b) => b.date - a.date)
    .slice(0, 3);

  const totalCredits = myContributions.reduce((acc, p) => acc + LEVEL_MAP[p.level as keyof typeof LEVEL_MAP].credits, 0);
  const totalHours = myContributions.reduce((acc, p) => acc + LEVEL_MAP[p.level as keyof typeof LEVEL_MAP].hours, 0);

  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition duration-700">
            <i className="fa-solid fa-microscope text-[15rem]"></i>
          </div>
          <h2 className="text-3xl font-black text-white mb-4 leading-tight italic">Transforming "Dark Data" into Scientific Capital.</h2>
          <p className="text-slate-400 leading-relaxed mb-6">Your failed experiments are optimized maps for the global community. Peer-validate protocols and build a quantifiable talent portfolio.</p>
          <button onClick={() => setView(AppView.LEDGER)} className="bg-white text-black px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition">Explore Ledger</button>
        </div>
        
        <div className="bg-emerald-600 p-10 rounded-[3rem] shadow-xl text-white flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <i className="fa-solid fa-clock-rotate-left text-4xl"></i>
            <span className="bg-black/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Merit Portfolio</span>
          </div>
          <div>
            <div className="text-7xl font-black italic tracking-tighter">{totalHours}h</div>
            <p className="text-emerald-100 font-bold uppercase text-xs tracking-widest mt-2">Personal Lab Research Hours Recovered</p>
            <div className="text-2xl font-black mt-2 text-emerald-900/50">{totalCredits} Total Credits Earned</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-10 space-y-8">
        <form onSubmit={handleSearch} className="w-full max-w-2xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-[2.5rem] blur opacity-25 group-focus-within:opacity-100 transition duration-1000"></div>
          <i className="fa-solid fa-magnifying-glass absolute left-8 top-1/2 -translate-y-1/2 text-slate-500 text-lg"></i>
          <input 
            type="text" 
            placeholder="Search Protocol Vault (AI Assisted)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="relative w-full bg-slate-900 border border-white/5 p-8 pl-20 rounded-[2.5rem] text-sm font-bold focus:border-emerald-500 outline-none shadow-2xl transition-all placeholder:text-slate-700"
          />
          {isSearching && (
            <div className="absolute right-8 top-1/2 -translate-y-1/2">
              <i className="fa-solid fa-circle-notch fa-spin text-emerald-500"></i>
            </div>
          )}
        </form>
      </div>

      {myContributions.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-black uppercase tracking-tighter flex items-center">
            <i className="fa-solid fa-certificate text-emerald-500 mr-3"></i> Merit Portfolio: Verified Contributions
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {myContributions.map(p => (
              <div 
                key={p.id} 
                onClick={() => onViewLog(p.id)}
                className="glass p-6 rounded-3xl border border-emerald-500/30 cursor-pointer hover:border-emerald-500 transition relative overflow-hidden"
              >
                <div className="absolute top-2 right-4">
                  <span className="text-[10px] font-black text-emerald-500">+{LEVEL_MAP[p.level as keyof typeof LEVEL_MAP].credits} CRD</span>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{p.niche}</span>
                  <span className="text-[9px] font-bold px-2 py-1 rounded bg-emerald-500/20 text-emerald-500 uppercase">SOLVED</span>
                </div>
                <h4 className="font-black text-lg text-white uppercase tracking-tight">{p.subject}</h4>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Resolution Verified: {new Date(p.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-6">
        <h3 className="text-xl font-black uppercase tracking-tighter flex items-center">
          <i className="fa-solid fa-bolt text-emerald-500 mr-2"></i> Recent Protocol Impasses
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {recentProtocols.map(p => (
            <div 
              key={p.id} 
              onClick={() => onViewLog(p.id)} 
              className={`glass p-6 rounded-3xl border-l-4 ${p.status === 'Resolved' ? 'border-emerald-500' : 'border-red-500'} cursor-pointer hover:scale-[1.02] transition`}
            >
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{p.niche}</span>
              <h4 className="font-black text-sm uppercase mt-2 line-clamp-2">{p.subject}</h4>
              <div className="flex justify-between items-center mt-6">
                <span className="text-[9px] font-bold text-slate-500">{new Date(p.date).toLocaleDateString()}</span>
                <span className="text-[9px] font-black uppercase px-2 py-1 rounded bg-black/40">{p.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
