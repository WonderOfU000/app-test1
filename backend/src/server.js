import express from 'express';
import cors from 'cors';
import config from './config/index.js';
import authRoutes from './routes/authRoutes.js';
import lfgRoutes from './routes/lfgRoutes.js';
import friendsRoutes from './routes/friendsRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

const allowedOrigin = config.frontendOrigin || 'http://localhost:5173';
app.use(cors({ origin: allowedOrigin, credentials: true }));

if (!config.jwtSecret) {
  console.warn('Warning: JWT_SECRET is not set. Authentication routes will fail until the environment is configured.');
}

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ success: true, data: { status: 'ok', service: 'GameLink API' } });
});

app.use('/api/auth', authRoutes);
app.use('/api/lfg', lfgRoutes);
app.use('/api/friends', friendsRoutes);

// centralized error handling
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`GameLink backend running on http://localhost:${config.port}`);
});
