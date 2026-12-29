import { describe, expect, it } from 'vitest';
import { loadEnv } from './env.ts';

const DATABASE_URL = 'postgres://user:secret@127.0.0.1:5432/blindspot';

describe('loadEnv (AC-5)', () => {
  it('names the missing variable', () => {
    expect(() => loadEnv({})).toThrow(/DATABASE_URL/);
  });

  it('never prints the value of an invalid variable', () => {
    expect(() => loadEnv({ DATABASE_URL, PORT: 'secret-port' })).toThrow(/PORT/);
    expect(() => loadEnv({ DATABASE_URL, PORT: 'secret-port' })).not.toThrow(/secret/);
  });

  it('listens on the local machine by default', () => {
    expect(loadEnv({ DATABASE_URL })).toEqual({ DATABASE_URL, HOST: '127.0.0.1', PORT: 3000 });
  });
});
