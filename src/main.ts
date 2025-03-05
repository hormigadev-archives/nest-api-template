import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    //-> Documentación
    const config = new DocumentBuilder()
        .setTitle('API Example')
        .setDescription('Descripción de la API')
        .setVersion('1.0')
        //-> Agregar aquí las tags de los endpoints
        .addTag('Usuarios')
        .addTag('Roles')
        .addTag('Autenticación')
        //<-
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);
    //<-

    app.useGlobalPipes(
        new ValidationPipe({
            transform: true,
            whitelist: true,
            forbidNonWhitelisted: true,
        }),
    );

    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
