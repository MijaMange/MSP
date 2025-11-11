-- SEED PRODUCTS FOR DENVER INFRA
-- Site: Denver Infra (369ea937-2da2-4735-b32c-a09bd514a6da)
-- Creates 30+ products across all categories

with site as (
  select '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid as id
),
rows as (
  select * from (values
    -- name, slug, category, description, features(json), is_featured, sort_order
    ('Stronglink Email Security','stronglink','Security Solutions','Texas-based email protection with AI scam detection for SMBs','{}', true, 1),
    ('Amazon Web Services','aws','Cloud & Infrastructure','Leading cloud computing platform','{}', false, 2),
    ('Microsoft Azure','azure','Cloud & Infrastructure','Scalable cloud platform with strong security','{}', false, 3),
    ('Google Cloud Platform','google-cloud-platform','Cloud & Infrastructure','Cost-effective cloud & data services','{}', false, 4),
    ('Google Workspace','google-workspace','IT & Productivity','Cloud productivity & collaboration suite','{}', true, 5),
    ('Microsoft 365','m365','IT & Productivity','Complete productivity platform with Office apps','{}', true, 6),
    ('HubSpot CRM','hubspot-crm','CRM & Sales','Free and powerful CRM for growing teams','{}', true, 7),
    ('HubSpot Marketing','hubspot-marketing','E-commerce & Marketing','Inbound marketing automation','{}', false, 8),
    ('Salesforce','salesforce','CRM & Sales','World''s #1 CRM platform','{}', true, 9),
    ('Zoho CRM','zoho-crm','CRM & Sales','Affordable CRM for SMBs','{}', false,10),
    ('Shopify','shopify','E-commerce & Marketing','Leading e-commerce platform for online stores','{}', true, 11),
    ('BigCommerce','bigcommerce','E-commerce & Marketing','Enterprise e-commerce platform','{}', false, 12),
    ('Dropbox Business','dropbox','Cloud & Infrastructure','Secure file storage and collaboration','{}', false, 13),
    ('Box','box','Cloud & Infrastructure','Enterprise content management','{}', false, 14),
    ('Slack','slack','IT & Productivity','Team communication and collaboration','{}', false, 15),
    ('Zoom','zoom','IT & Productivity','Video meetings & webinars','{}', false, 16),
    ('Atlassian Suite','atlassian','IT & Productivity','Jira, Confluence & Dev tools','{}', false, 17),
    ('BambooHR','bamboohr','HR & People','Comprehensive HR platform','{}', false, 18),
    ('Workday','workday','HR & People','Enterprise HR & finance management','{}', false, 19),
    ('Greenhouse','greenhouse','HR & People','Applicant tracking & recruiting','{}', false, 20),
    ('Gusto','gusto','HR & People','All-in-one payroll & HR','{}', false, 21),
    ('Mailchimp','mailchimp','E-commerce & Marketing','Email marketing & automation','{}', false, 22),
    ('Klaviyo','klaviyo','E-commerce & Marketing','Email & SMS marketing for e-commerce','{}', false, 23),
    ('CrowdStrike Endpoint Protection','crowdstrike','Security Solutions','Next-gen AV & endpoint detection','{}', false, 24),
    ('Okta Identity Management','okta','Security Solutions','SSO & identity access management','{}', false, 25),
    ('Duo Security','duo','Security Solutions','MFA & zero-trust access','{}', false, 26),
    ('Barracuda Email Security','barracuda','Security Solutions','Comprehensive email security','{}', false, 27),
    ('Expensify','expensify','Finance & Accounting','Expense management & corporate cards','{}', false, 28),
    ('Xero','xero','Finance & Accounting','Beautiful accounting for SMBs','{}', false, 29),
    ('QuickBooks Online','quickbooks','Finance & Accounting','Cloud accounting for small businesses','{}', false, 30),
    ('FreshBooks','freshbooks','Finance & Accounting','Accounting for service businesses','{}', false, 31),
    ('Pipedrive','pipedrive','CRM & Sales','Sales-focused CRM','{}', false, 32),
    ('Deel','deel','HR & People','Global payroll & compliance for remote teams','{}', false, 33),
    ('Bill.com','billcom','Finance & Accounting','AP automation & receivables','{}', false, 34)
  ) as t(name,slug,category,description,features,is_featured,sort_order)
)
insert into public.products (site_id, slug, name, category, description, features, is_featured, sort_order)
select s.id, r.slug, r.name, r.category, r.description, r.features::jsonb, r.is_featured, r.sort_order
from rows r cross join site s
on conflict (site_id, slug) do update
set name = excluded.name,
    category = excluded.category,
    description = excluded.description,
    features = excluded.features,
    is_featured = excluded.is_featured,
    sort_order = excluded.sort_order;

-- Uppdatera promo-slides så de pekar till rätt produktsida
update public.entries e
set data = jsonb_set(coalesce(e.data,'{}'::jsonb), '{href}',
          to_jsonb('/product/' ||
            coalesce( nullif((e.data->>'slug_override'),''), -- valfritt override
              case e.data->>'image'
                when '/stronglink-banner-medium.png' then 'stronglink'
                when '/aws-banner-medium.png' then 'aws'
                when '/hubspot-banner-medium.png' then 'hubspot-crm'
                when '/salesforce-banner-medium.png' then 'salesforce'
                when '/google-cloud-banner-medium.png' then 'google-cloud-platform'
                when '/shopify-banner-medium.png' then 'shopify'
                when '/zoho-banner-medium.png' then 'zoho-crm'
                when '/monday-banner-medium.png' then 'monday'
                when '/dropbox-banner-medium.png' then 'dropbox'
                when '/microsoft-azure-banner-medium.png' then 'azure'
              end)))
where e.site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  and e.kind = 'promo'
  and (e.data->>'href') is null;

-- Verifiera antal produkter
select count(*) as total_products from public.products 
where site_id='369ea937-2da2-4735-b32c-a09bd514a6da';

-- Verifiera promos med href
select slug, data->>'image' as image, data->>'href' as href 
from public.entries
where site_id='369ea937-2da2-4735-b32c-a09bd514a6da' 
  and kind='promo'
order by weight;
