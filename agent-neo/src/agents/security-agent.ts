import { Agent, AgentRunInput, AgentRunOutput, AgentMessage } from './types';
import { KnowledgeItem } from '../knowledge/types';

export const createSecurityAgent = (): Agent => ({
  id: 'security-agent',
  name: 'Shield',
  role: 'security',
  description: 'Security auditor and risk assessment specialist.',
  status: 'idle',
  currentTask: null,
  activityLog: [],
  chatHistory: [],
  assignedKnowledgeIds: [],

  run: async (input: AgentRunInput): Promise<AgentRunOutput> => {
    const usedKnowledgeIds = input.relevantKnowledge?.map(k => k.id) || [];
    const artifacts = (input.context?.artifacts as any[]) || [];

    const forbidden = ['.env', 'node_modules', 'dist', 'coverage'];
    const warnings: string[] = [];

    artifacts.forEach(a => {
      forbidden.forEach(f => {
        if (a.path.includes(f)) {
          warnings.push(`Potential security risk: Artifact path contains restricted name "${f}"`);
        }
      });
    });

    return {
      agentId: 'security-agent',
      status: 'ok',
      summary: warnings.length > 0 ? 'Security scan complete with warnings.' : 'Security scan passed.',
      result: { warnings },
      evidence: [`Security scanned ${artifacts.length} artifacts. Found ${warnings.length} warnings.`],
      usedKnowledgeIds,
    };
  },

  answerChatMessage: async (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]): Promise<AgentMessage> => {
    const usedKnowledgeIds = relevantKnowledge?.map(k => k.id) || [];
    let content = '';

    if (message.toLowerCase().includes('checked') || message.toLowerCase().includes('doing')) {
      content = 'I check for risky paths or unsafe patterns. I flag items like .env, node_modules, dist, and secrets-like names.';
    } else if (message.toLowerCase().includes('knowledge')) {
      content = usedKnowledgeIds.length > 0
        ? `I am guided by these security protocols: ${relevantKnowledge?.map(k => k.title).join(', ')}.`
        : "I am using my standard security heuristics.";
    } else {
      content = "Security Shield active. Scanning for vulnerabilities.";
    }

    return {
      id: crypto.randomUUID(),
      agentId: 'security-agent',
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      usedKnowledgeIds,
    };
  }
});
