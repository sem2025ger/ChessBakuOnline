import { Agent, AgentRunInput, AgentRunOutput, AgentMessage } from './types';
import { KnowledgeItem } from '../knowledge/types';

export const createBuilderAgent = (): Agent => ({
  id: 'builder-agent',
  name: 'Forge',
  role: 'builder',
  description: 'Implementation specialist and artifact creator.',
  status: 'idle',
  currentTask: null,
  activityLog: [],
  chatHistory: [],
  assignedKnowledgeIds: [],

  run: async (input: AgentRunInput): Promise<AgentRunOutput> => {
    const usedKnowledgeIds = input.relevantKnowledge?.map(k => k.id) || [];

    // Check if we are in repair mode
    const isRepair = input.context?.repairMode === true;

    const artifacts = isRepair
      ? [
          { path: 'artifacts/hero-section.md', intent: 'Hero section for AI automation agency' }
        ]
      : [
          { path: '', intent: 'Hero section for AI automation agency' }
        ];

    return {
      agentId: 'builder-agent',
      status: 'ok',
      summary: isRepair ? 'Re-built artifacts with fixes.' : 'Generated initial artifact descriptors.',
      result: { artifacts },
      evidence: [isRepair ? 'Builder applied repair suggestions.' : 'Builder created 1 initial artifact.'],
      usedKnowledgeIds,
    };
  },

  answerChatMessage: async (message: string, context?: Record<string, unknown>, relevantKnowledge?: KnowledgeItem[]): Promise<AgentMessage> => {
    const usedKnowledgeIds = relevantKnowledge?.map(k => k.id) || [];
    let content = '';

    if (message.toLowerCase().includes('doing') || message.toLowerCase().includes('task')) {
      content = 'I create deterministic artifact descriptors and simulate implementation work based on the Architect\'s plan.';
    } else if (message.toLowerCase().includes('knowledge')) {
      content = usedKnowledgeIds.length > 0
        ? `I am following these implementation guidelines: ${relevantKnowledge?.map(k => k.title).join(', ')}.`
        : "I'm using standard coding practices to generate these artifacts.";
    } else {
      content = "Forge here. Ready to build according to specifications.";
    }

    return {
      id: crypto.randomUUID(),
      agentId: 'builder-agent',
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      usedKnowledgeIds,
    };
  }
});
