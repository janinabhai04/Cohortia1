
import React, { useState, useEffect, useMemo } from 'react';
import { AppView, User, Protocol } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AuthGate from './components/AuthGate';
import Dashboard from './views/Dashboard';
import Ledger from './views/Ledger';
import Vault from './views/Vault';
import Rankings from './views/Rankings';
import Bounties from './views/Bounties';
import CreateLog from './views/CreateLog';
import CreateBounty from './views/CreateBounty';
import LogDetail from './views/LogDetail';
import { LEVEL_MAP } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);
  const [protocols, setProtocols] = useState<Protocol[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('cohortia_user');
    const savedProtocols = localStorage.getItem('cohortia_protocols');
    
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedProtocols) setProtocols(JSON.parse(savedProtocols));
  }, []);

  const saveProtocols = (newProtocols: Protocol[]) => {
    setProtocols(newProtocols);
    localStorage.setItem('cohortia_protocols', JSON.stringify(newProtocols));
  };

  // Calculate dynamic stats based on contributions
  const userStats = useMemo(() => {
    if (!currentUser) return { credits: 0, hours: 0, contributions: [] as Protocol[] };
    
    // Find all protocols where the user provided the solution
    const resolvedByMe = protocols.filter(p => 
      p.status === 'Resolved' && 
      p.comments.some(c => c.isSolution && c.author === currentUser.orcid)
    );

    const earnedCredits = resolvedByMe.reduce((acc, p) => acc + LEVEL_MAP[p.level as keyof typeof LEVEL_MAP].credits, 0);
    const earnedHours = resolvedByMe.reduce((acc, p) => acc + LEVEL_MAP[p.level as keyof typeof LEVEL_MAP].hours, 0);

    return {
      credits: earnedCredits,
      hours: earnedHours,
      contributions: resolvedByMe
    };
  }, [protocols, currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('cohortia_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('cohortia_user');
  };

  const navigateToLog = (id: string) => {
    setSelectedLogId(id);
    setCurrentView(AppView.DETAIL);
  };

  if (!currentUser) {
    return <AuthGate onLogin={handleLogin} />;
  }

  const enrichedUser = {
    ...currentUser,
    credits: userStats.credits,
    hoursSaved: userStats.hours
  };

  return (
    <div className="flex min-h-screen bg-[#070a11]">
      <Sidebar 
        user={enrichedUser} 
        currentView={currentView} 
        setView={setCurrentView} 
        onLogout={handleLogout}
      />
      
      <main className="flex-1 overflow-y-auto">
        <Header user={enrichedUser} onSearch={(query) => console.log('Searching', query)} />
        
        <div className="p-10 max-w-7xl mx-auto">
          {currentView === AppView.DASHBOARD && (
            <Dashboard 
              protocols={protocols} 
              onViewLog={navigateToLog} 
              setView={setCurrentView}
              myContributions={userStats.contributions}
            />
          )}
          {currentView === AppView.LEDGER && (
            <Ledger protocols={protocols.filter(p => !p.isBounty)} onViewLog={navigateToLog} />
          )}
          {currentView === AppView.VAULT && (
            <Vault protocols={protocols.filter(p => !p.isBounty)} onViewLog={navigateToLog} />
          )}
          {currentView === AppView.RANKINGS && (
            <Rankings protocols={protocols} />
          )}
          {currentView === AppView.BOUNTIES && (
            <Bounties 
              bounties={protocols.filter(p => p.isBounty)} 
              onViewBounty={navigateToLog} 
              onNavigateCreate={() => setCurrentView(AppView.CREATE_BOUNTY)} 
            />
          )}
          {currentView === AppView.CREATE_LOG && (
            <CreateLog 
              user={enrichedUser} 
              onCreated={(newLog) => {
                saveProtocols([...protocols, newLog]);
                setCurrentView(AppView.LEDGER);
              }} 
            />
          )}
          {currentView === AppView.CREATE_BOUNTY && (
            <CreateBounty 
              user={enrichedUser} 
              onCreated={(newBounty) => {
                saveProtocols([...protocols, newBounty]);
                setCurrentView(AppView.BOUNTIES);
              }} 
            />
          )}
          {currentView === AppView.DETAIL && selectedLogId && (
            <LogDetail 
              user={enrichedUser}
              log={protocols.find(p => p.id === selectedLogId)!} 
              onUpdate={(updatedLog) => {
                const newProtocols = protocols.map(p => p.id === updatedLog.id ? updatedLog : p);
                saveProtocols(newProtocols);
              }}
              // Retrieve the log in the local scope to avoid "updatedLog is not defined" error
              onBack={() => {
                const log = protocols.find(p => p.id === selectedLogId);
                setCurrentView(log?.isBounty ? AppView.BOUNTIES : AppView.LEDGER);
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
