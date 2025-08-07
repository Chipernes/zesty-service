import { NestFactory } from '@nestjs/core';
import cors from 'cors';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // TODO: Add sentry configuration

  app.use(cors({
    origin: [
      process.env.CLIENT_CORS_ENDPOINT as string,
      process.env.ADMIN_CORS_ENDPOINT as string,
    ],
    credentials: true,
  }));

  await app.listen(process.env.APP_PORT ?? 3000);
  console.log(`🚀 Zesty MS launched at ${process.env.API_ENDPOINT}`); // eslint-disable-line no-console
}
bootstrap();
