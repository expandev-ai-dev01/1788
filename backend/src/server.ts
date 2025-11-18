import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';

import { config } from '@/config';
import { errorMiddleware, notFoundMiddleware } from '@/middleware';
import apiRoutes from '@/routes';

const app: Application = express();

// Core Middleware
app.use(helmet());
app.use(cors(config.api.cors));
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging
if (config.env !== 'test') {
  app.use(morgan('combined'));
}

// Root and Health Check (non-versioned)
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ message: `Welcome to the ${config.api.version} API` });
});

// API Routes (versioned)
app.use('/api', apiRoutes);

// 404 Handler for unmatched routes
app.use(notFoundMiddleware);

// Global Error Handler
app.use(errorMiddleware);

const server = app.listen(config.api.port, () => {
  console.log(`🚀 Server is running on port ${config.api.port} in ${config.env} mode`);
});

// Graceful Shutdown
const signals = ['SIGTERM', 'SIGINT'];

function gracefulShutdown(signal: string) {
  process.on(signal, () => {
    console.log(`\n${signal} received, closing server gracefully.`);
    server.close(() => {
      console.log('✅ Server closed.');
      process.exit(0);
    });
  });
}

signals.forEach((signal) => gracefulShutdown(signal));

export default app;
