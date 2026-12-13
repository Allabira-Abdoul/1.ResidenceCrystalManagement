import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createHealthRouter } from './modules/health/adapters/inbound/health.controller';
import { createHealthService } from './modules/health/application/service';
import { SystemHealthAdapter } from './modules/health/adapters/outbound/system-health.adapter';

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:4200',
    credentials: true,
  }),
);

// Request parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health module composition and HTTP route
const healthService = createHealthService(new SystemHealthAdapter());
app.use('/api/v1/health', createHealthRouter(healthService));

// 404 handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
  });
});

export default app;
