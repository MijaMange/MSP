#!/usr/bin/env python3
"""
Extract denverinfra.com products from CSV and generate SQL update script
"""

import csv
import json

# Your 37 products from database
DB_PRODUCTS = [
    {"slug": "aws-cloud-solutions", "name": "AWS Cloud Solutions"},
    {"slug": "microsoft-azure-security", "name": "Microsoft Azure Security"},
    {"slug": "stronglink-email-security", "name": "Stronglink Email Security"},
    {"slug": "amazon-web-services", "name": "Amazon Web Services"},
    {"slug": "microsoft-azure", "name": "Microsoft Azure"},
    {"slug": "google-cloud-platform", "name": "Google Cloud Platform"},
    {"slug": "google-workspace", "name": "Google Workspace"},
    {"slug": "microsoft-365", "name": "Microsoft 365"},
    {"slug": "hubspot-crm", "name": "HubSpot CRM"},
    {"slug": "hubspot-marketing", "name": "HubSpot Marketing"},
    {"slug": "salesforce", "name": "Salesforce"},
    {"slug": "zoho-crm", "name": "Zoho CRM"},
    {"slug": "shopify", "name": "Shopify"},
    {"slug": "dropbox-business", "name": "Dropbox Business"},
    {"slug": "box", "name": "Box"},
    {"slug": "slack", "name": "Slack"},
    {"slug": "zoom", "name": "Zoom"},
    {"slug": "bamboohr", "name": "BambooHR"},
    {"slug": "workday", "name": "Workday"},
    {"slug": "mailchimp", "name": "Mailchimp"},
    {"slug": "expensify", "name": "Expensify"},
    {"slug": "quickbooks-online", "name": "QuickBooks Online"},
    {"slug": "crowdstrike-endpoint-protection", "name": "CrowdStrike Endpoint Protection"},
    {"slug": "bill-com", "name": "Bill.com"},
    {"slug": "freshbooks", "name": "FreshBooks"},
    {"slug": "pipedrive", "name": "Pipedrive"},
    {"slug": "atlassian-suite", "name": "Atlassian Suite"},
    {"slug": "deel", "name": "Deel"},
    {"slug": "klaviyo", "name": "Klaviyo"},
    {"slug": "duo-security", "name": "Duo Security"},
    {"slug": "barracuda-email-security", "name": "Barracuda Email Security"},
    {"slug": "xero", "name": "Xero"},
    {"slug": "bigcommerce", "name": "BigCommerce"},
    {"slug": "hubspot-marketing-hub", "name": "HubSpot Marketing Hub"},
    {"slug": "okta-identity-management", "name": "Okta Identity Management"},
    {"slug": "greenhouse", "name": "Greenhouse"},
    {"slug": "gusto", "name": "Gusto"},
]

def slugify(text):
    """Simple slugify"""
    return text.lower().replace(' ', '-').replace('.', '-').replace('/', '-')

def parse_faq(faq_text):
    """Convert FAQ pipe-separated string to JSON array"""
    if not faq_text:
        return '[]'
    
    items = faq_text.split(' | ')
    faqs = []
    for item in items:
        if ': A:' in item:
            q, a = item.split(': A:', 1)
            q = q.replace('Q: ', '')
            faqs.append({"question": q.strip(), "answer": a.strip()})
    
    return json.dumps(faqs)

# Read CSV
denver_products = []
with open('scripts/products.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        if row['domain'] == 'denverinfra.com':
            denver_products.append(row)

print(f"Found {len(denver_products)} denverinfra products in CSV")

# Match to database products
matched = []
for csv_prod in denver_products:
    # Try to match by name
    csv_name = csv_prod['Box']  # Product name is in 'Box' column
    csv_slug = slugify(csv_name)
    
    for db_prod in DB_PRODUCTS:
        if csv_slug in db_prod['slug'] or db_prod['name'].lower() in csv_name.lower():
            matched.append({
                'slug': db_prod['slug'],
                'csv': csv_prod
            })
            break

print(f"Matched {len(matched)} products")

# Generate SQL
print("\n-- Generated SQL for denverinfra.com products from CSV\n")
print("DO $$")
print("DECLARE")
print("  denver_site_id UUID;")
print("BEGIN")
print("  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;\n")

for item in matched:
    slug = item['slug']
    csv = item['csv']
    
    # Extract fields from CSV
    product_subheading = csv.get('product_subheading', '')
    product_setup = csv.get('product_setup', '')
    product_specs = csv.get('product_specs', '')
    product_long_description = csv.get('product_long_description', '')
    product_faq = parse_faq(csv.get('product_faq', ''))
    product_reviews_1 = csv.get('product_reviews 1', '')
    product_reviews_2 = csv.get('product_reviews 2', '')
    product_reviews_3 = csv.get('product_reviews 3', '')
    product_related = csv.get('product_related', '')
    product_geo_delivery = csv.get('product_geo_delivery', '')
    product_policy_trust = csv.get('product_policy_trust', '')
    
    print(f"  -- {slug}")
    print(f"  UPDATE public.products SET")
    print(f"    product_subheading = $${product_subheading}$$,")
    print(f"    product_setup = $${product_setup}$$,")
    print(f"    product_specs = $${product_specs}$$,")
    print(f"    product_long_description = $${product_long_description}$$,")
    print(f"    product_faq = $${product_faq}$$::jsonb,")
    print(f"    product_reviews_1 = $${product_reviews_1}$$,")
    print(f"    product_reviews_2 = $${product_reviews_2}$$,")
    print(f"    product_reviews_3 = $${product_reviews_3}$$,")
    print(f"    product_related = $${product_related}$$,")
    print(f"    product_geo_delivery = $${product_geo_delivery}$$,")
    print(f"    product_policy_trust = $${product_policy_trust}$$")
    print(f"  WHERE slug = '{slug}' AND site_id = denver_site_id;\n")

print("END $$;")
