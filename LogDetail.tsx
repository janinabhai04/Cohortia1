
import React, { useState } from 'react';
import { Protocol, User, Comment } from '../types';
import { LEVEL_MAP } from '../constants';

interface LogDetailProps {
  user: User;
  log: Protocol;
  onUpdate: (log: Protocol) => void;
  onBack: () => void;
}

const LogDetail: React.FC<LogDetailProps> = ({ user, log, onUpdate, onBack }) => {
  const [commentText, setCommentText] = useState('');
  const [showCite, setShowCite] = useState(false);

  const handlePostComment = () => {
    if (!commentText) return;
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      author: user.orcid,
      authorName: user.name,
      text: commentText,
      time: Date.now(),
      isSolution: false
    };
    onUpdate({ ...log, comments: [...log.comments, newComment] });
    setCommentText('');
  };

  const handleAcceptSolution = (commentId: string) => {
    if (log.author !== user.orcid) return;
    const updatedComments = log.comments.map(c => ({
      ...c,
      isSolution: c.id === commentId
    }));
    onUpdate({ ...log, status: 'Resolved', comments: updatedComments });
  };

  const handleReport = () => {
    if (log.reports.includes(user.orcid)) {
      alert("You have already reported this log.");
      return;
    }
    const updatedReports = [...log.reports, user.orcid];
    onUpdate({ ...log, reports: updatedReports });
    alert(`Spam report logged. Current count: ${updatedReports.length}/15`);
  };

  const getCitations = () => {
    const d = new Date(log.date);
    const year = d.getFullYear();
    const month = d.toLocaleString('en-US', { month: 'long' });
    const day = d.getDate();
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const recordId = `XV-${log.id.slice(-4)}`;
    const url = `https://cohortia.org/ledger/${log.id}`;

    return {
      apa: `${log.authorName}. (${year}, ${month} ${day}). ${log.subject} (Record No. ${recordId}) [Protocol log]. Cohortia. Retrieved ${today}, from ${url}`,
      mla: `${log.authorName}. "${log.subject}." Cohortia, Record no. ${recordId}, ${day} ${month} ${year}, ${url}.`,
      vancouver: `${log.authorName}. ${log.subject} [Protocol log]. Cohortia; ${year} ${month.slice(0, 3)} ${day} [cited ${today}]. Available from: ${url}`,
      harvard: `${log.authorName} (${year}) '${log.subject}', Cohortia, Record No. ${recordId}. Available at: ${url} (Accessed: ${today}).`
    };
  };

  const citations = getCitations();

  return (
    <div className="space-y-10">
      <nav className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="text-slate-500 hover:text-white text-sm font-bold transition">
          <i className="fa-solid fa-chevron-left mr-2"></i> BACK TO LEDGER
        </button>
        <div className="flex gap-3">
          <button onClick={() => setShowCite(true)} className="bg-slate-800 text-xs px-5 py-2.5 rounded-lg font-bold border border-white/10 hover:bg-slate-700 transition">
            <i className="fa-solid fa-quote-right mr-2 text-emerald-400"></i> CITE RECORD
          </button>
          <button onClick={handleReport} className="bg-red-900/20 text-red-500 text-[10px] px-4 py-2 rounded-lg font-black border border-red-500/20 hover:bg-red-500 hover:text-white transition">
            REPORT SPAM ({log.reports.length}/15)
          </button>
        </div>
      </nav>

      <div className="glass p-10 rounded-[3rem] border border-white/5 relative overflow-hidden">
        {log.status === 'Resolved' && (
          <div className="absolute top-10 right-10">
            <div className="stamp text-[10px] uppercase tracking-widest">Optimized Log</div>
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start mb-10">
          <div className="space-y-4">
            <span className="bg-emerald-500/10 text-emerald-400 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-block border border-emerald-500/20">
              ORCID Verified Record
            </span>
            <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white leading-tight max-w-2xl">{log.subject}</h1>
            <p className="text-slate-500 font-mono text-xs mt-4 uppercase">UUID: XV-{log.id.slice(-4)}-{new Date(log.date).getFullYear()}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] border-b border-white/5 pb-2">Research Context</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-sm text-slate-400">Principal Investigator</span>
                  <a href={`https://orcid.org/${log.author}`} target="_blank" className="text-sm font-bold text-emerald-500 hover:underline">
                    {log.authorName} <i className="fa-solid fa-arrow-up-right-from-square text-[9px] ml-1 opacity-70"></i>
                  </a>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-sm text-slate-400">Organism / System</span>
                  <span className="text-sm font-bold italic text-white">{log.organism} {log.cellLine ? `• ${log.cellLine}` : ''}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-sm text-slate-400">Niche Field</span>
                  <span className="text-sm font-bold text-white">{log.niche}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-sm text-slate-400">Impasse Level</span>
                  <span className="text-sm font-bold text-blue-400">Level {log.level}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] border-b border-white/5 pb-2">Technical Description</h3>
              <div className="bg-slate-950 p-6 rounded-2xl border border-white/5">
                <p className="text-sm leading-relaxed text-slate-300 font-medium whitespace-pre-wrap">{log.body}</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] border-b border-white/5 pb-2">Evidence Vault</h3>
              <div className="p-6 bg-slate-950 border border-dashed border-white/10 rounded-2xl text-center hover:border-emerald-500 transition group">
                <i className="fa-solid fa-file-arrow-down text-3xl text-emerald-500 mb-3 group-hover:scale-110 transition"></i>
                <div className="text-[10px] font-black uppercase text-white mb-1">Raw Protocol File</div>
                <div className="text-[8px] text-slate-500 uppercase font-bold truncate mb-4">{log.attachmentName}</div>
                <a 
                  href={log.attachmentData} 
                  download={log.attachmentName} 
                  className="inline-block bg-slate-800 text-[10px] font-black px-6 py-2 rounded-lg hover:bg-emerald-600 transition"
                >
                  Download Evidence
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] border-b border-white/5 pb-2">Merit Potential</h3>
              <div className="bg-emerald-500/5 p-6 rounded-3xl border border-emerald-500/10 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest mb-1">Solving Merit</div>
                  <div className="text-2xl font-black text-white">{LEVEL_MAP[log.level as keyof typeof LEVEL_MAP].credits} CRD</div>
                </div>
                <div>
                  <div className="text-[8px] font-bold text-blue-400 uppercase tracking-widest mb-1">Time Recovery</div>
                  <div className="text-2xl font-black text-white">{LEVEL_MAP[log.level as keyof typeof LEVEL_MAP].hours}h</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Collaborative Troubleshooting</h3>
        
        <div className="space-y-4">
          {log.comments.map((comment, index) => (
            <div 
              key={comment.id} 
              className={`bg-slate-900/50 p-6 rounded-3xl border ${comment.isSolution ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/5'}`}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${comment.isSolution ? 'text-emerald-500' : 'text-slate-500'}`}>
                    {comment.authorName} {comment.isSolution ? '• ACCEPTED SOLUTION' : '• PEER CONTRIBUTOR'}
                  </span>
                </div>
                <span className="text-[10px] text-slate-600 font-mono">{new Date(comment.time).toLocaleString()}</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-bold">{comment.text}</p>
              
              {!comment.isSolution && log.status === 'Failed' && log.author === user.orcid && (
                <button 
                  onClick={() => handleAcceptSolution(comment.id)}
                  className="mt-6 text-[10px] font-black uppercase text-emerald-500 hover:text-white transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-check-double"></i> Accept as Official Resolution
                </button>
              )}
            </div>
          ))}

          {log.status === 'Failed' && (
            <div className="glass p-6 rounded-3xl border border-white/5 mt-8">
              <textarea 
                rows={3}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Suggest a resolution, optimization or troubleshooting step..."
                className="w-full bg-slate-950 border border-white/5 p-4 rounded-xl text-sm text-white mb-4 outline-none focus:border-emerald-500"
              />
              <div className="flex justify-end">
                <button 
                  onClick={handlePostComment}
                  className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition"
                >
                  Post Contribute
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showCite && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
          <div className="glass w-full max-w-2xl p-10 rounded-[3rem] space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Generate Citation</h2>
              <button onClick={() => setShowCite(false)} className="text-slate-500 hover:text-white"><i className="fa-solid fa-xmark"></i></button>
            </div>
            
            <div className="space-y-6">
              {[
                { label: 'APA 7th Edition', text: citations.apa },
                { label: 'MLA 9th Edition', text: citations.mla },
                { label: 'Vancouver', text: citations.vancouver },
                { label: 'Harvard', text: citations.harvard }
              ].map(c => (
                <div key={c.label} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">{c.label}</span>
                    <button 
                      onClick={() => { navigator.clipboard.writeText(c.text); alert('Copied to clipboard'); }}
                      className="text-[8px] font-black uppercase text-slate-500 hover:text-white"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="bg-black/40 p-4 rounded-xl text-[11px] font-mono border border-white/5 text-slate-300 leading-relaxed italic">
                    {c.text}
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setShowCite(false)} 
              className="w-full bg-slate-800 py-4 rounded-2xl font-black uppercase text-xs tracking-widest text-white"
            >
              Return to Record
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogDetail;
