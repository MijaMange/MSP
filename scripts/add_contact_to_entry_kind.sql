-- Add 'contact' to entry_kind enum
-- Run this BEFORE the upsert_denver_contact.sql script

-- Add 'contact' to the entry_kind enum if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum 
    WHERE enumlabel = 'contact' 
    AND enumtypid = 'public.entry_kind'::regtype
  ) THEN
    ALTER TYPE public.entry_kind ADD VALUE 'contact';
  END IF;
END $$;

-- Verify the enum values
SELECT enumlabel 
FROM pg_enum 
WHERE enumtypid = 'public.entry_kind'::regtype
ORDER BY enumsortorder;
