import { HandoffReport } from './types';

export const generateHandoffReport = (
  goal: string,
  agents: string[],
  plan: string[],
  artifacts: any[],
  qaChecks: any[],
  securityWarnings: string[],
  repairSuggestions: string[],
  usedKnowledge: { id: string; title: string; assignedAgents: string[] }[],
  evidenceCount: number,
  repairAttempts: number
): HandoffReport => {
  const finalStatus = qaChecks.every(c => c.passed) ? 'completed' : 'escalated';

  const summary = finalStatus === 'completed'
    ? `Successfully completed the task: "${goal}". All quality and security checks passed after ${repairAttempts} repair attempts.`
    : `Task "${goal}" reached an escalation state. Some issues could not be automatically resolved.`;

  return {
    goal,
    finalStatus,
    repairAttempts,
    agentsInvolved: agents,
    plan,
    artifacts,
    qaChecks,
    securityWarnings,
    repairSuggestions,
    usedKnowledge,
    evidenceCount,
    summary,
  };
};
