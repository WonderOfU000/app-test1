-- 002_lfg_fields.sql
-- Align LFG posts with the expected create/list schema used by the app.

ALTER TABLE lfg_posts
  ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS game VARCHAR(128),
  ADD COLUMN IF NOT EXISTS play_time VARCHAR(128);

UPDATE lfg_posts
SET user_id = author_id
WHERE user_id IS NULL AND author_id IS NOT NULL;

UPDATE lfg_posts
SET game = COALESCE(game, 'Unknown')
WHERE game IS NULL;

UPDATE lfg_posts
SET play_time = COALESCE(play_time, preferred_play_time)
WHERE play_time IS NULL;
