
import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';

import auth from './routes/auth.js';
import issues from './routes/issues.js';
import ai from './routes/ai.js';
import dashboard from './routes/dashboard.js';
import notifications from './routes/notifications.js';

const app = express();
const dir = path.dirname(fileURLToPath(import.meta.url));

// Allowed frontend domains
const allowedOrigins = [
  'http://localhost:5173',
  'https://civicfronted.vercel.app'
];

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: {
    policy: 'cross-origin'
  }
}));

// Production CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    try {
      const hostname = new URL(origin).hostname;

      // Allow CivicLens Vercel preview deployments only
      if (/^civicfronted-[a-z0-9-]+\.vercel\.app$/.test(hostname)) {
        return callback(null, true);
      }
    } catch (error) {
      console.error('Invalid CORS origin:', origin);
    }

    console.error('Blocked CORS origin:', origin);
    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '1mb' }));

// Uploads
app.use(
  '/uploads',
  express.static(path.resolve(dir, '../uploads'))
);

// API rate limiting
app.use('/api', rateLimit({
  windowMs: 900000,
  limit: 250
}));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    app: 'CivicLens Advanced'
  });
});

// API routes
app.use('/api/auth', auth);
app.use('/api/issues', issues);
app.use('/api/ai', ai);
app.use('/api/dashboard', dashboard);
app.use('/api/notifications', notifications);

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);

  res.status(err.status || 500).json({
    message: err.message || 'Server error'
  });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`CivicLens API ready on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err);
    process.exit(1);
  });
