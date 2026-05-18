import { Agent, AgentRunInput, AgentRunOutput, AgentMessage } from './types';
import { KnowledgeItem } from '../knowledge/types';

export const createQAAgent = (): Agent => ({
  id: 'qa-agent',
  name: 'Sentry',
  role: 'qa',
  description: 'Quality assurance and validation specialist.',
  status: 'idle',
  currentTask: null,
  activityLog: [],
  chatHistory: [],
  assignedKnowledgeIds: [],

  run: async (input: AgentRunInput): Promise<AgentRunOutput> => {
    const usedKnowledgeIds = input.relevantKnowledge?.map(k => k.id) || [];
    const artifacts = (input.context?.artifacts as any[]) || [];

    const checks = artifacts.map(a => {
      if (!a.path) {
        return { name: 'Path Validation', passed: false, reason: 'Artifact path is empty.' };
      }
      if (!a.intent) {
        return { name: 'Intent Validation', passed: false, reason: 'Artifact intent is empty.' };
      }
      return { name: 'Path & Intent Validation', passed: true };
    });

    const failed = checks.some(c => !c.passed);

    return {
      agentId: 'qa-agent',
      status: failed ? 'failed' : 'ok',
      summary: failed ? 'QA detected issues in artifacts.' : 'All QA checks passed.',
      result: { checks },
      evidence: [`QA performed ${checks.length} checks. Status: ${failed ? 'FAILED' : 'PASSED'}`],
      usedKnowledgeIds,
    };
  },

  answerChatMessage: async (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]): Promise<AgentMessage> => {
    const usedKnowledgeIds = relevantKnowledge?.map(k => k.id) || [];
    let content = '';

    if (message.toLowerCase().includes('checked') || message.toLowerCase().includes('doing')) {
      content = 'I validate artifact descriptors. I check whether each artifact has a non-empty path and a non-empty intent.';
    } else if (message.toLowerCase().includes('knowledge')) {
      content = usedKnowledgeIds.length > 0
        ? `I am applying these testing standards: ${relevantKnowledge?.map(k => k.title).join(', ')}.`
        : "I am using baseline validation rules for this check.";
    } else {
      content = "QA Sentry standing by. Quality is my priority.";
    }

    return {
      id: crypto.randomUUID(),
      agentId: 'qa-agent',
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      usedKnowledgeIds,
    };
  }
});
