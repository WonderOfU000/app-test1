-- 004_friend_requests_unique_active.sql
-- Prevent duplicate active friend requests for the same user pair.

DROP INDEX IF EXISTS uq_friend_requests_pair;

CREATE UNIQUE INDEX IF NOT EXISTS uq_friend_requests_active_pair
ON friend_requests (LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id))
WHERE status IN ('pending', 'accepted');
