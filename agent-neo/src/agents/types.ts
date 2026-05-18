import { KnowledgeItem } from '../knowledge/types';

export type AgentRole =
  | 'orchestrator'
  | 'architect'
  | 'builder'
  | 'qa'
  | 'security'
  | 'repair'
  | 'reporter';

export type AgentStatus =
  | 'idle'
  | 'assigned'
  | 'running'
  | 'completed'
  | 'failed';

export interface AgentMessage {
  id: string;
  agentId: string;
  sender: 'user' | 'agent' | 'system';
  content: string;
  timestamp: string;
  usedKnowledgeIds?: string[];
}

export interface AgentActivity {
  id: string;
  agentId: string;
  event: string;
  details: string;
  timestamp: string;
  usedKnowledgeIds?: string[];
}

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  description: string;
  status: AgentStatus;
  currentTask: string | null;
  activityLog: AgentActivity[];
  chatHistory: AgentMessage[];
  assignedKnowledgeIds: string[];
  run: (input: AgentRunInput) => Promise<AgentRunOutput>;
  answerChatMessage: (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]) => Promise<AgentMessage>;
}

export interface AgentRunInput {
  taskId: string;
  goal: string;
  context?: Record<string, unknown>;
  relevantKnowledge?: KnowledgeItem[];
}

export interface AgentRunOutput {
  agentId: string;
  status: 'ok' | 'failed';
  summary: string;
  result: Record<string, unknown>;
  evidence: string[];
  usedKnowledgeIds: string[];
}
