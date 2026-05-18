import { AgentRole } from '../agents/types';

export type KnowledgeStatus =
  | 'draft'
  | 'reviewed'
  | 'verified'
  | 'rejected'
  | 'deprecated';

export type KnowledgePriority =
  | 'low'
  | 'medium'
  | 'high'
  | 'critical';

export type KnowledgeSourceType =
  | 'manual'
  | 'documentation'
  | 'article'
  | 'project-experience'
  | 'error-fix'
  | 'user-rule'
  | 'lesson-learned';

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  source: string;
  sourceType: KnowledgeSourceType;
  tags: string[];
  assignedAgentRoles: AgentRole[];
  status: KnowledgeStatus;
  priority: KnowledgePriority;
  confidence: number;
  createdAt: string;
  updatedAt: string;
  verifiedBy: string[];
}

export interface KnowledgeUsage {
  knowledgeId: string;
  agentId: string;
  taskId?: string;
  reason: string;
  timestamp: string;
}

export interface KnowledgeCreateInput {
  title: string;
  content: string;
  source: string;
  sourceType: KnowledgeSourceType;
  tags: string[];
  assignedAgentRoles: AgentRole[];
  priority: KnowledgePriority;
}

export interface KnowledgeValidationResult {
  valid: boolean;
  errors: string[];
}
