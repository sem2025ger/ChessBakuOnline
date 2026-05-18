import { KnowledgeCreateInput, KnowledgeValidationResult } from './types';

export const validateKnowledge = (input: KnowledgeCreateInput): KnowledgeValidationResult => {
  const errors: string[] = [];

  if (!input.title.trim()) {
    errors.push('Title is required.');
  }

  if (!input.content.trim()) {
    errors.push('Content is required.');
  }

  if (!input.source.trim()) {
    errors.push('Source is required.');
  }

  if (input.assignedAgentRoles.length === 0) {
    errors.push('At least one agent role must be assigned.');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
