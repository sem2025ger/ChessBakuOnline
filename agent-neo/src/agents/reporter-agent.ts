import { Agent, AgentRunInput, AgentRunOutput, AgentMessage } from './types';
import { KnowledgeItem } from '../knowledge/types';

export const createReporterAgent = (): Agent => ({
  id: 'reporter-agent',
  name: 'Chronicle',
  role: 'reporter',
  description: 'Handoff report and summary specialist.',
  status: 'idle',
  currentTask: null,
  activityLog: [],
  chatHistory: [],
  assignedKnowledgeIds: [],

  run: async (input: AgentRunInput): Promise<AgentRunOutput> => {
    const usedKnowledgeIds = input.relevantKnowledge?.map(k => k.id) || [];
    return {
      agentId: 'reporter-agent',
      status: 'ok',
      summary: 'Generated final handoff report.',
      result: {
        summary: `The project "${input.goal}" was successfully processed. ${input.context?.repairAttempts || 0} repairs were made.`
      },
      evidence: ['Reporter summarized all workflow activities into the final report.'],
      usedKnowledgeIds,
    };
  },

  answerChatMessage: async (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]): Promise<AgentMessage> => {
    const usedKnowledgeIds = relevantKnowledge?.map(k => k.id) || [];
    let content = '';

    if (message.toLowerCase().includes('doing') || message.toLowerCase().includes('task')) {
      content = 'I create the final handoff report, summarizing the plan, checks, repair attempts, warnings, and used knowledge.';
    } else if (message.toLowerCase().includes('knowledge')) {
      content = usedKnowledgeIds.length > 0
        ? `I am using these reporting standards: ${relevantKnowledge?.map(k => k.title).join(', ')}.`
        : "I'm using a standard professional report format.";
    } else {
      content = "I am Chronicle. I ensure all work is documented and auditable.";
    }

    return {
      id: crypto.randomUUID(),
      agentId: 'reporter-agent',
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      usedKnowledgeIds,
    };
  }
});
