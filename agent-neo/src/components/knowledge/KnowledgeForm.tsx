import React, { useState } from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { AgentRole } from '../../agents/types';
import { KnowledgePriority, KnowledgeSourceType } from '../../knowledge/types';
import { Save } from 'lucide-react';
import { clsx } from 'clsx';

const AGENT_ROLES: AgentRole[] = ['orchestrator', 'architect', 'builder', 'qa', 'security', 'repair', 'reporter'];
const SOURCE_TYPES: KnowledgeSourceType[] = ['manual', 'documentation', 'article', 'project-experience', 'error-fix', 'user-rule', 'lesson-learned'];
const PRIORITIES: KnowledgePriority[] = ['low', 'medium', 'high', 'critical'];

export const KnowledgeForm: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { addKnowledge } = useAgentNeoStore();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    source: '',
    sourceType: 'manual' as KnowledgeSourceType,
    tags: '',
    assignedAgentRoles: [] as AgentRole[],
    priority: 'medium' as KnowledgePriority,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content || formData.assignedAgentRoles.length === 0) return;

    addKnowledge({
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
    });

    if (onSuccess) onSuccess();
  };

  const toggleRole = (role: AgentRole) => {
    setFormData(prev => ({
      ...prev,
      assignedAgentRoles: prev.assignedAgentRoles.includes(role)
        ? prev.assignedAgentRoles.filter(r => r !== role)
        : [...prev.assignedAgentRoles, role]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="card-premium p-6 space-y-4">
      <h3 className="font-bold text-sm mb-4">Add New Knowledge</h3>

      <div className="space-y-1">
        <label className="text-[10px] font-bold text-slate-500 uppercase">Title</label>
        <input
          value={formData.title}
          onChange={e => setFormData(p => ({ ...p, title: e.target.value }))}
          className="w-full bg-slate-900 border border-border rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="e.g., Clean Code Principles"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold text-slate-500 uppercase">Content</label>
        <textarea
          value={formData.content}
          onChange={e => setFormData(p => ({ ...p, content: e.target.value }))}
          className="w-full bg-slate-900 border border-border rounded-lg p-2.5 text-sm min-h-[120px] focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="Paste knowledge content here..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase">Source</label>
          <input
            value={formData.source}
            onChange={e => setFormData(p => ({ ...p, source: e.target.value }))}
            className="w-full bg-slate-900 border border-border rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="e.g., Internal Wiki"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase">Source Type</label>
          <select
            value={formData.sourceType}
            onChange={e => setFormData(p => ({ ...p, sourceType: e.target.value as any }))}
            className="w-full bg-slate-900 border border-border rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {SOURCE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold text-slate-500 uppercase">Assigned Agents</label>
        <div className="flex flex-wrap gap-2 pt-1">
          {AGENT_ROLES.map(role => (
            <button
              key={role}
              type="button"
              onClick={() => toggleRole(role)}
              className={clsx(
                "px-2 py-1 rounded text-[10px] font-bold transition-all border",
                formData.assignedAgentRoles.includes(role) ? "bg-primary text-white border-primary" : "bg-slate-900 border-border text-slate-500 hover:text-slate-300"
              )}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-2">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase">Priority</label>
          <select
            value={formData.priority}
            onChange={e => setFormData(p => ({ ...p, priority: e.target.value as any }))}
            className="w-full bg-slate-900 border border-border rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase">Tags (comma separated)</label>
          <input
            value={formData.tags}
            onChange={e => setFormData(p => ({ ...p, tags: e.target.value }))}
            className="w-full bg-slate-900 border border-border rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="react, security, ui"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 mt-4 transition-all"
      >
        <Save className="w-4 h-4" />
        Save Knowledge
      </button>
    </form>
  );
};
