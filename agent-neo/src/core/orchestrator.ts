import { createOrchestratorAgent } from '../agents/orchestrator-agent';
import { createArchitectAgent } from '../agents/architect-agent';
import { createBuilderAgent } from '../agents/builder-agent';
import { createQAAgent } from '../agents/qa-agent';
import { createSecurityAgent } from '../agents/security-agent';
import { createRepairAgent } from '../agents/repair-agent';
import { createReporterAgent } from '../agents/reporter-agent';

export const orchestrator = createOrchestratorAgent();
export const architect = createArchitectAgent();
export const builder = createBuilderAgent();
export const qa = createQAAgent();
export const security = createSecurityAgent();
export const repair = createRepairAgent();
export const reporter = createReporterAgent();
