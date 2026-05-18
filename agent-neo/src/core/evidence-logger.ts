import { EvidenceEntry } from './types';

export const createEvidence = (
  type: string,
  message: string,
  agentId?: string,
  metadata?: Record<string, unknown>,
  usedKnowledgeIds?: string[]
): EvidenceEntry => {
  return {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    type,
    agentId,
    message,
    metadata,
    usedKnowledgeIds,
  };
};
