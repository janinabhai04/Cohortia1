
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="h-20 border-b border-white/5 px-10 flex justify-end items-center sticky top-0 bg-[#070a11]/80 backdrop-blur-xl z-40">
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="text-xs font-black uppercase text-white tracking-widest">{user.name}</div>
          <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-tighter">Verified Researcher</div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600 p-[1px]">
          <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
            <i className="fa-solid fa-user-graduate text-emerald-500"></i>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
