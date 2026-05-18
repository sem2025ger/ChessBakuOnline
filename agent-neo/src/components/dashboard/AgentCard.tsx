import React from 'react';
import { Agent } from '../../agents/types';
import { clsx } from 'clsx';
import { User, Cpu, ShieldCheck, Hammer, Search, AlertTriangle, FileText } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  isSelected: boolean;
  onClick: () => void;
}

const roleIcons: Record<string, any> = {
  orchestrator: Cpu,
  architect: FileText,
  builder: Hammer,
  qa: Search,
  security: ShieldCheck,
  repair: AlertTriangle,
  reporter: User,
};

export const AgentCard: React.FC<AgentCardProps> = ({ agent, isSelected, onClick }) => {
  const Icon = roleIcons[agent.role] || Cpu;

  return (
    <div
      onClick={onClick}
      className={clsx(
        "card-premium p-4 cursor-pointer border-2 transition-all",
        isSelected ? "border-primary bg-primary/5" : "border-border hover:border-slate-700"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={clsx(
          "p-2 rounded-lg",
          isSelected ? "bg-primary text-white" : "bg-slate-800 text-slate-400"
        )}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={clsx(
          "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
          agent.status === 'completed' ? "bg-green-500/10 text-green-500" :
          agent.status === 'running' ? "bg-blue-500/10 text-blue-500 animate-pulse" :
          agent.status === 'failed' ? "bg-red-500/10 text-red-500" :
          "bg-slate-800 text-slate-500"
        )}>
          {agent.status}
        </div>
      </div>

      <h3 className="font-bold text-sm mb-1">{agent.name}</h3>
      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mb-2">{agent.role}</p>

      <div className="space-y-2 mt-4">
        <div className="flex justify-between text-[10px]">
          <span className="text-slate-500">Current Task</span>
          <span className="text-slate-300 truncate max-w-[100px]">{agent.currentTask || 'Idle'}</span>
        </div>
        <div className="flex justify-between text-[10px]">
          <span className="text-slate-500">Knowledge Items</span>
          <span className="text-slate-300">{agent.assignedKnowledgeIds.length}</span>
        </div>
      </div>
    </div>
  );
};
