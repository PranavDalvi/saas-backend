import { ConfigModule } from '@nestjs/config';
import { envSchema } from './env.schema';
import z from 'zod';

/**
 * We validate environment variables at bootstrap using Zod via Nest’s ConfigModule.
 * The application fails fast on startup if the config contract is violated.
 */
export const AppConfigModule = ConfigModule.forRoot({
  isGlobal: true,
  validate: (config) => {
    const parsed = envSchema.safeParse(config);
    if (!parsed.success) {
      console.error(z.treeifyError(parsed.error));
      throw new Error(
        `Invalid environment variables: \n${JSON.stringify(z.treeifyError(parsed.error), null, 2)}`,
      );
    }
    return parsed.data;
  },
});
