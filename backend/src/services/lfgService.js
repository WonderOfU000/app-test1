import db from '../db/index.js';

export async function createPost({ userId, game, platform, rank, region, players_needed, description, play_time }) {
  const query = `
    INSERT INTO lfg_posts (user_id, game, platform, rank, region, players_needed, description, play_time)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *;
  `;

  const values = [userId, game, platform, rank, region, players_needed, description, play_time];
  const result = await db.query(query, values);
  return result.rows[0];
}

export async function getAllPosts() {
  const query = `
    SELECT lfg.*, u.username
    FROM lfg_posts lfg
    JOIN users u ON u.id = lfg.user_id
    ORDER BY lfg.created_at DESC;
  `;

  const result = await db.query(query);
  return result.rows;
}

export async function getPostById(id) {
  const query = `
    SELECT lfg.*, u.username
    FROM lfg_posts lfg
    JOIN users u ON u.id = lfg.user_id
    WHERE lfg.id = $1;
  `;

  const result = await db.query(query, [id]);
  return result.rows[0] || null;
}

export async function deletePost(postId, userId) {
  const result = await db.query('DELETE FROM lfg_posts WHERE id = $1 AND user_id = $2 RETURNING *;', [postId, userId]);
  return result.rows[0] || null;
}
