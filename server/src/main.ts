import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { exec, execSync } from 'child_process';
import * as express from 'express';

function killPort(port: number) {
  try {
    if (process.platform === 'win32') {
      const result = execSync(`netstat -ano | findstr :${port} | findstr LISTENING`, { encoding: 'utf-8' }).trim();
      const lines = result.split('\n').filter(Boolean);
      for (const line of lines) {
        const pid = line.trim().split(/\s+/).pop();
        if (pid && pid !== String(process.pid)) {
          execSync(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
        }
      }
    } else {
      execSync(`lsof -ti:${port} | xargs kill -9 2>/dev/null || true`, { stdio: 'ignore' });
    }
  } catch {}
}

async function bootstrap() {
  const port = 3000;
  killPort(port);

  const app = await NestFactory.create(AppModule);

  const clientDist = join(__dirname, '..', '..', 'client', 'dist');

  const staticMiddleware = express.static(clientDist);

  const httpAdapter = app.getHttpAdapter();
  const instance = httpAdapter.getInstance();

  instance.use(staticMiddleware);

  instance.use((req: any, res: any, next: any) => {
    if (req.originalUrl.startsWith('/api')) return next();
    if (/\.\w+($|\?)/.test(req.originalUrl)) return next();
    res.sendFile(join(clientDist, 'index.html'));
  });

  app.setGlobalPrefix('api');

  await app.listen(port);

  const url = `http://localhost:${port}`;
  console.log('');
  console.log('===========================================');
  console.log('  Birthday App - Family Lumbantoruan');
  console.log('===========================================');
  console.log(`  Buka browser: ${url}`);
  console.log('===========================================');
  console.log('');

  if (process.platform === 'win32') {
    exec(`start "" "${url}"`);
  } else if (process.platform === 'darwin') {
    exec(`open "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
}
bootstrap();
