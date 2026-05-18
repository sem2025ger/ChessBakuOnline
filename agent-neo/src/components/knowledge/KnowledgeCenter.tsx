import React, { useState } from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { KnowledgeForm } from './KnowledgeForm';
import { KnowledgeLibrary } from './KnowledgeLibrary';
import { AgentKnowledgePanel } from './AgentKnowledgePanel';
import { Book, Plus, Library, UserCheck, Search } from 'lucide-react';
import { clsx } from 'clsx';

export const KnowledgeCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'library' | 'add' | 'agent'>('library');

  const tabs = [
    { id: 'library', label: 'Knowledge Library', icon: Library },
    { id: 'add', label: 'Add Knowledge', icon: Plus },
    { id: 'agent', label: 'Agent Assignments', icon: UserCheck },
  ];

  return (
    <div className="space-y-6">
      <div className="card-premium p-1.5 flex gap-1 inline-flex mb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={clsx(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all",
              activeTab === tab.id ? "bg-primary text-white shadow-md" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            )}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {activeTab === 'library' && <KnowledgeLibrary />}
        {activeTab === 'add' && (
          <div className="max-w-2xl">
            <KnowledgeForm onSuccess={() => setActiveTab('library')} />
          </div>
        )}
        {activeTab === 'agent' && <AgentKnowledgePanel />}
      </div>

      <div className="card-premium p-4 bg-primary/5 border-primary/20">
        <p className="text-[10px] text-slate-400 leading-relaxed italic">
          “Add concise notes, rules, excerpts, or your own summaries. Keep source information for traceability.
          Verified knowledge should be confirmed by successful checks or human review.”
        </p>
      </div>
    </div>
  );
};
