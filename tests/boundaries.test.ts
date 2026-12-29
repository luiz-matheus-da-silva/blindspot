import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

const eslint = new ESLint();

async function violations(filePath: string, code: string) {
  const [result] = await eslint.lintText(code, { filePath });
  return (result?.messages ?? []).filter((message) => message.ruleId?.startsWith('no-restricted-'));
}

const forbidden: [string, string][] = [
  ['packages/domain/src/a.ts', "import '@blindspot/infrastructure';"],
  ['packages/domain/src/a.ts', "import '../../infrastructure/src/index.ts';"],
  ['packages/domain/src/a.ts', "import '@blindspot/application';"],
  ['packages/domain/src/a.ts', "import 'zod';"],
  ['packages/domain/src/a.ts', "export * from '@blindspot/infrastructure';"],
  ['packages/domain/src/a.ts', "await import('@blindspot/infrastructure');"],
  ['packages/application/src/a.ts', "import '@blindspot/infrastructure';"],
  ['packages/application/src/a.ts', "import '../../infrastructure/src/index.ts';"],
  ['packages/application/src/a.ts', "import 'fastify';"],
  ['packages/infrastructure/src/a.ts', "import '@blindspot/api';"],
];

const allowed: [string, string][] = [
  ['packages/domain/src/a.ts', "import './b.ts';"],
  ['packages/domain/src/a.test.ts', "import 'vitest';"],
  ['packages/application/src/a.ts', "import '@blindspot/domain';"],
  ['packages/infrastructure/src/a.ts', "import '@blindspot/application';"],
];

describe('layer boundaries (AC-3)', () => {
  it.each(forbidden)('rejects in %s: %s', async (filePath, code) => {
    expect(await violations(filePath, code)).not.toHaveLength(0);
  });

  it.each(allowed)('accepts in %s: %s', async (filePath, code) => {
    expect(await violations(filePath, code)).toHaveLength(0);
  });
});
