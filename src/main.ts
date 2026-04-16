import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuração do Swagger (Feature)
  const config = new DocumentBuilder()
    .setTitle('Farmácia da Lou')
    .setDescription('Projeto do Bloco 02 - Generation Brasil')
    .setContact("Lou","https://github.com/lou-godoi","lorenaa@genstudents.org")
    .setVersion('1.0')
    .addTag('Categorias')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();
  await app.listen(3000);
}
bootstrap();