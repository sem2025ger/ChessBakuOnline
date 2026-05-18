import { describe, it, expect } from 'vitest';
import { createKnowledge, validateKnowledge } from '../knowledge/knowledge-center';
import { retrieveRelevantKnowledge } from '../knowledge/knowledge-retrieval';

describe('Knowledge Center', () => {
  it('should validate knowledge input', () => {
    const invalid = validateKnowledge({ title: '', content: '', source: '', sourceType: 'manual', tags: [], assignedAgentRoles: [], priority: 'low' });
    expect(invalid.valid).toBe(false);
    expect(invalid.errors).toHaveLength(4);
  });

  it('should create knowledge and retrieve it', () => {
    const k = createKnowledge({
      title: 'React Best Practices',
      content: 'Use functional components.',
      source: 'Docs',
      sourceType: 'documentation',
      tags: ['react'],
      assignedAgentRoles: ['builder'],
      priority: 'high'
    });

    expect(k.status).toBe('draft');

    const retrieved = retrieveRelevantKnowledge({
      agentRole: 'builder',
      taskText: 'building react app',
      knowledgeItems: [k],
      includeReviewed: true
    });

    expect(retrieved).toHaveLength(1);
    expect(retrieved[0].title).toBe('React Best Practices');
  });

  it('should exclude rejected knowledge', () => {
    const k = createKnowledge({
      title: 'Old Rule',
      content: 'Do not use this',
      source: 'Old Docs',
      sourceType: 'documentation',
      tags: [],
      assignedAgentRoles: ['builder'],
      priority: 'low'
    });
    k.status = 'rejected';

    const retrieved = retrieveRelevantKnowledge({
      agentRole: 'builder',
      taskText: 'something',
      knowledgeItems: [k],
      includeReviewed: true
    });

    expect(retrieved).toHaveLength(0);
  });
});
