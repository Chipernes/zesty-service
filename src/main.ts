import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  // TODO: Add sentry configuration

  app.enableCors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        process.env.CLIENT_CORS_ENDPOINT,
        process.env.ADMIN_CORS_ENDPOINT,
      ];
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });

  await app.listen(process.env.APP_PORT ?? 3000);
  console.log(`🚀 Zesty MS launched at ${process.env.API_ENDPOINT}`); // eslint-disable-line no-console
}
bootstrap();
