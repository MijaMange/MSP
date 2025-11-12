#!/usr/bin/env python3
"""
Generate SQL for Denver Infra from CSV files
Reads product data and generates INSERT/UPDATE statements
"""

import csv
import json
import re
from pathlib import Path
from typing import Dict, List, Optional

def slugify(text: str) -> str:
    """Convert text to URL-friendly slug"""
    text = text.lower()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[-\s]+', '-', text)
    return text.strip('-')

def parse_pipe_list(text: str) -> List[str]:
    """Parse pipe-separated list"""
    if not text or text.strip() == '':
        return []
    return [item.strip() for item in text.split('|') if item.strip()]

def parse_faq(text: str) -> List[Dict[str, str]]:
    """Parse FAQ from 'Q: ... A: ... | Q: ... A: ...' format"""
    if not text or text.strip() == '':
        return []
    
    faqs = []
    items = parse_pipe_list(text)
    
    for item in items:
        # Split on first 'A:' to separate question and answer
        if 'A:' in item:
            parts = item.split('A:', 1)
            question = parts[0].replace('Q:', '').strip()
            answer = parts[1].strip()
            faqs.append({'question': question, 'answer': answer})
    
    return faqs

def parse_highlights(text: str) -> List[Dict[str, str]]:
    """Parse highlights from pipe-separated list"""
    items = parse_pipe_list(text)
    return [{'title': item} for item in items]


def get_first_nonempty(d: Dict, keys: List[str]) -> str:
    """Return first non-empty value from given keys in dict as string"""
    for k in keys:
        v = d.get(k)
        if v is not None and str(v).strip() != '':
            return str(v).strip()
    return ''

def escape_sql_string(text: str) -> str:
    """Escape single quotes for SQL"""
    if text is None:
        return ''
    return text.replace("'", "''")

def generate_product_sql(product_data: Dict, site_domain: str) -> str:
    """Generate SQL UPDATE statement for a single product"""
    
    # Resolve identifiers from CSV (support multiple possible column names)
    product_name = get_first_nonempty(product_data, ['name', 'product_name', 'Product', 'Box'])
    if not product_name:
        return ''

    slug = get_first_nonempty(product_data, ['slug', 'Slug'])
    if not slug:
        slug = slugify(product_name)

    category = get_first_nonempty(product_data, ['category', 'category_key', 'Category'])
    
    # Parse complex fields
    highlights = parse_highlights(product_data.get('product_highlights', ''))
    faq = parse_faq(product_data.get('product_faq', ''))
    
    # Build JSONB for highlights
highlights_json = json.dumps(highlights, ensure_ascii=False)
faq_json = json.dumps(faq, ensure_ascii=False)
highlights_json_str = escape_sql_string(highlights_json)
faq_json_str = escape_sql_string(faq_json)

    # Generate meta fields (override CSV to ensure consistency)
    subheading = get_first_nonempty(product_data, ['product_subheading', 'subheading'])
    setup = get_first_nonempty(product_data, ['product_setup', 'setup'])
    long_desc = product_data.get('product_long_description', '') or product_data.get('description', '') or ''

    meta_title = f"{product_name} – {category or 'Solutions'} | {site_domain}"
    if len(meta_title) > 60:
        meta_title = meta_title[:57].rstrip() + '...'

    base_desc = (f"{category}: {subheading} {setup}" if (category or subheading or setup) else long_desc)
    meta_description = (base_desc or '').strip()
    if len(meta_description) > 160:
        meta_description = meta_description[:157].rstrip() + '...'

    og_title = f"{product_name} @ {site_domain}"
    og_description = f"{category}. {subheading}".strip('. ')
    if not og_description:
        og_description = (long_desc[:140] + '...') if long_desc else meta_description
    
    # Escape all text fields
    fields = {
        'product_subheading': escape_sql_string(product_data.get('product_subheading', '')),
        'product_setup': escape_sql_string(product_data.get('product_setup', '')),
        'product_specs': escape_sql_string(product_data.get('product_specs', '')),
        'product_long_description': escape_sql_string(product_data.get('product_long_description', '')),
        'product_reviews_1': escape_sql_string(product_data.get('product_reviews 1', '')),
        'product_reviews_2': escape_sql_string(product_data.get('product_reviews 2', '')),
        'product_reviews_3': escape_sql_string(product_data.get('product_reviews 3', '')),
        'product_geo_delivery': escape_sql_string(product_data.get('product_geo_delivery', '')),
        'product_policy_trust': escape_sql_string(product_data.get('product_policy_trust', '')),
        'product_meta_title': escape_sql_string(meta_title),
        'product_meta_description': escape_sql_string(meta_description),
        'product_og_title': escape_sql_string(og_title),
        'product_og_description': escape_sql_string(og_description),
    }
    
    sql = f"""
-- {product_name} ({slug})
UPDATE products 
SET
  product_subheading = '{fields['product_subheading']}',
  product_setup = '{fields['product_setup']}',
  product_highlights = '{highlights_json_str}'::jsonb,
  product_specs = '{fields['product_specs']}',
  product_long_description = '{fields['product_long_description']}',
  product_faq = '{faq_json_str}'::jsonb,
  product_reviews_1 = '{fields['product_reviews_1']}',
  product_reviews_2 = '{fields['product_reviews_2']}',
  product_reviews_3 = '{fields['product_reviews_3']}',
  product_geo_delivery = '{fields['product_geo_delivery']}',
  product_policy_trust = '{fields['product_policy_trust']}',
  product_meta_title = '{fields['product_meta_title']}',
  product_meta_description = '{fields['product_meta_description']}',
  product_og_title = '{fields['product_og_title']}',
  product_og_description = '{fields['product_og_description']}',
  updated_at = NOW()
WHERE slug = '{slug}'
AND site_id = (SELECT id FROM sites WHERE domain = '{site_domain}' LIMIT 1);
"""
    
    return sql

def main():
    """Main function to generate SQL from CSV files"""
    
    # File paths - adjust these to match your actual file locations  
    product_csv = 'Make_MSP_Content_databas_-_Productlevel_-_Correct_structure_2-2.csv'
    
    output_file = 'generated_denver_products.sql'
    
    print(f"Reading product data from: {product_csv}")
    
    all_sql = []
    all_sql.append("-- Generated SQL for Denver Infra products")
    all_sql.append("-- Auto-generated from CSV data")
    all_sql.append("")
    
    # Read product data
    with open(product_csv, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        products_processed = 0
        
        for row in reader:
            # Filter for denverinfra.com
            if row.get('domain', '').strip().lower() == 'denverinfra.com':
                sql = generate_product_sql(row, 'denverinfra.com')
                if sql:
                    all_sql.append(sql)
                    products_processed += 1
    
    # Add verification query
    all_sql.append("""
-- Verification query
SELECT 
  slug, 
  name,
  product_meta_title,
  LENGTH(product_long_description) as desc_length
FROM products 
WHERE site_id = (SELECT id FROM sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY sort_order, name;
""")
    
    # Write to file
    output_path = Path(__file__).parent / output_file
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(all_sql))
    
    print(f"✅ Generated SQL for {products_processed} products")
    print(f"📝 Output written to: {output_path}")
    print(f"\nTo apply:")
    print(f"1. Go to Lovable Cloud → SQL Editor")
    print(f"2. Copy contents from {output_file}")
    print(f"3. Run the SQL script")

if __name__ == '__main__':
    main()
