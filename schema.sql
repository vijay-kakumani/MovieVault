-- MOVIEVAULT SUPABASE POSTGRESQL DATABASE SCHEMA (Idempotent & Safe to Re-Run)
-- Execute this SQL script in your Supabase SQL Editor.

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-------------------------------------------------------
-- 1. USER_MOVIES TABLE (Saved Watchlist, Watched, Favorites)
-------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_movies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    imdb_id TEXT NOT NULL,
    movie_title TEXT NOT NULL,
    poster_url TEXT,
    release_date TEXT,
    rating NUMERIC(3, 1),
    status TEXT NOT NULL CHECK (status IN ('watchlist', 'watched')),
    is_favorite BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT user_movies_user_imdb_unique UNIQUE (user_id, imdb_id)
);

-- Index for quick lookups by user and status
CREATE INDEX IF NOT EXISTS idx_user_movies_user_id ON public.user_movies(user_id);
CREATE INDEX IF NOT EXISTS idx_user_movies_imdb_id ON public.user_movies(user_id, imdb_id);
CREATE INDEX IF NOT EXISTS idx_user_movies_status ON public.user_movies(user_id, status);
CREATE INDEX IF NOT EXISTS idx_user_movies_favorite ON public.user_movies(user_id, is_favorite);

-- Enable Row Level Security (RLS)
ALTER TABLE public.user_movies ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Users can view their own saved movies" ON public.user_movies;
DROP POLICY IF EXISTS "Users can insert their own saved movies" ON public.user_movies;
DROP POLICY IF EXISTS "Users can update their own saved movies" ON public.user_movies;
DROP POLICY IF EXISTS "Users can delete their own saved movies" ON public.user_movies;

-- Create RLS Policies for user_movies
CREATE POLICY "Users can view their own saved movies"
    ON public.user_movies FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own saved movies"
    ON public.user_movies FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own saved movies"
    ON public.user_movies FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own saved movies"
    ON public.user_movies FOR DELETE
    USING (auth.uid() = user_id);


-------------------------------------------------------
-- 2. SEARCH_HISTORY TABLE (Logged-in Search Queries)
-------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.search_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    query TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for searching user search logs chronologically
CREATE INDEX IF NOT EXISTS idx_search_history_user_time ON public.search_history(user_id, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.search_history ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Users can view their own search history" ON public.search_history;
DROP POLICY IF EXISTS "Users can insert their own search history" ON public.search_history;
DROP POLICY IF EXISTS "Users can delete their own search history" ON public.search_history;

-- Create RLS Policies for search_history
CREATE POLICY "Users can view their own search history"
    ON public.search_history FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own search history"
    ON public.search_history FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own search history"
    ON public.search_history FOR DELETE
    USING (auth.uid() = user_id);


-------------------------------------------------------
-- AUTOMATIC UPDATED_AT TRIGGER
-------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_user_movies_updated_at ON public.user_movies;

CREATE TRIGGER update_user_movies_updated_at
    BEFORE UPDATE ON public.user_movies
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
