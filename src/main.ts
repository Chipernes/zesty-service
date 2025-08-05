import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // TODO: Add sentry configuration

  await app.listen(process.env.APP_PORT ?? 3000);
  console.log(`🚀 Zesty MS launched at ${process.env.API_ENDPOINT}`); // eslint-disable-line no-console
}
bootstrap();
