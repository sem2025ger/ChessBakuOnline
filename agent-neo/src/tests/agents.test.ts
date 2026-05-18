import { describe, it, expect } from 'vitest';
import { createAgentRegistry } from '../agents/agent-registry';

describe('Agent Registry', () => {
  it('should have all 7 agents with required properties', () => {
    const agents = createAgentRegistry();
    expect(agents).toHaveLength(7);

    const roles = agents.map(a => a.role);
    expect(roles).toContain('orchestrator');
    expect(roles).toContain('architect');
    expect(roles).toContain('builder');
    expect(roles).toContain('qa');
    expect(roles).toContain('security');
    expect(roles).toContain('repair');
    expect(roles).toContain('reporter');

    agents.forEach(agent => {
      expect(agent.id).toBeDefined();
      expect(agent.name).toBeDefined();
      expect(agent.description).toBeDefined();
      expect(agent.status).toBe('idle');
    });
  });
});
