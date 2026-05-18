import { describe, it, expect, beforeEach } from 'vitest';
import { useAgentNeoStore } from '../store/useAgentNeoStore';

describe('Store & Orchestrator Workflow', () => {
  beforeEach(() => {
    useAgentNeoStore.getState().resetDemo();
  });

  it('should run full demo successfully', async () => {
    const store = useAgentNeoStore.getState();
    // Reduced delays for testing if possible, but store has fixed delays
    // We can increase timeout
    await store.startDemo('Create a landing page');

    const finalState = useAgentNeoStore.getState();
    expect(finalState.workflowState).toBe('COMPLETED');
    expect(finalState.repairAttempts).toBe(1);
    expect(finalState.finalReport).not.toBeNull();
    expect(finalState.evidenceLog.length).toBeGreaterThan(0);
  }, 15000); // Increased timeout to 15s

  it('should handle chat responses', async () => {
    const store = useAgentNeoStore.getState();
    await store.sendMessageToAgent('architect-agent', 'What are you doing?');

    const agents = useAgentNeoStore.getState().agents;
    const architect = agents.find(a => a.id === 'architect-agent')!;
    expect(architect.chatHistory.length).toBe(2); // User + Agent
    expect(architect.chatHistory[1].content).toContain('technical plan');
  });
});
