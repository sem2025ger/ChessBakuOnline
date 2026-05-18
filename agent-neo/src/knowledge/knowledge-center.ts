import { AgentRole } from '../agents/types';
import { KnowledgeCreateInput, KnowledgeItem, KnowledgeStatus } from './types';
import { validateKnowledge } from './knowledge-validator';

export { validateKnowledge };

export const createKnowledge = (input: KnowledgeCreateInput): KnowledgeItem => {
  const validation = validateKnowledge(input);
  if (!validation.valid) {
    throw new Error(`Invalid knowledge: ${validation.errors.join(', ')}`);
  }

  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    ...input,
    status: 'draft',
    confidence: 0.5,
    createdAt: now,
    updatedAt: now,
    verifiedBy: [],
  };
};

export const updateKnowledgeStatus = (
  item: KnowledgeItem,
  status: KnowledgeStatus
): KnowledgeItem => {
  return {
    ...item,
    status,
    updatedAt: new Date().toISOString(),
  };
};

export const assignKnowledgeToAgentRoles = (
  item: KnowledgeItem,
  roles: AgentRole[]
): KnowledgeItem => {
  return {
    ...item,
    assignedAgentRoles: roles,
    updatedAt: new Date().toISOString(),
  };
};

export const markKnowledgeVerified = (
  item: KnowledgeItem,
  verifiedBy: string
): KnowledgeItem => {
  const newVerifiedBy = [...new Set([...item.verifiedBy, verifiedBy])];
  return {
    ...item,
    status: 'verified',
    verifiedBy: newVerifiedBy,
    updatedAt: new Date().toISOString(),
  };
};
