import { WorkflowState } from './types';

export const getNextState = (currentState: WorkflowState, context: any): WorkflowState => {
  switch (currentState) {
    case 'IDLE':
      return 'INTAKE';
    case 'INTAKE':
      return 'KNOWLEDGE_RETRIEVAL';
    case 'KNOWLEDGE_RETRIEVAL':
      return 'ORCHESTRATION';
    case 'ORCHESTRATION':
      return 'ARCHITECTURE_PLANNING';
    case 'ARCHITECTURE_PLANNING':
      return 'BUILD_SIMULATION';
    case 'BUILD_SIMULATION':
      return 'QA_VALIDATION';
    case 'QA_VALIDATION':
      if (context.qaPassed) return 'SECURITY_REVIEW';
      if (context.repairAttempts < context.maxRepairAttempts) return 'REPAIR_PLANNING';
      return 'ESCALATED';
    case 'REPAIR_PLANNING':
      return 'REBUILD_VALIDATION';
    case 'REBUILD_VALIDATION':
      return 'QA_VALIDATION';
    case 'SECURITY_REVIEW':
      return 'FINAL_REPORT';
    case 'FINAL_REPORT':
      return 'COMPLETED';
    default:
      return currentState;
  }
};
