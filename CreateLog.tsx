
import React, { useState } from 'react';
import { User, Protocol, Niche } from '../types';
import { NICHES, LEVEL_MAP } from '../constants';

interface CreateLogProps {
  user: User;
  onCreated: (log: Protocol) => void;
}

const CreateLog: React.FC<CreateLogProps> = ({ user, onCreated }) => {
  const [subject, setSubject] = useState('');
  const [niche, setNiche] = useState<Niche>('Microbiology');
  const [organism, setOrganism] = useState('');
  const [cellLine, setCellLine] = useState('');
  const [level, setLevel] = useState(1);
  const [body, setBody] = useState('');
  const [isGhost, setIsGhost] = useState(false);
  const [attachment, setAttachment] = useState<{ name: string; data: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachment({
          name: file.name,
          data: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !organism || !body || !attachment) {
      alert("Compulsory fields (Subject, Organism, Body, and Attachment) are required.");
      return;
    }

    const newLog: Protocol = {
      id: Math.random().toString(36).substr(2, 9),
      subject,
      niche,
      organism,
      cellLine,
      level,
      body,
      author: isGhost ? 'GHOST-NODE' : user.orcid,
      authorName: isGhost ? 'Anonymous Ghost' : user.name,
      date: Date.now(),
      status: 'Failed',
      comments: [],
      reports: [],
      attachmentName: attachment.name,
      attachmentData: attachment.data,
      isGhost
    };

    onCreated(newLog);
  };

  return (
    <div className="max-w-3xl mx-auto glass p-10 rounded-[3rem] space-y-8">
      <h2 className="text-3xl font-black italic uppercase tracking-tighter border-b border-white/5 pb-6">Log New Impasse</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Main Inquiry / Subject</label>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Inconsistent Pellicle Formation" 
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none focus:border-emerald-500 text-sm font-bold text-white" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Niche Area</label>
            <select 
              value={niche}
              onChange={(e) => setNiche(e.target.value as Niche)}
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none text-sm font-bold uppercase text-white"
            >
              {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Organism</label>
            <input 
              type="text" 
              value={organism}
              onChange={(e) => setOrganism(e.target.value)}
              placeholder="e.g. M. smegmatis" 
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none text-sm font-bold text-white" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Cell Line</label>
            <input 
              type="text" 
              value={cellLine}
              onChange={(e) => setCellLine(e.target.value)}
              placeholder="e.g. mc²155" 
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none text-sm font-bold text-white" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Impasse Level</label>
            <select 
              value={level}
              onChange={(e) => setLevel(parseInt(e.target.value))}
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none text-sm font-bold uppercase text-white"
            >
              {[1,2,3,4,5].map(l => (
                <option key={l} value={l}>Level {l} ({LEVEL_MAP[l as keyof typeof LEVEL_MAP].credits} CRD)</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Protocol Body & Impasse Detail</label>
          <textarea 
            rows={6} 
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Detail the exact protocol steps and where the failure occurs..." 
            className="w-full bg-slate-900 border border-white/10 p-6 rounded-2xl outline-none text-sm leading-relaxed text-white"
          />
        </div>

        <div className="border-2 border-dashed border-white/5 p-8 rounded-3xl text-center space-y-3">
          <i className="fa-solid fa-cloud-arrow-up text-slate-700 text-3xl"></i>
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Compulsory Evidence (PDF/Image)</p>
          <input 
            type="file" 
            id="log-file" 
            className="hidden" 
            onChange={handleFileChange}
            accept=".pdf,image/*"
          />
          <button 
            type="button"
            onClick={() => document.getElementById('log-file')?.click()}
            className="bg-slate-800 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-700 transition"
          >
            {attachment ? attachment.name : 'Select File'}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <input 
              type="checkbox" 
              id="log-ghost" 
              checked={isGhost}
              onChange={(e) => setIsGhost(e.target.checked)}
              className="w-5 h-5 accent-emerald-500" 
            />
            <div>
              <label htmlFor="log-ghost" className="text-xs font-black uppercase tracking-widest text-white">Ghost Mode</label>
              <p className="text-[8px] text-slate-500 uppercase font-bold">Maintain anonymity. Forfeits all credits/hours.</p>
            </div>
          </div>
          <button type="submit" className="bg-emerald-600 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition shadow-xl shadow-emerald-900/20 text-white">
            Authorize & Commit
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateLog;
