import { Agent, AgentRunInput, AgentRunOutput, AgentMessage } from './types';
import { KnowledgeItem } from '../knowledge/types';

export const createArchitectAgent = (): Agent => ({
  id: 'architect-agent',
  name: 'Atlas',
  role: 'architect',
  description: 'Technical planner and system architect.',
  status: 'idle',
  currentTask: null,
  activityLog: [],
  chatHistory: [],
  assignedKnowledgeIds: [],

  run: async (input: AgentRunInput): Promise<AgentRunOutput> => {
    const usedKnowledgeIds = input.relevantKnowledge?.map(k => k.id) || [];
    return {
      agentId: 'architect-agent',
      status: 'ok',
      summary: 'Created technical plan with required modules.',
      result: {
        plan: [
          'Define project structure',
          'Identify core components',
          'Establish data flow'
        ]
      },
      evidence: ['Architect decomposed goal into 3 main phases.'],
      usedKnowledgeIds,
    };
  },

  answerChatMessage: async (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]): Promise<AgentMessage> => {
    const usedKnowledgeIds = relevantKnowledge?.map(k => k.id) || [];
    let content = '';

    if (message.toLowerCase().includes('doing') || message.toLowerCase().includes('task')) {
      content = 'I am responsible for decomposing the goal into a technical plan. I use assigned architecture knowledge from the Knowledge Center when available.';
    } else if (message.toLowerCase().includes('knowledge')) {
      content = usedKnowledgeIds.length > 0
        ? `I am applying these architectural principles: ${relevantKnowledge?.map(k => k.title).join(', ')}.`
        : "I am using standard architectural patterns for this plan.";
    } else {
      content = "As the Architect, I ensure the system design is robust and scalable.";
    }

    return {
      id: crypto.randomUUID(),
      agentId: 'architect-agent',
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      usedKnowledgeIds,
    };
  }
});
