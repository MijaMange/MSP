-- Add 'info_section' to entry_kind enum
-- Run this BEFORE inserting info_section entries

-- Add 'info_section' to the entry_kind enum if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum 
    WHERE enumlabel = 'info_section' 
    AND enumtypid = 'public.entry_kind'::regtype
  ) THEN
    ALTER TYPE public.entry_kind ADD VALUE 'info_section';
  END IF;
END $$;

-- Verify the enum values
SELECT enumlabel 
FROM pg_enum 
WHERE enumtypid = 'public.entry_kind'::regtype
ORDER BY enumsortorder;
