import React, { useRef, useEffect } from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { Terminal, Tag } from 'lucide-react';
import { clsx } from 'clsx';

export const EvidenceLog: React.FC = () => {
  const { evidenceLog, agents } = useAgentNeoStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [evidenceLog]);

  return (
    <div className="card-premium h-[400px] flex flex-col">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="text-sm font-bold flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          Evidence Log
        </h3>
        <span className="text-[10px] font-mono text-slate-500">{evidenceLog.length} entries</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-[11px] scrollbar-premium">
        {evidenceLog.length === 0 && (
          <div className="text-slate-600 italic">Waiting for system activity...</div>
        )}
        {evidenceLog.map((entry) => {
          const agent = agents.find(a => a.id === entry.agentId);
          return (
            <div key={entry.id} className="group border-l-2 border-slate-800 pl-3 py-1 hover:border-primary transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-slate-600 text-[10px]">[{new Date(entry.timestamp).toLocaleTimeString()}]</span>
                <span className={clsx(
                  "px-1.5 py-0.5 rounded text-[9px] font-bold uppercase",
                  entry.type === 'AGENT_ACTION' ? "bg-blue-500/10 text-blue-500" :
                  entry.type === 'STATE_CHANGE' ? "bg-purple-500/10 text-purple-500" :
                  entry.type === 'USER_CHAT' ? "bg-green-500/10 text-green-500" :
                  "bg-slate-800 text-slate-500"
                )}>
                  {entry.type}
                </span>
                {agent && <span className="text-primary font-bold">{agent.name}</span>}
              </div>
              <p className="text-slate-300 leading-relaxed">{entry.message}</p>
              {entry.usedKnowledgeIds && entry.usedKnowledgeIds.length > 0 && (
                <div className="mt-1 flex items-center gap-2">
                  <Tag className="w-3 h-3 text-slate-500" />
                  <span className="text-[9px] text-slate-500">Used Knowledge: {entry.usedKnowledgeIds.join(', ')}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
