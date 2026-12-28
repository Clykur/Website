-- Hardening: pin search_path on match_knowledge_chunks RPC function
-- Run this migration in the Supabase SQL Editor (or via supabase db push).
ALTER FUNCTION public.match_knowledge_chunks(vector(768), float, int)
  SET search_path = public;
