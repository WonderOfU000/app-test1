import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT ? Number(process.env.PORT) : 4000,
  databaseUrl: process.env.DATABASE_URL || process.env.PG_CONNECTION_STRING || null,
  jwtSecret: process.env.JWT_SECRET || null,
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
};

export default config;
