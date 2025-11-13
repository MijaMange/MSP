#!/usr/bin/env python3
"""
Map CSV data to existing denverinfra.com products based on product name extraction.
Generates SQL updates using actual slugs from the database.
"""

import csv
import json
import re

# Mapping from CSV product names to database slugs
# Based on the existing products in the database
PRODUCT_SLUG_MAP = {
    "CrowdStrike Endpoint Protection": "crowdstrike-endpoint-protection",
    "Bill.com": "bill-com",
    "FreshBooks": "freshbooks",
    "Zoom": "zoom",
    "Pipedrive": "pipedrive",
    "Atlassian Suite": "atlassian-suite",
    "Shopify": "shopify",
    "Deel": "deel",
    "Google Workspace": "google-workspace",
    "Slack": "slack",
    "BambooHR": "bamboohr",
    "Monday.com": "monday-com",
    "Klaviyo": "klaviyo",
    "Google Cloud Platform": "google-cloud-platform",
    "Zoho CRM": "zoho-crm",
    "Duo Security": "duo-security",
    "Barracuda Email Security": "barracuda-email-security",
    "Workday": "workday",
    "Mailchimp": "mailchimp",
    "Xero": "xero",
    "Microsoft 365": "microsoft-365",
    "HubSpot CRM": "hubspot-crm",
    "Amazon Web Services": "amazon-web-services",
    "BigCommerce": "bigcommerce",
    "HubSpot Marketing": "hubspot-marketing",
    "Okta Identity Management": "okta-identity-management",
    "Expensify": "expensify",
    "Salesforce": "salesforce",
    "QuickBooks Online": "quickbooks-online",
    "Greenhouse": "greenhouse",
    "Gusto": "gusto",
    "Dropbox Business": "dropbox-business",
    "Microsoft Azure": "microsoft-azure",
    "Stronglink Email Security": "stronglink-email-security",
    "Box": "box"
}

def parse_pipe_separated(text):
    """Parse pipe-separated values into array"""
    if not text or text.strip() == '':
        return None
    items = [item.strip() for item in text.split('|') if item.strip()]
    return items if items else None

def parse_highlights(highlights_str):
    """Parse highlights from 'Title: Desc | Title: Desc' format to JSON array"""
    if not highlights_str or highlights_str.strip() == '':
        return None
    
    highlights = []
    parts = highlights_str.split('|')
    for part in parts:
        part = part.strip()
        if ':' in part:
            title, desc = part.split(':', 1)
            highlights.append({
                "title": title.strip(),
                "description": desc.strip()
            })
    return highlights if highlights else None

def parse_faq(faq_str):
    """Parse FAQ from 'Q: ... A: ... | Q: ... A: ...' format to JSON array"""
    if not faq_str or faq_str.strip() == '':
        return None
    
    faqs = []
    parts = faq_str.split('|')
    for part in parts:
        part = part.strip()
        if 'Q:' in part and 'A:' in part:
            q_part = part.split('A:')[0].replace('Q:', '').strip()
            a_part = part.split('A:')[1].strip()
            faqs.append({
                "question": q_part,
                "answer": a_part
            })
    return faqs if faqs else None

def escape_sql_string(value):
    """Escape single quotes for SQL"""
    if value is None:
        return 'NULL'
    return "'" + str(value).replace("'", "''") + "'"

def extract_product_name_from_description(long_desc):
    """Extract product name from the beginning of long description"""
    if not long_desc:
        return None
    # Product name is at the start before " streamlines"
    match = re.match(r'^(.+?)\s+streamlines', long_desc)
    if match:
        return match.group(1).strip()
    return None

def main():
    # All files in same directory: C:\Users\mijan\Documents\mijaproject\
    csv_file = r'C:\Users\mijan\Documents\mijaproject\denverinfra_products.csv'
    output_file = r'C:\Users\mijan\Documents\mijaproject\update_existing_denver_products.sql'
    
    # Read CSV and filter denverinfra.com products
    denver_products = []
    
    with open(csv_file, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row.get('domain') == 'denverinfra.com':
                denver_products.append(row)
    
    print(f"Found {len(denver_products)} denverinfra.com products in CSV")
    
    # Generate SQL updates
    sql_statements = []
    sql_statements.append("-- Update existing denverinfra.com products with CSV data\n")
    sql_statements.append("-- Mapped to existing product slugs\n\n")
    
    matched_count = 0
    unmatched = []
    
    for row in denver_products:
        # Extract product name from long description
        long_desc = row.get('product_long_description', '')
        product_name = extract_product_name_from_description(long_desc)
        
        if not product_name:
            continue
        
        # Find matching slug
        slug = PRODUCT_SLUG_MAP.get(product_name)
        
        if not slug:
            unmatched.append(product_name)
            continue
        
        matched_count += 1
        
        # Parse structured fields
        highlights = parse_highlights(row.get('product_highlights', ''))
        icons = parse_pipe_separated(row.get('product_icons', ''))
        faq = parse_faq(row.get('product_faq', ''))
        
        # Build UPDATE statement
        updates = []
        
        # String fields
        if row.get('product_subheading'):
            updates.append(f"product_subheading = {escape_sql_string(row['product_subheading'])}")
        
        if row.get('product_setup'):
            updates.append(f"product_setup = {escape_sql_string(row['product_setup'])}")
        
        if row.get('product_specs'):
            updates.append(f"product_specs = {escape_sql_string(row['product_specs'])}")
        
        if row.get('product_long_description'):
            updates.append(f"product_long_description = {escape_sql_string(row['product_long_description'])}")
        
        if row.get('product_reviews 1'):
            updates.append(f"product_reviews_1 = {escape_sql_string(row['product_reviews 1'])}")
        
        if row.get('product_reviews 2'):
            updates.append(f"product_reviews_2 = {escape_sql_string(row['product_reviews 2'])}")
        
        if row.get('product_reviews 3'):
            updates.append(f"product_reviews_3 = {escape_sql_string(row['product_reviews 3'])}")
        
        if row.get('product_related'):
            updates.append(f"product_related = {escape_sql_string(row['product_related'])}")
        
        if row.get('product_geo_delivery'):
            updates.append(f"product_geo_delivery = {escape_sql_string(row['product_geo_delivery'])}")
        
        if row.get('product_policy_trust'):
            updates.append(f"product_policy_trust = {escape_sql_string(row['product_policy_trust'])}")
        
        # Meta fields
        if row.get('product_meta_title'):
            updates.append(f"product_meta_title = {escape_sql_string(row['product_meta_title'])}")
        
        if row.get('product_meta_description'):
            updates.append(f"product_meta_description = {escape_sql_string(row['product_meta_description'])}")
        
        if row.get('product_og_title'):
            updates.append(f"product_og_title = {escape_sql_string(row['product_og_title'])}")
        
        if row.get('product_og_description'):
            updates.append(f"product_og_description = {escape_sql_string(row['product_og_description'])}")
        
        # JSONB fields
        if highlights:
            updates.append(f"product_highlights = '{json.dumps(highlights)}'::jsonb")
        
        if icons:
            updates.append(f"product_icons = '{json.dumps(icons)}'::jsonb")
        
        if faq:
            updates.append(f"product_faq = '{json.dumps(faq)}'::jsonb")
        
        if updates:
            sql = f"""-- Update {product_name}
UPDATE products
SET 
  {',\n  '.join(updates)},
  updated_at = now()
WHERE slug = '{slug}'
  AND site_id = (SELECT id FROM sites WHERE domain = 'denverinfra.com');

"""
            sql_statements.append(sql)
    
    # Write to file
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write('\n'.join(sql_statements))
    
    print(f"\nGenerated SQL file: {output_file}")
    print(f"Matched products: {matched_count}")
    if unmatched:
        print(f"\nUnmatched products ({len(unmatched)}):")
        for name in unmatched:
            print(f"  - {name}")

if __name__ == '__main__':
    main()
