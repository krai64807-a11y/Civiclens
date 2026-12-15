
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

const allowedOrigins = [
  'http://localhost:5173',
  'https://civicfronted.vercel.app',
  'https://civicfronted-ib58dd9rg-realistics.vercel.app',
  'https://civicfronted-2gel4voqq-realistics.vercel.app'
];

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  }
}));

app.use(express.json({ limit: '1mb' }));

app.use('/uploads', express.static(path.resolve(dir, '../uploads')));
app.use('/api', rateLimit({ windowMs: 900000, limit: 250 }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'CivicLens Advanced' });
});

app.use('/api/auth', auth);
app.use('/api/issues', issues);
app.use('/api/ai', ai);
app.use('/api/dashboard', dashboard);
app.use('/api/notifications', notifications);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || 'Server error'
  });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log('CivicLens API ready');
    });
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
