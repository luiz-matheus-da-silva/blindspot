import { buildApp } from './app.ts';
import { loadEnv, type Env } from './config/env.ts';

let env: Env;
try {
  env = loadEnv(process.env);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}

const app = buildApp({ logger: true });

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => void app.close());
}

await app.listen({ host: env.HOST, port: env.PORT });
