CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cloudinary_id VARCHAR(255) NOT NULL UNIQUE,
  cloudinary_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  filename VARCHAR(255) NOT NULL,
  file_type VARCHAR(50) NOT NULL,
  file_size INTEGER,
  width INTEGER,
  height INTEGER,
  description TEXT,
  tags TEXT[],
  embedding vector(768),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS assets_embedding_idx 
ON assets USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

CREATE INDEX IF NOT EXISTS assets_created_at_idx ON assets(created_at DESC);
CREATE INDEX IF NOT EXISTS assets_tags_idx ON assets USING GIN(tags);

CREATE OR REPLACE FUNCTION search_assets(
  query_embedding vector(768),
  match_threshold float DEFAULT 0.7,
  match_count int DEFAULT 20
)
RETURNS TABLE (
  id UUID,
  cloudinary_id VARCHAR,
  cloudinary_url TEXT,
  thumbnail_url TEXT,
  filename VARCHAR,
  file_type VARCHAR,
  file_size INTEGER,
  width INTEGER,
  height INTEGER,
  description TEXT,
  tags TEXT[],
  similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    a.id,
    a.cloudinary_id,
    a.cloudinary_url,
    a.thumbnail_url,
    a.filename,
    a.file_type,
    a.file_size,
    a.width,
    a.height,
    a.description,
    a.tags,
    1 - (a.embedding <=> query_embedding) AS similarity
  FROM assets a
  WHERE 1 - (a.embedding <=> query_embedding) > match_threshold
  ORDER BY a.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER assets_updated_at
  BEFORE UPDATE ON assets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
