import db from '../db/index.js';

const FriendModel = {
  async createRequest({ senderId, receiverId }) {
    const query = `
      INSERT INTO friend_requests (sender_id, receiver_id, status)
      VALUES ($1, $2, 'pending')
      RETURNING *;
    `;

    const result = await db.query(query, [senderId, receiverId]);
    return result.rows[0];
  },

  async findActiveRelationship(senderId, receiverId) {
    const query = `
      SELECT *
      FROM friend_requests
      WHERE ((sender_id = $1 AND receiver_id = $2) OR (sender_id = $2 AND receiver_id = $1))
        AND status IN ('pending', 'accepted')
      ORDER BY created_at DESC
      LIMIT 1;
    `;

    const result = await db.query(query, [senderId, receiverId]);
    return result.rows[0] || null;
  },

  async findById(id) {
    const query = `
      SELECT * FROM friend_requests WHERE id = $1;
    `;

    const result = await db.query(query, [id]);
    return result.rows[0] || null;
  },

  async updateStatus(id, status) {
    const query = `
      UPDATE friend_requests
      SET status = $2
      WHERE id = $1
      RETURNING *;
    `;

    const result = await db.query(query, [id, status]);
    return result.rows[0] || null;
  },

  async getFriends(userId) {
    const query = `
      SELECT
        fr.id AS request_id,
        fr.sender_id,
        fr.receiver_id,
        fr.status,
        fr.created_at,
        CASE
          WHEN fr.sender_id = $1 THEN fr.receiver_id
          ELSE fr.sender_id
        END AS friend_id,
        u.username,
        u.email
      FROM friend_requests fr
      JOIN users u
        ON u.id = CASE
          WHEN fr.sender_id = $1 THEN fr.receiver_id
          ELSE fr.sender_id
        END
      WHERE fr.status = 'accepted'
        AND ($1 = fr.sender_id OR $1 = fr.receiver_id)
      ORDER BY fr.created_at DESC;
    `;

    const result = await db.query(query, [userId]);
    return result.rows;
  },

  async getIncomingRequests(userId) {
    const query = `
      SELECT
        fr.id,
        fr.sender_id,
        fr.receiver_id,
        fr.status,
        fr.created_at,
        u.username,
        u.email
      FROM friend_requests fr
      JOIN users u ON u.id = fr.sender_id
      WHERE fr.receiver_id = $1 AND fr.status = 'pending'
      ORDER BY fr.created_at DESC;
    `;

    const result = await db.query(query, [userId]);
    return result.rows;
  },
};

export default FriendModel;
