import { describe, expect, it } from 'vitest';

describe('domain package', () => {
  it('can be imported', async () => {
    await expect(import('./index.ts')).resolves.toBeDefined();
  });
});
