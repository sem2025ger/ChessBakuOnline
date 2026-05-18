import { Agent, AgentRunInput, AgentRunOutput, AgentMessage } from './types';
import { KnowledgeItem } from '../knowledge/types';

export const createOrchestratorAgent = (): Agent => ({
  id: 'orchestrator-agent',
  name: 'Neo',
  role: 'orchestrator',
  description: 'Main coordinator and task assigner.',
  status: 'idle',
  currentTask: null,
  activityLog: [],
  chatHistory: [],
  assignedKnowledgeIds: [],

  run: async (input: AgentRunInput): Promise<AgentRunOutput> => {
    const usedKnowledgeIds = input.relevantKnowledge?.map(k => k.id) || [];
    return {
      agentId: 'orchestrator-agent',
      status: 'ok',
      summary: `Coordinating task: ${input.goal}`,
      result: { goal: input.goal },
      evidence: [`Orchestrator analyzed goal: ${input.goal}`],
      usedKnowledgeIds,
    };
  },

  answerChatMessage: async (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]): Promise<AgentMessage> => {
    const usedKnowledgeIds = relevantKnowledge?.map(k => k.id) || [];
    let content = '';

    if (message.toLowerCase().includes('status')) {
      content = `Current workflow state is ${context?.workflowState || 'unknown'}. I am monitoring the specialists.`;
    } else if (message.toLowerCase().includes('knowledge')) {
      content = usedKnowledgeIds.length > 0
        ? `I am using ${usedKnowledgeIds.length} knowledge items to guide my coordination.`
        : "I don't have specific knowledge assigned for this query, but I'm using my base coordination protocols.";
    } else {
      content = `I am the Orchestrator. I ensure the team stays on track to achieve: ${context?.goal || 'the goal'}.`;
    }

    return {
      id: crypto.randomUUID(),
      agentId: 'orchestrator-agent',
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      usedKnowledgeIds,
    };
  }
});
