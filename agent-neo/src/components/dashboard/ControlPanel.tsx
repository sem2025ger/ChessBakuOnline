import React, { useState } from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { Play, RotateCcw, AlertCircle } from 'lucide-react';

export const ControlPanel: React.FC = () => {
  const { startDemo, resetDemo, isRunning, workflowState, repairAttempts, finalReport } = useAgentNeoStore();
  const [goal, setGoal] = useState('Create a professional landing page for an AI automation agency.');

  const handleStart = () => {
    if (goal.trim()) {
      startDemo(goal);
    }
  };

  return (
    <div className="card-premium p-6 mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Project Goal / Task</label>
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            disabled={isRunning}
            className="w-full bg-slate-900 border border-border rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 min-h-[80px] resize-none"
            placeholder="Describe the task for Agent Neo..."
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={handleStart}
            disabled={isRunning || !goal.trim()}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 h-[46px] bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all disabled:opacity-50 shadow-lg shadow-primary/20"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Demo
          </button>
          <button
            onClick={resetDemo}
            disabled={isRunning}
            className="flex items-center justify-center w-[46px] h-[46px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all border border-border"
            title="Reset Demo"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Status</span>
          <span className="text-sm font-bold text-slate-200 mt-1">{workflowState.replace('_', ' ')}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Repairs</span>
          <span className="text-sm font-bold text-slate-200 mt-1">{repairAttempts} attempts</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Final Outcome</span>
          <span className={clsx(
            "text-sm font-bold mt-1",
            finalReport?.finalStatus === 'completed' ? "text-green-500" :
            finalReport?.finalStatus === 'escalated' ? "text-red-500" : "text-slate-500"
          )}>
            {finalReport ? finalReport.finalStatus.toUpperCase() : 'PENDING'}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Evidence</span>
          <span className="text-sm font-bold text-slate-200 mt-1">{finalReport?.evidenceCount || 0} nodes</span>
        </div>
      </div>
    </div>
  );
};

function clsx(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
