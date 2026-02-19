
import React from 'react';
import { Protocol } from '../types';

interface BountiesProps {
  bounties: Protocol[];
  onViewBounty: (id: string) => void;
  onNavigateCreate: () => void;
}

const Bounties: React.FC<BountiesProps> = ({ bounties, onViewBounty, onNavigateCreate }) => {
  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-yellow-500">Bounty Board</h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Incentivized Troubleshoots</p>
        </div>
        <button 
          onClick={onNavigateCreate}
          className="bg-yellow-600 text-black px-6 py-2 rounded-xl font-black text-[10px] uppercase hover:bg-yellow-500 transition"
        >
          + Post Bounty
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {bounties.map(b => (
          <div key={b.id} className="glass p-10 rounded-[3rem] border-l-4 border-yellow-500 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition">
              <i className="fa-solid fa-bullseye text-9xl"></i>
            </div>
            
            <div className="flex justify-between items-start mb-6">
              <span className="bg-yellow-500/10 text-yellow-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                {b.status === 'Resolved' ? 'COMPLETED' : 'ACTIVE BOUNTY'}
              </span>
              <div className="text-right">
                <div className="text-3xl font-black text-white leading-none">{b.bountyReward}</div>
                <div className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-1">Reward Value</div>
              </div>
            </div>

            <h3 className="text-2xl font-black mb-4 uppercase tracking-tight italic text-white">{b.subject}</h3>
            <p className="text-sm text-slate-400 mb-8 leading-relaxed line-clamp-3">{b.body}</p>
            
            <div className="flex items-center justify-between border-t border-white/5 pt-6">
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-slate-500 uppercase">Perk Reward</span>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{b.bountyIncentive || 'Standard Credits'}</span>
              </div>
              <button 
                onClick={() => onViewBounty(b.id)}
                className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition"
              >
                {b.status === 'Resolved' ? 'View Resolution' : 'Troubleshoot Log'}
              </button>
            </div>
          </div>
        ))}
        {bounties.length === 0 && (
          <div className="md:col-span-2 text-center py-20 bg-slate-900/50 rounded-[3rem] border border-dashed border-white/10">
            <i className="fa-solid fa-bullseye text-4xl text-slate-700 mb-4"></i>
            <p className="text-slate-500 font-bold uppercase tracking-widest">No active bounties currently posted.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bounties;
