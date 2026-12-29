import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

/** Forbids imports whose path matches `regex` in the given layer (static and dynamic). */
function boundary(layer, regex, message) {
  return {
    files: [`packages/${layer}/src/**/*.ts`],
    ignores: ['**/*.test.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [{ regex, message }] }],
      'no-restricted-syntax': [
        'error',
        { selector: `ImportExpression[source.value=/${regex.replaceAll('/', '\\/')}/]`, message },
      ],
    },
  };
}

export default defineConfig(
  { ignores: ['**/node_modules/**', '**/dist/**', 'coverage/**'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  boundary(
    'domain',
    '^[^.]|/(application|infrastructure|apps)/',
    'domain may not import other layers or libraries.',
  ),
  boundary(
    'application',
    '^(?!\\.|@blindspot/domain$)|/(infrastructure|apps)/',
    'application may import only domain.',
  ),
  boundary('infrastructure', '^@blindspot/api|/apps/', 'infrastructure may not import apps.'),
);
