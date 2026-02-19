
import React, { useState } from 'react';
import { User, Protocol, Niche } from '../types';
import { NICHES, LEVEL_MAP } from '../constants';

interface CreateBountyProps {
  user: User;
  onCreated: (log: Protocol) => void;
}

const CreateBounty: React.FC<CreateBountyProps> = ({ user, onCreated }) => {
  const [subject, setSubject] = useState('');
  const [niche, setNiche] = useState<Niche>('Microbiology');
  const [organism, setOrganism] = useState('');
  const [level, setLevel] = useState(5);
  const [body, setBody] = useState('');
  const [reward, setReward] = useState('500 CRD');
  const [incentive, setIncentive] = useState('Recommendation Letter (Level 5)');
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
    if (!subject || !body || !reward) {
      alert("Subject, details, and reward are required.");
      return;
    }

    const newBounty: Protocol = {
      id: Math.random().toString(36).substr(2, 9),
      subject,
      niche,
      organism,
      cellLine: '',
      level,
      body,
      author: user.orcid,
      authorName: user.name,
      date: Date.now(),
      status: 'Failed',
      comments: [],
      reports: [],
      attachmentName: attachment?.name || 'Protocol_Brief.pdf',
      attachmentData: attachment?.data || '',
      isGhost: false,
      isBounty: true,
      bountyReward: reward,
      bountyIncentive: incentive
    };

    onCreated(newBounty);
  };

  return (
    <div className="max-w-3xl mx-auto glass p-10 rounded-[3rem] border border-yellow-500/20 space-y-8">
      <h2 className="text-3xl font-black italic uppercase tracking-tighter border-b border-white/5 pb-6 text-yellow-500">Post New Bounty</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Bounty Title / Challenge</label>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Optimize PCR from High-Humic Soil" 
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none focus:border-yellow-500 text-sm font-bold text-white" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Target Niche</label>
            <select 
              value={niche}
              onChange={(e) => setNiche(e.target.value as Niche)}
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none text-sm font-bold uppercase text-white"
            >
              {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Credit Reward</label>
            <input 
              type="text" 
              value={reward}
              onChange={(e) => setReward(e.target.value)}
              placeholder="e.g. 500 CRD" 
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none focus:border-yellow-500 text-sm font-bold text-white" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Specific Incentive / Perk</label>
            <input 
              type="text" 
              value={incentive}
              onChange={(e) => setIncentive(e.target.value)}
              placeholder="e.g. Letter of Recommendation" 
              className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl outline-none focus:border-yellow-500 text-sm font-bold text-white" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[9px] font-black uppercase text-slate-500 ml-2 tracking-widest">Challenge Requirements & Protocol Context</label>
          <textarea 
            rows={5} 
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Describe the problem, the enzymes/reagents used, and what success looks like..." 
            className="w-full bg-slate-950 border border-white/10 p-6 rounded-2xl outline-none text-sm leading-relaxed text-white"
          />
        </div>

        <div className="border-2 border-dashed border-yellow-500/10 p-8 rounded-3xl text-center space-y-3">
          <i className="fa-solid fa-file-pdf text-slate-700 text-3xl"></i>
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Attach Protocol Brief (Optional)</p>
          <input type="file" id="bounty-file" className="hidden" onChange={handleFileChange} accept=".pdf" />
          <button 
            type="button"
            onClick={() => document.getElementById('bounty-file')?.click()}
            className="bg-slate-800 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-slate-700 transition"
          >
            {attachment ? attachment.name : 'Select File'}
          </button>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="bg-yellow-600 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-yellow-500 transition shadow-xl shadow-yellow-900/20 text-black">
            Authorize & Post Bounty
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBounty;
