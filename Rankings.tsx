
import React from 'react';
import { Protocol } from '../types';

interface RankingsProps {
  protocols: Protocol[];
}

const Rankings: React.FC<RankingsProps> = ({ protocols }) => {
  const levels = [1, 2, 3, 4, 5];

  const getRankingsForLevel = (lvl: number) => {
    const solverCredits: Record<string, { name: string, credits: number }> = {};

    protocols.forEach(p => {
      if (p.level === lvl && p.status === 'Resolved') {
        const solution = p.comments.find(c => c.isSolution);
        if (solution) {
          if (!solverCredits[solution.author]) {
            solverCredits[solution.author] = { name: solution.authorName, credits: 0 };
          }
          solverCredits[solution.author].credits += (p.level * 10); // Reward per solution
        }
      }
    });

    return Object.entries(solverCredits)
      .sort((a, b) => b[1].credits - a[1].credits)
      .slice(0, 10);
  };

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl font-black italic uppercase tracking-tighter">Meritocracy Rankings</h2>
        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Specialization by Technical Difficulty Level</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {levels.map(lvl => {
          const rankings = getRankingsForLevel(lvl);
          const color = { 1: 'text-slate-400', 2: 'text-blue-400', 3: 'text-yellow-500', 4: 'text-orange-500', 5: 'text-purple-500' }[lvl as 1|2|3|4|5];
          
          return (
            <div key={lvl} className="space-y-4">
              <div className="border-b border-white/5 pb-2 text-center">
                <h3 className={`text-[10px] font-black uppercase tracking-[0.3em] ${color}`}>Level 0{lvl}</h3>
              </div>
              <div className="space-y-2">
                {rankings.map(([id, data], index) => (
                  <div key={id} className="bg-slate-900 border border-white/5 p-4 rounded-2xl flex justify-between items-center group hover:border-emerald-500/50 transition">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black text-slate-700">#{index + 1}</span>
                      <div className="text-[10px] font-black text-white truncate max-w-[80px]">{data.name}</div>
                    </div>
                    <div className="text-[10px] font-black text-emerald-500">{data.credits} CRD</div>
                  </div>
                ))}
                {rankings.length === 0 && (
                  <p className="text-[9px] text-slate-700 italic text-center py-4">No data</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Rankings;
