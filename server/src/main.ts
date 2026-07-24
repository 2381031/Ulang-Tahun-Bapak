import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { exec } from 'child_process';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const clientDist = join(__dirname, '..', '..', 'client', 'dist');

  // Serve static files (images, video, css, js)
  const staticMiddleware = express.static(clientDist);

  // Get the underlying Express instance
  const httpAdapter = app.getHttpAdapter();
  const instance = httpAdapter.getInstance();

  // Register static BEFORE NestJS global prefix
  instance.use(staticMiddleware);

  // SPA fallback - runs AFTER NestJS handles /api routes
  instance.use((req: any, res: any, next: any) => {
    if (req.originalUrl.startsWith('/api')) return next();
    if (/\.\w+($|\?)/.test(req.originalUrl)) return next();
    res.sendFile(join(clientDist, 'index.html'));
  });

  // Set API prefix AFTER static middleware is registered
  app.setGlobalPrefix('api');

  const port = 3000;
  await app.listen(port);

  const url = `http://localhost:${port}`;
  console.log('');
  console.log('===========================================');
  console.log('  Birthday App - Family Lumbantoruan');
  console.log('===========================================');
  console.log(`  Buka browser: ${url}`);
  console.log('===========================================');
  console.log('');

  // Auto-open browser
  if (process.platform === 'win32') {
    exec(`start "" "${url}"`);
  } else if (process.platform === 'darwin') {
    exec(`open "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
}
bootstrap();
