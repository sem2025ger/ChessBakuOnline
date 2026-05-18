import { describe, it, expect } from 'vitest';
import { createArchitectAgent } from '../agents/architect-agent';
import { createBuilderAgent } from '../agents/builder-agent';
import { createQAAgent } from '../agents/qa-agent';
import { createSecurityAgent } from '../agents/security-agent';
import { createRepairAgent } from '../agents/repair-agent';

describe('Agent Logic', () => {
  it('Architect should create a plan', async () => {
    const agent = createArchitectAgent();
    const output = await agent.run({ taskId: 't1', goal: 'Test Goal' });
    expect(output.status).toBe('ok');
    expect(output.result.plan).toBeInstanceOf(Array);
  });

  it('Builder should create artifacts', async () => {
    const agent = createBuilderAgent();
    const output = await agent.run({ taskId: 't2', goal: 'Test Goal' });
    expect(output.status).toBe('ok');
    expect(output.result.artifacts).toBeInstanceOf(Array);
  });

  it('QA should detect empty path', async () => {
    const agent = createQAAgent();
    const output = await agent.run({
      taskId: 't3',
      goal: 'Test Goal',
      context: { artifacts: [{ path: '', intent: 'fail' }] }
    });
    expect(output.status).toBe('failed');
    expect((output.result.checks as any)[0].passed).toBe(false);
  });

  it('Security should detect forbidden paths', async () => {
    const agent = createSecurityAgent();
    const output = await agent.run({
      taskId: 't4',
      goal: 'Test Goal',
      context: { artifacts: [{ path: '.env', intent: 'danger' }] }
    });
    expect((output.result.warnings as any).length).toBeGreaterThan(0);
  });

  it('Repair should suggest fixes', async () => {
    const agent = createRepairAgent();
    const output = await agent.run({
      taskId: 't5',
      goal: 'Test Goal',
      context: { checks: [{ name: 'Path Validation', passed: false }] }
    });
    expect((output.result.suggestions as any)).toContain('Provide a non-empty artifact path.');
  });
});
