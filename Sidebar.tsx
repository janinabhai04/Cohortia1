
import React from 'react';
import { AppView, User } from '../types';

interface SidebarProps {
  user: User;
  currentView: AppView;
  setView: (view: AppView) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, currentView, setView, onLogout }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: 'fa-robot' },
    { id: AppView.LEDGER, label: 'Protocol Ledger', icon: 'fa-layer-group' },
    { id: AppView.VAULT, label: 'Null Vault', icon: 'fa-box-archive' },
    { id: AppView.RANKINGS, label: 'Ranking Board', icon: 'fa-medal' },
    { id: AppView.BOUNTIES, label: 'Bounty Board', icon: 'fa-bullseye' },
  ];

  return (
    <aside className="w-72 bg-slate-950 border-r border-white/5 flex flex-col p-6 sticky top-0 h-screen z-50">
      <div className="text-2xl font-black italic mb-10 text-white flex items-center">
        <i className="fa-solid fa-vial-circle-check text-emerald-500 mr-3"></i>
        Cohortia
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center p-3 rounded-xl transition font-bold text-sm ${
              currentView === item.id 
                ? 'bg-emerald-500/10 text-emerald-500 border-l-4 border-emerald-500' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} mr-3 w-5`}></i>
            {item.label}
          </button>
        ))}
        
        <div className="pt-6">
          <button
            onClick={() => setView(AppView.CREATE_LOG)}
            className="w-full flex items-center p-4 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-500 shadow-lg shadow-emerald-900/20"
          >
            <i className="fa-solid fa-plus-circle mr-3 text-lg"></i>
            Log Protocol
          </button>
        </div>
      </nav>

      <div className="bg-slate-900/50 rounded-3xl p-6 border border-white/5 mt-6">
        <h4 className="text-[9px] font-black uppercase text-slate-500 mb-4 tracking-widest flex justify-between">
          Merit Portfolio <i className="fa-solid fa-circle-check text-emerald-500"></i>
        </h4>
        <div className="grid grid-cols-2 gap-4 border-b border-white/5 pb-4 mb-4">
          <div>
            <div className="text-[8px] font-bold text-emerald-500 uppercase">Credits</div>
            <div className="text-2xl font-black text-white leading-none">{user.credits}</div>
          </div>
          <div>
            <div className="text-[8px] font-bold text-blue-400 uppercase">Hours</div>
            <div className="text-2xl font-black text-white leading-none">{user.hoursSaved}h</div>
          </div>
        </div>
        <div className="text-[9px] font-mono text-slate-500 truncate mb-4">ORCID: {user.orcid}</div>
        <button 
          onClick={onLogout}
          className="w-full text-[9px] font-black uppercase text-red-500 hover:text-red-400 transition text-left"
        >
          Deauthorize Node <i className="fa-solid fa-arrow-right-from-bracket ml-1"></i>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
