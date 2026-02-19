
import React, { useState } from 'react';
import { User } from '../types';

interface AuthGateProps {
  onLogin: (user: User) => void;
}

const AuthGate: React.FC<AuthGateProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [orcid, setOrcid] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [instEmail, setInstEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      // Logic for login
      const savedUsers = JSON.parse(localStorage.getItem('cohortia_users_db') || '[]');
      const user = savedUsers.find((u: any) => u.orcid === orcid && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        alert("Authentication failed. Check credentials.");
      }
    } else {
      // Logic for signup
      if (!orcid || !name || !email || !password) {
        alert("Compulsory credentials required.");
        return;
      }
      
      // Simulated ORCID verification: 
      // In a real app, this would use OAuth and check name against API.
      // We simulate success.
      const newUser: User = {
        orcid,
        name,
        email,
        instEmail,
        password,
        credits: 0,
        hoursSaved: 0
      };

      const savedUsers = JSON.parse(localStorage.getItem('cohortia_users_db') || '[]');
      if (savedUsers.some((u: any) => u.orcid === orcid)) {
        alert("ORCID already registered. Please log in.");
        return;
      }

      savedUsers.push(newUser);
      localStorage.setItem('cohortia_users_db', JSON.stringify(savedUsers));
      onLogin(newUser);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-900 to-black p-6">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-7xl font-black italic tracking-tighter mb-6">Cohortia</h1>
          <p className="text-xl text-slate-400 leading-relaxed mb-8">
            An <span className="text-white font-bold underline decoration-emerald-500">ORCID Verified</span> meritocracy transforming "Dark Data" into quantifiable talent portfolios.
          </p>
          <div className="grid grid-cols-2 gap-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">
            <div className="flex items-center gap-2"><i className="fa-solid fa-microscope text-emerald-500"></i> Protocol Audits</div>
            <div className="flex items-center gap-2"><i className="fa-solid fa-fingerprint text-emerald-500"></i> Sybil-Resistant</div>
            <div className="flex items-center gap-2"><i className="fa-solid fa-award text-emerald-500"></i> Professional Credits</div>
            <div className="flex items-center gap-2"><i className="fa-solid fa-database text-emerald-500"></i> Troubleshooter</div>
          </div>
        </div>

        <div className="glass p-8 rounded-[2.5rem] shadow-2xl space-y-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">{isLogin ? 'Researcher Login' : 'Researcher Onboarding'}</h2>
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-[10px] font-black uppercase text-emerald-500 hover:text-white transition"
            >
              {isLogin ? 'Create Account' : 'Existing Node? Login'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-[9px] font-bold uppercase text-slate-500 ml-2">ORCID iD (Compulsory)</label>
              <input 
                type="text" 
                placeholder="XXXX-XXXX-XXXX-XXXX" 
                value={orcid}
                onChange={(e) => setOrcid(e.target.value)}
                className="w-full p-4 rounded-xl outline-none focus:border-emerald-500 bg-slate-900 border border-white/10 text-white" 
                required 
              />
            </div>

            {!isLogin && (
              <>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase text-slate-500 ml-2">Full Name (Matches ORCID)</label>
                  <input 
                    type="text" 
                    placeholder="Dr. Researcher" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-4 rounded-xl outline-none focus:border-emerald-500 bg-slate-900 border border-white/10 text-white" 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase text-slate-500 ml-2">Personal Email (Compulsory)</label>
                  <input 
                    type="email" 
                    placeholder="me@science.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-4 rounded-xl outline-none focus:border-emerald-500 bg-slate-900 border border-white/10 text-white" 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase text-slate-500 ml-2">Institutional Email (Optional)</label>
                  <input 
                    type="email" 
                    placeholder="researcher@university.edu" 
                    value={instEmail}
                    onChange={(e) => setInstEmail(e.target.value)}
                    className="w-full p-4 rounded-xl outline-none focus:border-emerald-500 bg-slate-900 border border-white/10 text-white" 
                  />
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-[9px] font-bold uppercase text-slate-500 ml-2">Identity Key (Password)</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-4 rounded-xl outline-none focus:border-emerald-500 bg-slate-900 border border-white/10 text-white" 
                required 
              />
            </div>

            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-xl uppercase tracking-widest transition-all mt-4">
              Authorize Node
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthGate;
