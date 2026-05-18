import { vi } from 'vitest';

// Mock crypto.randomUUID
if (typeof (globalThis as any) !== 'undefined' && !(globalThis as any).crypto) {
  (globalThis as any).crypto = {};
}
if (typeof (globalThis as any) !== 'undefined' && !(globalThis as any).crypto.randomUUID) {
  (globalThis as any).crypto.randomUUID = () => 'test-uuid-' + Math.random().toString(36).substring(2, 9);
}
