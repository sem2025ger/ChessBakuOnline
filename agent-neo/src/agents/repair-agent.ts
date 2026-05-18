import { Agent, AgentRunInput, AgentRunOutput, AgentMessage } from './types';
import { KnowledgeItem } from '../knowledge/types';

export const createRepairAgent = (): Agent => ({
  id: 'repair-agent',
  name: 'Mender',
  role: 'repair',
  description: 'Self-healing and error correction specialist.',
  status: 'idle',
  currentTask: null,
  activityLog: [],
  chatHistory: [],
  assignedKnowledgeIds: [],

  run: async (input: AgentRunInput): Promise<AgentRunOutput> => {
    const usedKnowledgeIds = input.relevantKnowledge?.map(k => k.id) || [];
    const checks = (input.context?.checks as any[]) || [];

    const suggestions: string[] = [];
    checks.forEach(c => {
      if (!c.passed) {
        if (c.name === 'Path Validation') {
          suggestions.push('Provide a non-empty artifact path.');
        } else {
          suggestions.push(`Fix issue: ${c.reason}`);
        }
      }
    });

    return {
      agentId: 'repair-agent',
      status: 'ok',
      summary: suggestions.length > 0 ? 'Proposed repair suggestions.' : 'No repairs needed.',
      result: { suggestions },
      evidence: [`Repair agent analyzed ${checks.length} checks and found ${suggestions.length} issues to fix.`],
      usedKnowledgeIds,
    };
  },

  answerChatMessage: async (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]): Promise<AgentMessage> => {
    const usedKnowledgeIds = relevantKnowledge?.map(k => k.id) || [];
    let content = '';

    if (message.toLowerCase().includes('fix') || message.toLowerCase().includes('doing')) {
      content = 'I reviewed failed checks and proposed deterministic repair suggestions. In this demo, I suggested adding a non-empty artifact path.';
    } else if (message.toLowerCase().includes('knowledge')) {
      content = usedKnowledgeIds.length > 0
        ? `I am using these repair strategies: ${relevantKnowledge?.map(k => k.title).join(', ')}.`
        : "I'm using general troubleshooting patterns to suggest fixes.";
    } else {
      content = "Mender here. Ready to heal the system.";
    }

    return {
      id: crypto.randomUUID(),
      agentId: 'repair-agent',
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      usedKnowledgeIds,
    };
  }
});
