import React, { useEffect, useState } from 'react';
import { useAgentNeoStore } from './store/useAgentNeoStore';
import { AppShell } from './components/layout/AppShell';
import { Dashboard } from './components/dashboard/Dashboard';
import { KnowledgeCenter } from './components/knowledge/KnowledgeCenter';
import { AgentChatPanel } from './components/chat/AgentChatPanel';
import { DEMO_KNOWLEDGE } from './data/demo-scenarios';
import { LayoutDashboard, BookOpen, MessageSquare, Terminal } from 'lucide-react';
import { clsx } from 'clsx';

function App() {
  const { addKnowledge, knowledgeItems, evidenceLog } = useAgentNeoStore();
  const [activeView, setActiveView] = useState<'dashboard' | 'knowledge' | 'chat' | 'evidence'>('dashboard');

  // Seed demo knowledge on first load
  useEffect(() => {
    if (knowledgeItems.length === 0) {
      DEMO_KNOWLEDGE.forEach(k => addKnowledge(k));
    }
  }, []);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'knowledge': return <KnowledgeCenter />;
      case 'chat': return <AgentChatPanel />;
      case 'evidence': return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Terminal className="w-5 h-5 text-primary" />
              Full Evidence Log
            </h2>
          </div>
          <DashboardEvidenceView />
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground antialiased">
      {/* Sidebar - integrated here for easier view switching in MVP */}
      <aside className="w-64 border-r border-border bg-card flex flex-col hidden lg:flex">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-primary-foreground italic shadow-lg shadow-primary/20">N</div>
            <span className="text-xl font-bold tracking-tighter">AGENT NEO</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'knowledge', label: 'Knowledge Center', icon: BookOpen },
              { id: 'chat', label: 'Agent Chat', icon: MessageSquare },
              { id: 'evidence', label: 'Evidence Log', icon: Terminal },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as any)}
                className={clsx(
                  "flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold transition-all",
                  activeView === item.id
                    ? "bg-primary text-white shadow-lg shadow-primary/10"
                    : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/50"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-border bg-slate-900/20">
          <div className="p-4 bg-slate-800/50 rounded-xl border border-border">
            <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">System Health</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-xs font-bold">Operational</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="lg:hidden flex items-center gap-2">
             <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-primary-foreground italic">N</div>
             <span className="text-lg font-bold tracking-tighter">NEO</span>
          </div>

          <div className="hidden lg:block">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Autonomous Agentic OS</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-border">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Live Simulation</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto scrollbar-premium">
          <div className="container mx-auto p-6 max-w-[1400px]">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}

const DashboardEvidenceView = () => {
  const { evidenceLog, agents } = useAgentNeoStore();
  return (
    <div className="card-premium p-6 space-y-4 font-mono text-xs">
       {evidenceLog.map(e => (
         <div key={e.id} className="p-3 bg-slate-900/50 rounded border border-border flex gap-4">
           <span className="text-slate-600">[{new Date(e.timestamp).toLocaleTimeString()}]</span>
           <span className="text-primary font-bold w-32 uppercase tracking-tighter">{e.type}</span>
           <span className="text-slate-300">{e.message}</span>
         </div>
       ))}
    </div>
  );
};

export default App;
