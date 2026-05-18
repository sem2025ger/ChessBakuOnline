import { create } from 'zustand';
import { Agent, AgentRole, createAgentRegistry, AgentMessage, AgentActivity } from '../agents';
import { WorkflowState, EvidenceEntry, HandoffReport } from '../core/types';
import { KnowledgeItem, KnowledgeCreateInput, KnowledgeStatus, KnowledgeUsage } from '../knowledge/types';
import { createKnowledge, updateKnowledgeStatus, assignKnowledgeToAgentRoles, markKnowledgeVerified } from '../knowledge/knowledge-center';
import { retrieveRelevantKnowledge } from '../knowledge/knowledge-retrieval';
import { createEvidence } from '../core/evidence-logger';
import { getNextState } from '../core/state-machine';
import { generateHandoffReport } from '../core/handoff-report';

interface AgentNeoState {
  // Agents
  agents: Agent[];
  selectedAgentId: string | null;

  // Workflow
  workflowState: WorkflowState;
  workflowTimeline: { state: WorkflowState; timestamp: string }[];
  evidenceLog: EvidenceEntry[];
  repairAttempts: number;
  projectGoal: string;
  isRunning: boolean;
  finalReport: HandoffReport | null;

  // Knowledge
  knowledgeItems: KnowledgeItem[];
  selectedKnowledgeId: string | null;
  knowledgeUsageLog: KnowledgeUsage[];

  // Actions
  selectAgent: (agentId: string) => void;
  sendMessageToAgent: (agentId: string, content: string) => Promise<void>;
  startDemo: (goal: string) => Promise<void>;
  resetDemo: () => void;

  // Knowledge Actions
  addKnowledge: (input: KnowledgeCreateInput) => void;
  updateKStatus: (id: string, status: KnowledgeStatus) => void;
  assignKToRoles: (id: string, roles: AgentRole[]) => void;
  verifyKnowledge: (id: string, verifier: string) => void;
  logKnowledgeUsage: (usage: KnowledgeUsage) => void;
}

export const useAgentNeoStore = create<AgentNeoState>((set, get) => ({
  agents: createAgentRegistry(),
  selectedAgentId: 'orchestrator-agent',
  workflowState: 'IDLE',
  workflowTimeline: [],
  evidenceLog: [],
  repairAttempts: 0,
  projectGoal: '',
  isRunning: false,
  finalReport: null,
  knowledgeItems: [],
  selectedKnowledgeId: null,
  knowledgeUsageLog: [],

  selectAgent: (agentId) => set({ selectedAgentId: agentId }),

  sendMessageToAgent: async (agentId, content) => {
    const { agents, knowledgeItems, projectGoal, workflowState } = get();
    const agent = agents.find(a => a.id === agentId);
    if (!agent) return;

    const userMsg: AgentMessage = {
      id: crypto.randomUUID(),
      agentId,
      sender: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    set(state => ({
      agents: state.agents.map(a => a.id === agentId ? { ...a, chatHistory: [...a.chatHistory, userMsg] } : a),
      evidenceLog: [...state.evidenceLog, createEvidence('USER_CHAT', `User messaged ${agent.name}: "${content}"`, agentId)]
    }));

    // Deterministic response
    const relevantK = retrieveRelevantKnowledge({
      agentRole: agent.role,
      taskText: content,
      knowledgeItems,
      includeReviewed: true
    });

    const response = await agent.answerChatMessage(content, { goal: projectGoal, workflowState }, relevantK);

    if (response.usedKnowledgeIds?.length) {
      response.usedKnowledgeIds.forEach(kid => {
        get().logKnowledgeUsage({
          knowledgeId: kid,
          agentId,
          reason: 'Chat response contextual help',
          timestamp: new Date().toISOString()
        });
      });
    }

    set(state => ({
      agents: state.agents.map(a => a.id === agentId ? { ...a, chatHistory: [...a.chatHistory, response] } : a)
    }));
  },

  logKnowledgeUsage: (usage: KnowledgeUsage) => {
    set(state => ({
      knowledgeUsageLog: [...state.knowledgeUsageLog, usage]
    }));
  },

  startDemo: async (goal) => {
    if (get().isRunning) return;
    set({ isRunning: true, projectGoal: goal, repairAttempts: 0, finalReport: null, evidenceLog: [], workflowTimeline: [] });

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    const updateWorkflowState = (state: WorkflowState) => {
      const timelineEntry = { state, timestamp: new Date().toISOString() };
      set(s => ({
        workflowState: state,
        workflowTimeline: [...s.workflowTimeline, timelineEntry],
        evidenceLog: [...s.evidenceLog, createEvidence('STATE_CHANGE', `Workflow state changed to ${state}`)]
      }));
    };

    let context: any = { goal, repairAttempts: 0, maxRepairAttempts: 1 };
    let currentState: WorkflowState = 'IDLE';

    while (currentState !== 'COMPLETED' && currentState !== 'ESCALATED') {
      currentState = getNextState(currentState, context);
      updateWorkflowState(currentState);
      await delay(50); // Faster for testing if needed, or keep it slow? I'll use small delay.

      const { agents, knowledgeItems } = get();

      // Specialist execution based on state
      if (currentState === 'INTAKE') {
        // Just moving on
      } else if (currentState === 'KNOWLEDGE_RETRIEVAL') {
        const agentsToRetrieve: AgentRole[] = ['orchestrator', 'architect', 'builder', 'qa', 'security', 'repair', 'reporter'];
        agentsToRetrieve.forEach(role => {
          const relevant = retrieveRelevantKnowledge({ agentRole: role, taskText: goal, knowledgeItems });
          if (relevant.length > 0) {
            set(state => ({
              evidenceLog: [...state.evidenceLog, createEvidence('KNOWLEDGE_RETRIEVED', `Retrieved ${relevant.length} items for ${role}`, undefined, { role, count: relevant.length })]
            }));
          }
        });
      } else if (currentState === 'ORCHESTRATION') {
        const orch = agents.find(a => a.role === 'orchestrator')!;
        const relevantK = retrieveRelevantKnowledge({ agentRole: 'orchestrator', taskText: goal, knowledgeItems });
        const output = await orch.run({ taskId: '1', goal, relevantKnowledge: relevantK });

        set(state => ({
          agents: state.agents.map(a => a.role === 'orchestrator' ? { ...a, status: 'completed', currentTask: 'Coordinating' } : a),
          evidenceLog: [...state.evidenceLog, ...output.evidence.map(e => createEvidence('AGENT_ACTION', e, orch.id, {}, output.usedKnowledgeIds))]
        }));
      } else if (currentState === 'ARCHITECTURE_PLANNING') {
        const arch = agents.find(a => a.role === 'architect')!;
        const relevantK = retrieveRelevantKnowledge({ agentRole: 'architect', taskText: goal, knowledgeItems });
        const output = await arch.run({ taskId: '2', goal, relevantKnowledge: relevantK });
        context.plan = output.result.plan;

        set(state => ({
          agents: state.agents.map(a => a.role === 'architect' ? { ...a, status: 'completed', currentTask: 'Planning' } : a),
          evidenceLog: [...state.evidenceLog, ...output.evidence.map(e => createEvidence('AGENT_ACTION', e, arch.id, {}, output.usedKnowledgeIds))]
        }));
      } else if (currentState === 'BUILD_SIMULATION' || currentState === 'REBUILD_VALIDATION') {
        const builder = agents.find(a => a.role === 'builder')!;
        const relevantK = retrieveRelevantKnowledge({ agentRole: 'builder', taskText: goal, knowledgeItems });
        const output = await builder.run({
          taskId: '3',
          goal,
          context: { repairMode: currentState === 'REBUILD_VALIDATION' },
          relevantKnowledge: relevantK
        });
        context.artifacts = output.result.artifacts;

        set(state => ({
          agents: state.agents.map(a => a.role === 'builder' ? { ...a, status: 'completed', currentTask: 'Building' } : a),
          evidenceLog: [...state.evidenceLog, ...output.evidence.map(e => createEvidence('AGENT_ACTION', e, builder.id, {}, output.usedKnowledgeIds))]
        }));
      } else if (currentState === 'QA_VALIDATION') {
        const qa = agents.find(a => a.role === 'qa')!;
        const relevantK = retrieveRelevantKnowledge({ agentRole: 'qa', taskText: goal, knowledgeItems });
        const output = await qa.run({
          taskId: '4',
          goal,
          context: { artifacts: context.artifacts },
          relevantKnowledge: relevantK
        });
        context.checks = output.result.checks;
        context.qaPassed = output.status === 'ok';

        set(state => ({
          agents: state.agents.map(a => a.role === 'qa' ? { ...a, status: output.status === 'ok' ? 'completed' : 'failed', currentTask: 'Validating' } : a),
          evidenceLog: [...state.evidenceLog, ...output.evidence.map(e => createEvidence('AGENT_ACTION', e, qa.id, {}, output.usedKnowledgeIds))]
        }));
      } else if (currentState === 'REPAIR_PLANNING') {
        const repair = agents.find(a => a.role === 'repair')!;
        const relevantK = retrieveRelevantKnowledge({ agentRole: 'repair', taskText: goal, knowledgeItems });
        const output = await repair.run({
          taskId: '5',
          goal,
          context: { checks: context.checks },
          relevantKnowledge: relevantK
        });
        context.repairSuggestions = output.result.suggestions;
        context.repairAttempts++;
        set({ repairAttempts: context.repairAttempts });

        set(state => ({
          agents: state.agents.map(a => a.role === 'repair' ? { ...a, status: 'completed', currentTask: 'Repairing' } : a),
          evidenceLog: [...state.evidenceLog, ...output.evidence.map(e => createEvidence('AGENT_ACTION', e, repair.id, {}, output.usedKnowledgeIds))]
        }));
      } else if (currentState === 'SECURITY_REVIEW') {
        const sec = agents.find(a => a.role === 'security')!;
        const relevantK = retrieveRelevantKnowledge({ agentRole: 'security', taskText: goal, knowledgeItems });
        const output = await sec.run({
          taskId: '6',
          goal,
          context: { artifacts: context.artifacts },
          relevantKnowledge: relevantK
        });
        context.securityWarnings = output.result.warnings;

        set(state => ({
          agents: state.agents.map(a => a.role === 'security' ? { ...a, status: 'completed', currentTask: 'Auditing' } : a),
          evidenceLog: [...state.evidenceLog, ...output.evidence.map(e => createEvidence('AGENT_ACTION', e, sec.id, {}, output.usedKnowledgeIds))]
        }));
      } else if (currentState === 'FINAL_REPORT') {
        const reporter = agents.find(a => a.role === 'reporter')!;
        const relevantK = retrieveRelevantKnowledge({ agentRole: 'reporter', taskText: goal, knowledgeItems });
        const output = await reporter.run({ taskId: '7', goal, relevantKnowledge: relevantK });

        // Compile all used knowledge titles for the report
        const allUsedKIds = new Set<string>();
        get().evidenceLog.forEach(ev => ev.usedKnowledgeIds?.forEach(id => allUsedKIds.add(id)));
        const usedKItems = get().knowledgeItems
          .filter(k => allUsedKIds.has(k.id))
          .map(k => ({ id: k.id, title: k.title, assignedAgents: k.assignedAgentRoles }));

        const report = generateHandoffReport(
          goal,
          get().agents.map(a => a.name),
          context.plan || [],
          context.artifacts || [],
          context.checks || [],
          context.securityWarnings || [],
          context.repairSuggestions || [],
          usedKItems,
          get().evidenceLog.length,
          context.repairAttempts
        );

        set({
          finalReport: report,
          agents: get().agents.map(a => a.role === 'reporter' ? { ...a, status: 'completed', currentTask: 'Reporting' } : a),
          evidenceLog: [...get().evidenceLog, ...output.evidence.map(e => createEvidence('AGENT_ACTION', e, reporter.id, {}, output.usedKnowledgeIds))]
        });
      }
    }

    set({ isRunning: false });
  },

  resetDemo: () => set({
    workflowState: 'IDLE',
    workflowTimeline: [],
    evidenceLog: [],
    repairAttempts: 0,
    projectGoal: '',
    isRunning: false,
    finalReport: null,
    agents: createAgentRegistry(),
  }),

  addKnowledge: (input) => {
    const k = createKnowledge(input);
    set(state => ({
      knowledgeItems: [...state.knowledgeItems, k],
      evidenceLog: [...state.evidenceLog, createEvidence('KNOWLEDGE_CREATED', `New knowledge added: ${k.title}`)]
    }));
  },

  updateKStatus: (id, status) => {
    set(state => ({
      knowledgeItems: state.knowledgeItems.map(k => k.id === id ? updateKnowledgeStatus(k, status) : k),
      evidenceLog: [...state.evidenceLog, createEvidence('KNOWLEDGE_UPDATED', `Knowledge status changed to ${status}`, undefined, { id })]
    }));
  },

  assignKToRoles: (id, roles) => {
    set(state => ({
      knowledgeItems: state.knowledgeItems.map(k => k.id === id ? assignKnowledgeToAgentRoles(k, roles) : k)
    }));
  },

  verifyKnowledge: (id, verifier) => {
    set(state => ({
      knowledgeItems: state.knowledgeItems.map(k => k.id === id ? markKnowledgeVerified(k, verifier) : k),
      evidenceLog: [...state.evidenceLog, createEvidence('KNOWLEDGE_VERIFIED', `Knowledge verified by ${verifier}`, undefined, { id })]
    }));
  }
}));
