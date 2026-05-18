import { Agent } from './types';
import { createOrchestratorAgent } from './orchestrator-agent';
import { createArchitectAgent } from './architect-agent';
import { createBuilderAgent } from './builder-agent';
import { createQAAgent } from './qa-agent';
import { createSecurityAgent } from './security-agent';
import { createRepairAgent } from './repair-agent';
import { createReporterAgent } from './reporter-agent';

export const createAgentRegistry = (): Agent[] => {
  return [
    createOrchestratorAgent(),
    createArchitectAgent(),
    createBuilderAgent(),
    createQAAgent(),
    createSecurityAgent(),
    createRepairAgent(),
    createReporterAgent(),
  ];
};
