import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import UserModel from '../models/userModel.js';

const SALT_ROUNDS = 12;

export async function register({ username, email, password }) {
  // check duplicates
  const existingEmail = await UserModel.findByEmail(email);
  if (existingEmail) {
    const err = new Error('Email already registered');
    err.status = 409;
    throw err;
  }
  const existingUsername = await UserModel.findByUsername(username);
  if (existingUsername) {
    const err = new Error('Username already taken');
    err.status = 409;
    throw err;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await UserModel.createUser({ username, email, passwordHash });
  const token = createToken({ id: user.id, username: user.username, email: user.email });
  return { user, token };
}

export async function login({ email, password }) {
  const user = await UserModel.findByEmail(email);
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const token = createToken({ id: user.id, username: user.username, email: user.email });
  // return sanitized user
  return { user: { id: user.id, username: user.username, email: user.email }, token };
}

function createToken(payload) {
  if (!config.jwtSecret) {
    const err = new Error('Server misconfiguration: missing JWT_SECRET');
    err.status = 500;
    throw err;
  }
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '7d' });
}
