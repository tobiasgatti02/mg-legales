CREATE TABLE IF NOT EXISTS mg_blog_articles (
  slug text PRIMARY KEY,
  document jsonb NOT NULL,
  CHECK (document->>'slug' = slug),
  CHECK (document->>'status' IN ('draft', 'published'))
);
CREATE INDEX IF NOT EXISTS mg_blog_published_idx
ON mg_blog_articles ((document->>'publishedAt') DESC)
WHERE document->>'status' = 'published';
