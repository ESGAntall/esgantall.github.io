import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());

  const allowedOrigins = (
    process.env.CORS_ORIGINS ||
    'https://esgantall.vercel.app,https://esgantall-ui.vercel.app,https://esgantall-ai-rag-studio.vercel.app,https://esgantall-ai-agent-flow.vercel.app,https://esgantall-taskflow-realtime.vercel.app,https://esgantall-pulse-analytics.vercel.app,https://esgantall.github.io,http://localhost:3000,http://localhost:3001,http://localhost:3002,http://localhost:3003,http://localhost:3004,http://localhost:3005'
  )
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });

  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const swaggerConfig = new DocumentBuilder()
    .setTitle('ESGAntall Shared Backend API')
    .setDescription(
      'Shared NestJS + MongoDB Atlas + Multi-Provider AI backend powering ESGAntall Portfolio and all 4 Fullstack & AI-Native demo applications.'
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  const port = Number(process.env.PORT || 4000);
  await app.listen(port);
  console.log(`ESGAntall API running on http://localhost:${port} (Swagger: /docs)`);
}

bootstrap();
