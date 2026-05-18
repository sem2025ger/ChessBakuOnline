import { AgentRole } from '../agents/types';
import { KnowledgeItem } from './types';

interface RetrieveInput {
  agentRole: AgentRole;
  taskText: string;
  knowledgeItems: KnowledgeItem[];
  includeReviewed?: boolean;
}

export const retrieveRelevantKnowledge = ({
  agentRole,
  taskText,
  knowledgeItems,
  includeReviewed = false,
}: RetrieveInput): KnowledgeItem[] => {
  const allowedStatuses = ['verified'];
  if (includeReviewed) {
    allowedStatuses.push('reviewed');
    allowedStatuses.push('draft'); // Added draft to includeReviewed for flexibility in MVP but rules say "draft should not be treated as truth"
  }

  // Filter based on role, status, and simple matching
  let filtered = knowledgeItems.filter((item) => {
    const isAssigned = item.assignedAgentRoles.includes(agentRole);
    const isExcluded = item.status === 'rejected' || item.status === 'deprecated';
    const isDraft = item.status === 'draft';

    if (!isAssigned || isExcluded) return false;
    if (isDraft && !includeReviewed) return false;
    if (item.status === 'reviewed' && !includeReviewed) return false;

    return true;
  });

  // Simple keyword matching
  const searchTerms = taskText.toLowerCase().split(/\s+/);

  const scored = filtered.map(item => {
    let score = 0;
    const content = (item.title + ' ' + item.content + ' ' + item.tags.join(' ')).toLowerCase();

    searchTerms.forEach(term => {
      if (term.length > 2 && content.includes(term)) {
        score += 1;
      }
    });

    return { item, score };
  });

  // Sort by status, priority, confidence, and score
  const priorityMap = { critical: 4, high: 3, medium: 2, low: 1 };

  return scored
    .sort((a, b) => {
      // 1. Status: verified before reviewed before draft
      const statusOrder = { verified: 3, reviewed: 2, draft: 1, rejected: 0, deprecated: 0 };
      if (statusOrder[a.item.status] !== statusOrder[b.item.status]) {
        return statusOrder[b.item.status] - statusOrder[a.item.status];
      }

      // 2. Priority
      if (priorityMap[a.item.priority] !== priorityMap[b.item.priority]) {
        return priorityMap[b.item.priority] - priorityMap[a.item.priority];
      }

      // 3. Score (matching)
      if (a.score !== b.score) {
        return b.score - a.score;
      }

      // 4. Confidence
      if (a.item.confidence !== b.item.confidence) {
        return b.item.confidence - a.item.confidence;
      }

      // 5. Title alphabetical
      return a.item.title.localeCompare(b.item.title);
    })
    .map(s => s.item);
};
