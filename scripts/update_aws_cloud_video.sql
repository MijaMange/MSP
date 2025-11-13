-- Update AWS Cloud Solutions with introduction video
-- Run this in your Supabase SQL editor

UPDATE products
SET product_video = 'https://www.youtube.com/watch?v=N90ANMaQ9JM'
WHERE slug = 'aws-cloud-solutions';
