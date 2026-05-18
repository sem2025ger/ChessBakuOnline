import React from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { FileText, CheckCircle, AlertCircle, Info, Tag } from 'lucide-react';

export const HandoffReportPanel: React.FC = () => {
  const { finalReport } = useAgentNeoStore();

  if (!finalReport) {
    return (
      <div className="card-premium p-8 flex flex-col items-center justify-center text-center opacity-50 border-dashed">
        <FileText className="w-12 h-12 text-slate-700 mb-4" />
        <h3 className="font-bold text-slate-400">No Final Report Generated</h3>
        <p className="text-xs text-slate-600 mt-2 max-w-xs">The report will be available once the workflow reaches the COMPLETED or ESCALATED state.</p>
      </div>
    );
  }

  return (
    <div className="card-premium flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between bg-primary/5">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-bold">Handoff Report</h3>
        </div>
        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
          finalReport.finalStatus === 'completed' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`}>
          {finalReport.finalStatus}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-premium">
        <div>
          <h4 className="text-[10px] font-bold uppercase text-slate-500 mb-2 flex items-center gap-2">
            <Info className="w-3 h-3" />
            Summary
          </h4>
          <p className="text-sm leading-relaxed text-slate-300">{finalReport.summary}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-[10px] font-bold uppercase text-slate-500 mb-2">Artifacts</h4>
            <div className="space-y-1">
              {finalReport.artifacts.map((a, i) => (
                <div key={i} className="text-[11px] font-mono bg-slate-900 p-2 rounded border border-border">
                  <div className="text-primary truncate">{a.path || 'MISSING_PATH'}</div>
                  <div className="text-slate-500 mt-1 italic">{a.intent}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase text-slate-500 mb-2">QA Checks</h4>
            <div className="space-y-1">
              {finalReport.qaChecks.map((c, i) => (
                <div key={i} className="flex items-start gap-2 p-2 bg-slate-900 rounded border border-border">
                  {c.passed ? <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" /> : <AlertCircle className="w-3 h-3 text-red-500 mt-0.5" />}
                  <div>
                    <div className="text-[11px] font-bold text-slate-300">{c.name}</div>
                    {!c.passed && <div className="text-[9px] text-red-400">{c.reason}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {finalReport.usedKnowledge.length > 0 && (
          <div>
            <h4 className="text-[10px] font-bold uppercase text-slate-500 mb-2 flex items-center gap-2">
              <Tag className="w-3 h-3" />
              Verified Knowledge Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {finalReport.usedKnowledge.map((k) => (
                <span key={k.id} className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-[10px] text-slate-300" title={`Assigned to: ${k.assignedAgents.join(', ')}`}>
                  {k.title}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-border flex justify-between items-center text-[10px] text-slate-500 font-mono">
          <span>Agents: {finalReport.agentsInvolved.join(', ')}</span>
          <span>Repairs: {finalReport.repairAttempts}</span>
        </div>
      </div>
    </div>
  );
};
