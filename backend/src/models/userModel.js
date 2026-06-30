import db from '../db/index.js';

const UserModel = {
  async createUser({ username, email, passwordHash }) {
    const text = `
      INSERT INTO users (username, email, password_hash)
      VALUES ($1, $2, $3)
      RETURNING id, username, email, created_at
    `;
    const values = [username, email, passwordHash];
    const res = await db.query(text, values);
    return res.rows[0];
  },

  async findByEmail(email) {
    const res = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return res.rows[0] || null;
  },

  async findByUsername(username) {
    const res = await db.query('SELECT * FROM users WHERE username = $1', [username]);
    return res.rows[0] || null;
  },

  async findById(id) {
    const res = await db.query('SELECT id, username, email, created_at FROM users WHERE id = $1', [id]);
    return res.rows[0] || null;
  }
};

export default UserModel;
