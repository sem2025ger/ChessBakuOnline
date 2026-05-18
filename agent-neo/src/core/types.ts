export type WorkflowState =
  | 'IDLE'
  | 'INTAKE'
  | 'KNOWLEDGE_RETRIEVAL'
  | 'ORCHESTRATION'
  | 'ARCHITECTURE_PLANNING'
  | 'BUILD_SIMULATION'
  | 'QA_VALIDATION'
  | 'SECURITY_REVIEW'
  | 'REPAIR_PLANNING'
  | 'REBUILD_VALIDATION'
  | 'FINAL_REPORT'
  | 'COMPLETED'
  | 'ESCALATED';

export interface EvidenceEntry {
  id: string;
  timestamp: string;
  type: string;
  agentId?: string;
  message: string;
  metadata?: Record<string, unknown>;
  usedKnowledgeIds?: string[];
}

export interface HandoffReport {
  goal: string;
  finalStatus: 'completed' | 'escalated';
  repairAttempts: number;
  agentsInvolved: string[];
  plan: string[];
  artifacts: { path: string; intent: string }[];
  qaChecks: { name: string; passed: boolean; reason?: string }[];
  securityWarnings: string[];
  repairSuggestions: string[];
  usedKnowledge: { id: string; title: string; assignedAgents: string[] }[];
  evidenceCount: number;
  summary: string;
}
