import React from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { Bot, Tag, Search, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

export const AgentKnowledgePanel: React.FC = () => {
  const { agents, selectedAgentId, knowledgeItems } = useAgentNeoStore();

  const agent = agents.find(a => a.id === selectedAgentId);

  if (!agent) {
    return (
      <div className="card-premium p-12 text-center opacity-40">
        <Search className="w-12 h-12 mx-auto mb-4" />
        <p>Select an agent to see assigned knowledge.</p>
      </div>
    );
  }

  const assignedK = knowledgeItems.filter(item =>
    item.assignedAgentRoles.includes(agent.role) &&
    item.status !== 'rejected' &&
    item.status !== 'deprecated'
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-slate-900/50 rounded-xl border border-border mb-4">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold">{agent.name}</h3>
          <p className="text-xs text-slate-500 uppercase tracking-widest">{agent.role}</p>
        </div>
        <div className="ml-auto text-right">
          <div className="text-xs font-bold text-slate-300">{assignedK.length} Assigned</div>
          <div className="text-[10px] text-slate-500">Knowledge Items</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {assignedK.length === 0 ? (
          <div className="col-span-3 card-premium p-8 text-center opacity-30">
            <BookOpen className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm italic">No knowledge currently assigned to this role.</p>
          </div>
        ) : (
          assignedK.map(item => (
            <div key={item.id} className="card-premium p-4 border-l-4 border-l-primary/40">
              <div className="flex justify-between items-start mb-2">
                <div className={clsx(
                  "text-[8px] font-bold uppercase px-1.5 py-0.5 rounded",
                  item.status === 'verified' ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                )}>
                  {item.status}
                </div>
                <Tag className="w-3 h-3 text-slate-700" />
              </div>
              <h5 className="text-xs font-bold mb-1">{item.title}</h5>
              <p className="text-[10px] text-slate-400 line-clamp-2">{item.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
