import React from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { clsx } from 'clsx';
import { CheckCircle2, Clock } from 'lucide-react';

export const WorkflowTimeline: React.FC = () => {
  const { workflowTimeline, workflowState } = useAgentNeoStore();

  const states = [
    'INTAKE', 'KNOWLEDGE_RETRIEVAL', 'ORCHESTRATION',
    'ARCHITECTURE_PLANNING', 'BUILD_SIMULATION', 'QA_VALIDATION',
    'SECURITY_REVIEW', 'REPAIR_PLANNING', 'REBUILD_VALIDATION',
    'FINAL_REPORT', 'COMPLETED'
  ];

  return (
    <div className="card-premium p-6 mb-6">
      <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
        <Clock className="w-4 h-4 text-primary" />
        Workflow Timeline
      </h3>

      <div className="relative flex justify-between">
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-800 z-0" />

        {states.map((state) => {
          const entry = workflowTimeline.find(t => t.state === state);
          const isCurrent = workflowState === state;
          const isPast = workflowTimeline.some(t => t.state === state) && !isCurrent;

          return (
            <div key={state} className="relative z-10 flex flex-col items-center group">
              <div className={clsx(
                "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all",
                isPast ? "bg-primary border-primary text-white" :
                isCurrent ? "bg-slate-900 border-primary text-primary animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]" :
                "bg-slate-900 border-slate-700 text-slate-700"
              )}>
                {isPast ? <CheckCircle2 className="w-5 h-5" /> : <div className="w-2 h-2 rounded-full bg-current" />}
              </div>
              <span className={clsx(
                "text-[8px] font-bold mt-2 text-center absolute -bottom-6 w-16 opacity-0 group-hover:opacity-100 transition-opacity",
                isCurrent || isPast ? "opacity-100 text-slate-300" : "text-slate-600"
              )}>
                {state.replace('_', ' ')}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-6" /> {/* Spacer for labels */}
    </div>
  );
};
