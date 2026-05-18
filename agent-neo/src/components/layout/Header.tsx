import React from 'react';
import { Shield, Activity, Database } from 'lucide-react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';

export const Header: React.FC = () => {
  const { workflowState, isRunning } = useAgentNeoStore();

  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight">Agent Neo</h1>
          <p className="text-xs text-slate-500 font-medium">Autonomous Orchestration Platform</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-border">
          <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`} />
          <span className="text-xs font-semibold uppercase tracking-wider">{workflowState}</span>
        </div>
        <div className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          <span className="text-xs font-bold text-primary">LOCAL MVP</span>
        </div>
      </div>
    </header>
  );
};
