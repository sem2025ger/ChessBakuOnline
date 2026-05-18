import React from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { KnowledgeItem } from '../../knowledge/types';
import { Tag, CheckCircle, Clock, Ban } from 'lucide-react';
import { clsx } from 'clsx';

export const KnowledgeLibrary: React.FC = () => {
  const { knowledgeItems, updateKStatus, verifyKnowledge } = useAgentNeoStore();

  if (knowledgeItems.length === 0) {
    return (
      <div className="card-premium p-12 text-center opacity-40 border-dashed">
        <div className="mb-4 flex justify-center">
          <Clock className="w-12 h-12" />
        </div>
        <h3 className="font-bold">Library Empty</h3>
        <p className="text-xs mt-2">Add some project knowledge to see it here.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {knowledgeItems.map((item) => (
        <KnowledgeItemCard
          key={item.id}
          item={item}
          onStatusChange={(status) => updateKStatus(item.id, status)}
          onVerify={() => verifyKnowledge(item.id, 'User')}
        />
      ))}
    </div>
  );
};

const KnowledgeItemCard: React.FC<{
  item: KnowledgeItem;
  onStatusChange: (status: any) => void;
  onVerify: () => void;
}> = ({ item, onStatusChange, onVerify }) => {
  const priorityColors = {
    low: "text-slate-400",
    medium: "text-blue-400",
    high: "text-orange-400",
    critical: "text-red-400"
  };

  const statusColors = {
    draft: "bg-slate-800 text-slate-400",
    reviewed: "bg-blue-500/10 text-blue-500",
    verified: "bg-green-500/10 text-green-500",
    rejected: "bg-red-500/10 text-red-500",
    deprecated: "bg-slate-900 text-slate-600"
  };

  return (
    <div className="card-premium p-5 flex flex-col h-full border-t-4 border-t-border hover:border-t-primary transition-all">
      <div className="flex justify-between items-start mb-3">
        <div className={clsx("px-2 py-0.5 rounded text-[9px] font-bold uppercase", statusColors[item.status])}>
          {item.status}
        </div>
        <span className={clsx("text-[9px] font-bold uppercase", priorityColors[item.priority])}>
          {item.priority} priority
        </span>
      </div>

      <h4 className="font-bold text-sm mb-2">{item.title}</h4>
      <p className="text-xs text-slate-400 line-clamp-3 mb-4 flex-1">{item.content}</p>

      <div className="flex flex-wrap gap-1 mb-4">
        {item.tags.map(tag => (
          <span key={tag} className="flex items-center gap-1 px-1.5 py-0.5 bg-slate-900 text-slate-500 rounded text-[9px] border border-border">
            <Tag className="w-2.5 h-2.5" />
            {tag}
          </span>
        ))}
      </div>

      <div className="pt-4 border-t border-border mt-auto flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-500 uppercase font-bold">Source</span>
          <span className="text-[10px] text-slate-400">{item.source} ({item.sourceType})</span>
        </div>
        <div className="flex gap-1">
          {item.status !== 'verified' && (
            <button
              onClick={onVerify}
              className="p-1.5 hover:bg-green-500/10 text-slate-500 hover:text-green-500 rounded transition-colors"
              title="Mark Verified"
            >
              <CheckCircle className="w-4 h-4" />
            </button>
          )}
          {item.status === 'draft' && (
            <button
              onClick={() => onStatusChange('reviewed')}
              className="p-1.5 hover:bg-blue-500/10 text-slate-500 hover:text-blue-500 rounded transition-colors"
              title="Mark Reviewed"
            >
              <Clock className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => onStatusChange('rejected')}
            className="p-1.5 hover:bg-red-500/10 text-slate-500 hover:text-red-500 rounded transition-colors"
            title="Reject"
          >
            <Ban className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
