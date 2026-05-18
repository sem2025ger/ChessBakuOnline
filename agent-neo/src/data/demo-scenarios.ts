import { KnowledgeCreateInput } from '../knowledge/types';

export const DEMO_KNOWLEDGE: KnowledgeCreateInput[] = [
  {
    title: 'Landing Page Best Practices',
    content: 'A professional landing page should have a clear value proposition, high-quality visuals, and a prominent call-to-action (CTA). Mobile responsiveness is mandatory.',
    source: 'UI/UX Guidelines',
    sourceType: 'documentation',
    tags: ['ui', 'ux', 'web'],
    assignedAgentRoles: ['architect', 'builder'],
    priority: 'high'
  },
  {
    title: 'Secure Path Rules',
    content: 'Always avoid including sensitive files like .env or configuration files in the public distribution. Ensure all paths are sanitized.',
    source: 'Security Handbook',
    sourceType: 'user-rule',
    tags: ['security', 'sanitization'],
    assignedAgentRoles: ['security', 'qa'],
    priority: 'critical'
  },
  {
    title: 'Self-Healing Strategy: Empty Path',
    content: 'If an artifact path is empty, it usually means the builder skipped a definition. Assign a default path following the pattern: artifacts/<intent-slug>.md',
    source: 'Repair Patterns',
    sourceType: 'error-fix',
    tags: ['repair', 'automation'],
    assignedAgentRoles: ['repair'],
    priority: 'medium'
  }
];
