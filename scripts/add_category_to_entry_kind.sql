-- Add 'category' to entry_kind enum
-- Run this BEFORE the upsert_denver_categories.sql script

-- Add 'category' to the entry_kind enum if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum 
    WHERE enumlabel = 'category' 
    AND enumtypid = 'public.entry_kind'::regtype
  ) THEN
    ALTER TYPE public.entry_kind ADD VALUE 'category';
  END IF;
END $$;

-- Verify the enum values
SELECT enumlabel 
FROM pg_enum 
WHERE enumtypid = 'public.entry_kind'::regtype
ORDER BY enumsortorder;
