/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app/app.module';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend integration with comprehensive settings
  app.enableCors({
    origin: function (origin, callback) {
      // Allow requests with no origin (mobile apps, curl, postman, etc.)
      if (!origin) return callback(null, true);
      
      const allowedOrigins = [
        'http://localhost:4200',
        'http://localhost:3000',
        'http://127.0.0.1:4200',
        'http://127.0.0.1:3000',
        'http://localhost',
        'http://127.0.0.1'
      ];
      
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        Logger.warn(`CORS blocked origin: ${origin}`);
        callback(null, false);
      }
    },
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Origin',
      'X-Requested-With', 
      'Content-Type',
      'Accept',
      'Authorization',
      'Access-Control-Allow-Origin',
      'Access-Control-Allow-Headers',
      'Access-Control-Allow-Methods'
    ],
    exposedHeaders: ['Content-Length', 'X-Foo', 'X-Bar'],
    optionsSuccessStatus: 200, // Some legacy browsers choke on 204
    preflightContinue: false,
  });
  
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);

  // Add request logging middleware for debugging
  app.use((req, res, next) => {
    Logger.log(`📥 ${req.method} ${req.url}`, 'HTTP');
    Logger.log(`📋 Headers: ${JSON.stringify(req.headers)}`, 'HTTP');
    
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
      Logger.log(`📦 Body: ${JSON.stringify(req.body)}`, 'HTTP');
      Logger.log(`📦 Raw Body Length: ${req.body ? JSON.stringify(req.body).length : 0}`, 'HTTP');
    }
    
    // Log CORS preflight requests
    if (req.method === 'OPTIONS') {
      Logger.log(`✈️ CORS Preflight for ${req.url}`, 'CORS');
      Logger.log(`🎯 Origin: ${req.headers.origin}`, 'CORS');
    }
    
    next();
  });

  // Ensure proper JSON body parsing
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
  
  // Setup Swagger/OpenAPI documentation
  const config = new DocumentBuilder()
    .setTitle('Commonhold API')
    .setDescription('Real estate platform API for managing projects, purchase groups, and transactions')
    .setVersion('1.0')
    .addTag('projects', 'Project management endpoints')
    .addTag('users', 'User management endpoints')
    .addTag('purchase-groups', 'Purchase group endpoints')
    .addTag('test', 'Testing and integration endpoints')
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    customSiteTitle: 'Commonhold API Documentation',
    customCss: '.swagger-ui .topbar { display: none }',
  });
  
  const port = process.env.PORT || 3333;
  await app.listen(port);
  Logger.log(
    `🚀 Application is running on: http://localhost:${port}/${globalPrefix}`
  );
  Logger.log(
    `📚 Swagger documentation is available at: http://localhost:${port}/docs`
  );
}

bootstrap();
