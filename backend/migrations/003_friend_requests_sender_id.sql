-- 003_friend_requests_sender_id.sql
-- Standardize the friend request schema to use sender_id for the initiating user.

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'friend_requests' AND column_name = 'requester_id'
  )
  AND NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'friend_requests' AND column_name = 'sender_id'
  ) THEN
    ALTER TABLE friend_requests RENAME COLUMN requester_id TO sender_id;
  END IF;
END $$;
