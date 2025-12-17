import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );
  /**
   * Enables lifecycle hooks
   * beforeApplicationShutdown
   * onModuleDestroy
   * Without this:
   * database connections may not close
   * background workers may leak
   * graceful shutdown does not work properly
   */
  app.enableShutdownHooks();
  await app.listen({ port: Number(process.env.PORT), host: '0.0.0.0' });
}
bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
