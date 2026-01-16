import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina propiedades que no esten en el dto
      forbidNonWhitelisted: true, // lanza un error si hay propiedades no definidas en el dto
      transform: true, // transforma los tipos de datos automaticamente
    }),
  );
  const config = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('Detailed API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Access at http://localhost:3000/api

  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
