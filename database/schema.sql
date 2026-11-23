-- ============================================================
-- BookShelf - Schema Database PostgreSQL (Neon)
-- Jalankan file ini terlebih dahulu, lalu seed.sql
-- ============================================================

-- Hapus tabel lama (urutan mengikuti foreign key) agar setup bisa diulang.
DROP TABLE IF EXISTS favorites;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS categories;

-- ------------------------------------------------------------
-- Tabel categories
-- ------------------------------------------------------------
CREATE TABLE categories (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------
-- Tabel books
-- ------------------------------------------------------------
CREATE TABLE books (
  id               SERIAL PRIMARY KEY,
  title            VARCHAR(255) NOT NULL,
  author           VARCHAR(255) NOT NULL,
  category_id      INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  description      TEXT NOT NULL,
  cover_url        TEXT,
  publisher        VARCHAR(255),
  publication_year INTEGER CHECK (publication_year BETWEEN 1000 AND 2100),
  isbn             VARCHAR(20) UNIQUE,
  rating           NUMERIC(2, 1) NOT NULL DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  pages            INTEGER CHECK (pages > 0),
  is_featured      BOOLEAN NOT NULL DEFAULT FALSE,
  popularity       INTEGER NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_books_category ON books(category_id);
CREATE INDEX idx_books_popularity ON books(popularity DESC);
CREATE INDEX idx_books_rating ON books(rating DESC);
CREATE INDEX idx_books_featured ON books(is_featured) WHERE is_featured = TRUE;

-- ------------------------------------------------------------
-- Tabel favorites
-- Satu pengguna demo (tanpa autentikasi), sehingga book_id unik.
-- ------------------------------------------------------------
CREATE TABLE favorites (
  id         SERIAL PRIMARY KEY,
  book_id    INTEGER NOT NULL UNIQUE REFERENCES books(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_favorites_created ON favorites(created_at DESC);
