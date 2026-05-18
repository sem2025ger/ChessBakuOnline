import React from 'react';
import { ControlPanel } from './ControlPanel';
import { AgentGrid } from './AgentGrid';
import { WorkflowTimeline } from './WorkflowTimeline';
import { EvidenceLog } from './EvidenceLog';
import { HandoffReportPanel } from './HandoffReportPanel';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <ControlPanel />
          <AgentGrid />
          <WorkflowTimeline />
        </div>
        <div className="w-full lg:w-96 space-y-6">
          <HandoffReportPanel />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <EvidenceLog />
      </div>
    </div>
  );
};
