
import React, { useState } from 'react';
import { Protocol } from '../types';

interface LedgerProps {
  protocols: Protocol[];
  onViewLog: (id: string) => void;
}

const Ledger: React.FC<LedgerProps> = ({ protocols, onViewLog }) => {
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const filteredProtocols = protocols
    .filter(p => p.status !== 'Flagged' || p.reports.length < 15)
    .sort((a, b) => sortOrder === 'newest' ? b.date - a.date : a.date - b.date);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter">Protocol <span className="text-emerald-500">Ledger</span></h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Verified Record of Scientific Optimization</p>
        </div>
        <div className="flex gap-4">
          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value as any)}
            className="bg-slate-900 border border-white/10 rounded-xl p-3 text-[10px] font-black uppercase tracking-widest outline-none text-white"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredProtocols.map(p => (
          <div 
            key={p.id} 
            onClick={() => onViewLog(p.id)}
            className="glass p-6 rounded-[2rem] flex flex-col md:flex-row justify-between items-center border border-white/5 hover:border-emerald-500/50 transition cursor-pointer gap-6"
          >
            <div className="flex items-center gap-6 flex-1 w-full">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex flex-col items-center justify-center border border-white/5 flex-shrink-0">
                <span className="text-[8px] font-black text-slate-500 uppercase">Lvl</span>
                <span className="text-xl font-black text-emerald-500">{p.level}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest flex-shrink-0">{p.niche}</span>
                  <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest truncate">{p.organism} {p.cellLine ? `• ${p.cellLine}` : ''}</span>
                </div>
                <h3 className="font-black text-lg text-white uppercase tracking-tight italic truncate">{p.subject}</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Logged by: {p.authorName} • {new Date(p.date).toLocaleDateString()}</p>
                <p className="text-sm text-slate-400 mt-3 line-clamp-2">{p.body}</p>
              </div>
            </div>
            <div className="text-right flex-shrink-0 w-full md:w-auto">
              <div className={`text-[10px] font-black uppercase px-4 py-2 rounded-full border ${
                p.status === 'Resolved' ? 'border-emerald-500 text-emerald-500 bg-emerald-500/10' : 'border-red-500 text-red-500 bg-red-500/10'
              }`}>
                {p.status}
              </div>
            </div>
          </div>
        ))}
        {filteredProtocols.length === 0 && (
          <div className="text-center py-20 bg-slate-900/50 rounded-[3rem] border border-dashed border-white/10">
            <i className="fa-solid fa-layer-group text-4xl text-slate-700 mb-4"></i>
            <p className="text-slate-500 font-bold uppercase tracking-widest">No protocols currently in the ledger.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ledger;
