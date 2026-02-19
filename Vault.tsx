
import React from 'react';
import { Protocol } from '../types';

interface VaultProps {
  protocols: Protocol[];
  onViewLog: (id: string) => void;
}

const Vault: React.FC<VaultProps> = ({ protocols, onViewLog }) => {
  const failedProtocols = protocols.filter(p => p.status === 'Failed');

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-4xl font-black italic uppercase tracking-tighter text-red-500">The Null Vault</h2>
        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Scientific Dark Data awaiting resolution</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {failedProtocols.map(p => (
          <div 
            key={p.id}
            onClick={() => onViewLog(p.id)}
            className="glass p-8 rounded-[3rem] border-l-4 border-l-red-500/50 hover:bg-white/5 transition cursor-pointer"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-ban text-red-500 text-xl"></i>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Record #XV-{p.id.slice(-4)} • Lvl {p.level}</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono uppercase font-bold">Credits: {p.level * 20}</span>
            </div>
            <h2 className="text-xl font-black mb-4 uppercase tracking-tight italic text-white">{p.subject}</h2>
            <div className="p-4 bg-slate-950 rounded-xl border border-white/5 mb-6">
              <h4 className="text-[9px] font-bold text-red-400 uppercase mb-2">The Impasse</h4>
              <p className="text-xs text-slate-400 italic line-clamp-3 leading-relaxed">{p.body}</p>
            </div>
            <div className="flex justify-between items-center text-[9px] font-black uppercase text-slate-600 tracking-widest">
              <span>Niche: {p.niche}</span>
              <span>Author: {p.authorName}</span>
            </div>
          </div>
        ))}
        {failedProtocols.length === 0 && (
          <div className="md:col-span-2 text-center py-20 bg-slate-900/50 rounded-[3rem] border border-dashed border-white/10">
            <i className="fa-solid fa-circle-check text-4xl text-emerald-500 mb-4 opacity-50"></i>
            <p className="text-slate-500 font-bold uppercase tracking-widest">No unresolved failures in the vault. All protocols are currently optimized.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vault;
