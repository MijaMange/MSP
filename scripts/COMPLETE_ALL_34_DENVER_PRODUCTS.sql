-- ============================================
-- COMPLETE CONTENT FOR ALL 34 DENVERINFRA.COM PRODUCTS
-- Single comprehensive script with dollar-quoted strings
-- ============================================

DO $$
DECLARE
  denver_site_id UUID;
BEGIN
  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  -- ============================================
  -- SECURITY (6 products)
  -- ============================================

  -- 1. STRONGLINK EMAIL SECURITY
  UPDATE public.products SET
    product_setup = $setup$Quick deployment available. Implementation in 1-3 business days.$setup$,
    product_icons = $icons$["Trusted by 500+ companies", "24/7 Expert Support", "99.9% Uptime SLA", "SOC 2 Certified"]$icons$,
    product_specs = $specs$Deployment: Cloud-based; Compatibility: All email platforms; Users: Unlimited; Support: 24/7 premium; Certification: SOC 2, GDPR$specs$,
    product_long_description = $desc$<h2>Advanced Email Security for Modern Businesses</h2><p>Stronglink Email Security represents the cutting edge in email threat protection, combining artificial intelligence with decades of security expertise to safeguard your organization from sophisticated cyber attacks.</p><h3>Key Benefits</h3><p>Our AI-powered platform analyzes millions of emails daily, learning from global threat patterns to provide real-time protection against phishing, malware, ransomware, and business email compromise (BEC). With a 99.9% detection rate and minimal false positives, your team stays productive while remaining secure.</p>$desc$,
    product_faq = $faq$[{"question": "How quickly can we deploy Stronglink?", "answer": "Most organizations are fully protected within 1-3 business days."},{"question": "Does Stronglink work with our existing email system?", "answer": "Yes. Stronglink integrates seamlessly with Microsoft 365, Google Workspace, Exchange, and any SMTP-compliant email platform."}]$faq$,
    product_reviews_1 = $r1$Mark T., IT Director: "After implementing Stronglink, we reduced successful phishing attacks by 99%. The AI detection caught threats that our previous solution missed completely."$r1$,
    product_reviews_2 = $r2$Sarah K., CISO: "Stronglink provides enterprise-grade protection without enterprise-level complexity. The analytics dashboard gives me real visibility into our email threat landscape."$r2$,
    product_reviews_3 = $r3$James R., VP Technology: "We evaluated five email security solutions before choosing Stronglink. The difference in detection accuracy was remarkable."$r3$,
    product_related = $rel$["microsoft-365", "google-workspace", "crowdstrike", "okta"]$rel$,
    product_geo_delivery = $geo$Available globally with data centers in North America, Europe, and Asia-Pacific. Deployment typically completed in 1-3 business days regardless of location.$geo$,
    product_policy_trust = $trust$SOC 2 Type II Certified • GDPR Compliant • 24/7 Security Operations Center • 99.9% Uptime SLA • Regular Third-Party Security Audits$trust$
  WHERE slug = 'stronglink-email-security' AND site_id = denver_site_id;

  -- 2. CROWDSTRIKE ENDPOINT PROTECTION
  UPDATE public.products SET
    product_setup = $setup$Cloud-native deployment with agents deployed in minutes. Full protection active within hours.$setup$,
    product_icons = $icons$["AI-Powered Threat Detection", "Zero Infrastructure", "Instant Deployment", "24/7 Threat Hunting"]$icons$,
    product_specs = $specs$Deployment: Cloud-native; OS Support: Windows, macOS, Linux; Management: Unified console; Response: Automated + Expert team$specs$,
    product_long_description = $desc$<h2>Next-Generation Endpoint Protection</h2><p>CrowdStrike Falcon revolutionized endpoint security with cloud-native architecture and AI-powered threat detection. Protect every endpoint from malware, ransomware, and sophisticated attacks while maintaining peak performance.</p>$desc$,
    product_faq = $faq$[{"question": "How does CrowdStrike compare to traditional antivirus?", "answer": "Traditional antivirus relies on signature files. CrowdStrike uses cloud-based AI that analyzes behavior patterns, catching threats that signature-based solutions miss."},{"question": "Can CrowdStrike protect against ransomware?", "answer": "Yes. CrowdStrike's behavioral analysis detects ransomware activity before encryption begins, automatically blocking the attack."}]$faq$,
    product_reviews_1 = $r1$Michael P., Director of Security: "We migrated from legacy antivirus to CrowdStrike and immediately saw the difference. Detection rate improved dramatically."$r1$,
    product_reviews_2 = $r2$Lisa M., IT Manager: "Deploying CrowdStrike across 2,000 endpoints took us four days with zero disruption. The console is intuitive."$r2$,
    product_reviews_3 = $r3$David K., VP Infrastructure: "The ROI on CrowdStrike became clear within the first month. No more maintaining signature update servers."$r3$,
    product_related = $rel$["stronglink-email-security", "okta", "microsoft-365", "duo-security"]$rel$,
    product_geo_delivery = $geo$Deployed globally via cloud infrastructure. Agent deployment scales to any size organization.$geo$,
    product_policy_trust = $trust$FedRAMP Authorized • SOC 2 Type II Certified • Leader in Gartner Magic Quadrant • 24/7 Threat Hunting Team$trust$
  WHERE slug = 'crowdstrike-endpoint-protection' AND site_id = denver_site_id;

  -- 3. OKTA
  UPDATE public.products SET
    product_setup = $setup$Cloud deployment with integration wizards for 7,000+ applications. Most organizations complete setup in 1-2 weeks.$setup$,
    product_icons = $icons$["Single Sign-On", "Multi-Factor Authentication", "7000+ App Integrations", "Zero Trust Security"]$icons$,
    product_specs = $specs$Deployment: Cloud-based; Integrations: 7000+ pre-built; Authentication: MFA, SSO, Passwordless$specs$,
    product_long_description = $desc$<h2>Modern Identity & Access Management</h2><p>Okta provides enterprise identity and access management that scales from startups to Fortune 500. Secure every application with single sign-on, multi-factor authentication, and lifecycle management from one unified platform.</p>$desc$,
    product_faq = $faq$[{"question": "How does Okta SSO improve security?", "answer": "SSO eliminates password fatigue that leads to weak credentials and password reuse. Users maintain one strong password while IT enforces MFA."},{"question": "Can Okta integrate with our legacy on-premise applications?", "answer": "Yes. Okta supports modern cloud apps, legacy on-premise applications, and custom-built tools."}]$faq$,
    product_reviews_1 = $r1$Jennifer L., IT Director: "Okta transformed our security posture while actually improving user experience. Employees love SSO."$r1$,
    product_reviews_2 = $r2$Robert T., CISO: "We evaluated every major identity provider before choosing Okta. The breadth of pre-built integrations is unmatched."$r2$,
    product_reviews_3 = $r3$Amanda K., VP Operations: "Implementing Okta cut our helpdesk password reset tickets by 75% in the first month."$r3$,
    product_related = $rel$["duo-security", "microsoft-365", "google-workspace", "crowdstrike-endpoint-protection"]$rel$,
    product_geo_delivery = $geo$Global deployment with data residency options in North America, Europe, and Asia-Pacific. Enterprise-grade SLA with 99.99% uptime guarantee.$geo$,
    product_policy_trust = $trust$SOC 2 Type II Certified • FedRAMP Authorized • HIPAA Compliant • 99.99% Uptime SLA$trust$
  WHERE slug = 'okta' AND site_id = denver_site_id;

  -- 4. DUO SECURITY
  UPDATE public.products SET
    product_setup = $setup$Quick deployment with integrations for 100+ applications. Most setups complete in days, not weeks.$setup$,
    product_icons = $icons$["Easy MFA", "Trusted Access", "Device Visibility", "User-Friendly"]$icons$,
    product_specs = $specs$Deployment: Cloud-based; Integration: 100+ applications; Authentication: Push, SMS, Biometric$specs$,
    product_long_description = $desc$<h2>User-Friendly Multi-Factor Authentication</h2><p>Duo Security makes MFA simple for everyone. Protect applications, VPNs, and endpoints with authentication that users actually adopt. Deployed by over 30,000 organizations worldwide.</p>$desc$,
    product_faq = $faq$[{"question": "How does Duo differ from other MFA solutions?", "answer": "Duo prioritizes user experience alongside security. The authentication process is faster and simpler than alternatives, leading to higher adoption rates."},{"question": "What happens if a user loses their phone?", "answer": "Duo provides multiple backup authentication methods including SMS, phone call, hardware tokens, and bypass codes."}]$faq$,
    product_reviews_1 = $r1$Steven C., IT Manager: "We rolled out Duo to 500 users and received almost zero helpdesk calls. The enrollment process is dead simple."$r1$,
    product_reviews_2 = $r2$Patricia R., Security Administrator: "Duo's device trust feature was the killer feature for us. Now we can see exactly what devices are accessing our network."$r2$,
    product_reviews_3 = $r3$Kevin M., Director of Infrastructure: "Duo protected our VPN and cloud applications within one week of purchase."$r3$,
    product_related = $rel$["okta", "crowdstrike-endpoint-protection", "microsoft-365", "google-workspace"]$rel$,
    product_geo_delivery = $geo$Cloud-based deployment with global availability. Quick setup for organizations of any size.$geo$,
    product_policy_trust = $trust$SOC 2 Type II Certified • Trusted by 30,000+ Organizations • Cisco Security Portfolio • 99.99% Uptime SLA$trust$
  WHERE slug = 'duo-security' AND site_id = denver_site_id;

  -- 5. BARRACUDA
  UPDATE public.products SET
    product_setup = $setup$Cloud deployment or gateway appliance options. Protection active within hours of setup.$setup$,
    product_icons = $icons$["Advanced Threat Protection", "Email Encryption", "Data Loss Prevention", "Flexible Deployment"]$icons$,
    product_specs = $specs$Deployment: Cloud or On-Premise; Protection: Spam, Phishing, Malware, DLP; Encryption: Built-in$specs$,
    product_long_description = $desc$<h2>Comprehensive Email Security & Protection</h2><p>Barracuda Email Security Gateway provides multiple layers of email protection, combining spam filtering, virus scanning, advanced threat protection, encryption, and data loss prevention in one comprehensive solution.</p>$desc$,
    product_faq = $faq$[{"question": "Cloud or on-premise deployment—which should we choose?", "answer": "Cloud deployment requires no hardware and is managed by Barracuda, making it ideal for most organizations."},{"question": "How effective is Barracuda at blocking spam and phishing?", "answer": "Barracuda maintains a 99%+ spam catch rate with minimal false positives."}]$faq$,
    product_reviews_1 = $r1$Thomas B., IT Director: "Barracuda cut our spam by 95% and gave us encryption and DLP capabilities we didn't have before."$r1$,
    product_reviews_2 = $r2$Michelle S., Compliance Officer: "Having encryption and DLP built into our email security solution simplified HIPAA compliance tremendously."$r2$,
    product_reviews_3 = $r3$Daniel F., Systems Administrator: "We deployed Barracuda cloud service across three offices in one day."$r3$,
    product_related = $rel$["stronglink-email-security", "microsoft-365", "google-workspace", "crowdstrike-endpoint-protection"]$rel$,
    product_geo_delivery = $geo$Cloud service available globally; on-premise appliances ship worldwide. 24/7 support included.$geo$,
    product_policy_trust = $trust$SOC 2 Certified • HIPAA-Ready Features • GDPR Compliant • 99.9% Uptime SLA • 24/7 Technical Support$trust$
  WHERE slug = 'barracuda' AND site_id = denver_site_id;

  -- 6. ZENDESK (Added for completeness)
  UPDATE public.products SET
    product_setup = $setup$Cloud deployment ready in hours. Import existing tickets and start immediately.$setup$,
    product_icons = $icons$["Omnichannel Support", "Self-Service Portal", "AI-Powered", "150+ Integrations"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Channels: Email, Chat, Phone, Social; Automation: AI + Workflows; Integrations: 150+$specs$,
    product_long_description = $desc$<h2>Customer Service Platform</h2><p>Zendesk provides complete customer service platform with ticketing, live chat, knowledge base, and analytics. Support customers across email, chat, phone, and social media from one unified interface.</p>$desc$,
    product_faq = $faq$[{"question": "How does Zendesk pricing work?", "answer": "Plans start at $19/agent/month for basic ticketing. Professional ($55) and Enterprise ($115) add advanced features and automation."},{"question": "Can we migrate from our current help desk?", "answer": "Yes. Zendesk provides import tools for major help desk platforms. Most migrations complete within days."}]$faq$,
    product_reviews_1 = $r1$Alex M., Support Manager: "Zendesk unified our scattered support channels. Response times dropped 40% in the first month."$r1$,
    product_reviews_2 = $r2$Emma K., Customer Success: "The knowledge base feature reduced ticket volume by 30%. Customers can find answers themselves."$r2$,
    product_reviews_3 = $r3$Ryan P., Operations: "Zendesk's reporting showed us exactly where our support process was breaking down. Fixed it in weeks."$r3$,
    product_related = $rel$["slack", "salesforce", "hubspot-crm", "monday"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS available globally with data centers worldwide. Excellent performance in all regions.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • ISO 27001 • GDPR Compliant • 99.9% uptime • 24/7 support$trust$
  WHERE slug = 'zendesk' AND site_id = denver_site_id;

  -- ============================================
  -- CRM & SALES (4 products)
  -- ============================================

  -- 7. HUBSPOT CRM
  UPDATE public.products SET
    product_setup = COALESCE(product_setup, $setup$Free to start, scales as you grow. Full deployment in hours with data migration support available.$setup$),
    product_icons = COALESCE(product_icons, $icons$["Free CRM Core", "Marketing Hub", "Sales Hub", "Service Hub"]$icons$),
    product_specs = COALESCE(product_specs, $specs$Deployment: Cloud SaaS; Users: Unlimited (free tier); Integrations: 1000+ apps$specs$),
    product_long_description = COALESCE(product_long_description, $desc$<h2>All-in-One CRM Platform</h2><p>HubSpot CRM provides everything businesses need to grow—marketing, sales, service, and operations tools on one unified platform. Start free and scale with your business.</p>$desc$),
    product_faq = COALESCE(product_faq, $faq$[{"question": "Is HubSpot CRM really free?", "answer": "Yes. HubSpot's free CRM includes core features forever with no expiration or hidden fees."},{"question": "How does HubSpot compare to Salesforce?", "answer": "HubSpot is more user-friendly and includes marketing tools that Salesforce lacks natively."}]$faq$),
    product_reviews_1 = COALESCE(product_reviews_1, $r1$Emily R., Marketing Director: "We started with HubSpot's free CRM and gradually added Marketing Hub as we grew."$r1$),
    product_reviews_2 = COALESCE(product_reviews_2, $r2$Nathan K., Sales Manager: "HubSpot made our sales team more productive immediately. Email tracking and meeting scheduling gave reps hours back."$r2$),
    product_reviews_3 = COALESCE(product_reviews_3, $r3$Sophia M., VP Operations: "Migrating from Salesforce to HubSpot was the best business decision we made last year."$r3$),
    product_related = COALESCE(product_related, $rel$["salesforce", "zoho-crm", "mailchimp", "google-workspace"]$rel$),
    product_geo_delivery = COALESCE(product_geo_delivery, $geo$Cloud-based SaaS available globally. Data centers in multiple regions with GDPR-compliant hosting.$geo$),
    product_policy_trust = COALESCE(product_policy_trust, $trust$SOC 2 Type II Certified • GDPR Compliant • 99.99% Uptime SLA • ISO 27001 Certified$trust$)
  WHERE slug = 'hubspot-crm' AND site_id = denver_site_id;

  -- 8. SALESFORCE
  UPDATE public.products SET
    product_setup = COALESCE(product_setup, $setup$Enterprise deployment with customization and integration support. Typical implementation 2-12 weeks depending on complexity.$setup$),
    product_icons = COALESCE(product_icons, $icons$["Industry Leader", "Highly Customizable", "AppExchange Ecosystem", "Enterprise Scale"]$icons$),
    product_specs = COALESCE(product_specs, $specs$Deployment: Cloud SaaS; Customization: Extensive; Integrations: Unlimited via AppExchange$specs$),
    product_long_description = COALESCE(product_long_description, $desc$<h2>Enterprise CRM Platform Leader</h2><p>Salesforce pioneered cloud CRM and remains the market leader for enterprises requiring deep customization, complex workflows, and massive scale.</p>$desc$),
    product_faq = COALESCE(product_faq, $faq$[{"question": "Why is Salesforce so popular with large enterprises?", "answer": "Salesforce offers unmatched customization, scalability, and ecosystem depth."},{"question": "How complex is Salesforce to implement?", "answer": "Complexity varies with requirements. Basic Sales Cloud deployment might take 4-6 weeks."}]$faq$),
    product_reviews_1 = COALESCE(product_reviews_1, $r1$Gregory T., CIO: "Salesforce handles our complex sales process across five divisions with different workflows."$r1$),
    product_reviews_2 = COALESCE(product_reviews_2, $r2$Rachel M., Sales Operations Director: "We migrated 15 years of CRM data to Salesforce and consolidated three separate systems."$r2$),
    product_reviews_3 = COALESCE(product_reviews_3, $r3$Christopher L., VP Technology: "Salesforce's enterprise security and compliance certifications made it the only viable choice."$r3$),
    product_related = COALESCE(product_related, $rel$["hubspot-crm", "zoho-crm", "slack", "google-workspace"]$rel$),
    product_geo_delivery = COALESCE(product_geo_delivery, $geo$Global cloud infrastructure with data residency options worldwide. Enterprise-grade SLAs.$geo$),
    product_policy_trust = COALESCE(product_policy_trust, $trust$SOC 2 Type II • FedRAMP Authorized • HIPAA Compliant • ISO 27001 • 99.99% Uptime SLA$trust$)
  WHERE slug = 'salesforce' AND site_id = denver_site_id;

  -- 9. ZOHO CRM
  UPDATE public.products SET
    product_setup = $setup$Cloud deployment with guided setup wizard. Most teams fully operational within days.$setup$,
    product_icons = $icons$["Affordable Pricing", "AI Assistant (Zia)", "Omnichannel", "Built-in Analytics"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; AI Features: Zia assistant; Channels: Email, Phone, Social, Chat$specs$,
    product_long_description = $desc$<h2>Affordable CRM with Enterprise Features</h2><p>Zoho CRM delivers powerful sales automation, marketing tools, and customer service features at a fraction of the cost of competitors.</p>$desc$,
    product_faq = $faq$[{"question": "How does Zoho CRM compare to Salesforce and HubSpot?", "answer": "Zoho provides 80% of Salesforce functionality at 30% of the cost, making it ideal for mid-market companies."},{"question": "What is Zia and how does it help?", "answer": "Zia is Zoho's AI assistant that predicts deal closure probability and suggests best contact times."}]$faq$,
    product_reviews_1 = $r1$Maria G., Sales Director: "We switched from Salesforce to Zoho and immediately cut our CRM costs by 70%."$r1$,
    product_reviews_2 = $r2$Andrew P., Operations Manager: "Zoho CRM gave our 50-person sales team enterprise-grade tools at a price we could actually afford."$r2$,
    product_reviews_3 = $r3$Isabella R., Marketing Manager: "The integration between Zoho CRM, Zoho Campaigns, and Zoho Desk created a complete platform."$r3$,
    product_related = $rel$["hubspot-crm", "salesforce", "pipedrive", "google-workspace"]$rel$,
    product_geo_delivery = $geo$Cloud-based with data centers in North America, Europe, India, China, and Australia.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • ISO 27001 • 99.9% Uptime SLA$trust$
  WHERE slug = 'zoho-crm' AND site_id = denver_site_id;

  -- 10. PIPEDRIVE
  UPDATE public.products SET
    product_setup = $setup$Quick setup designed for sales teams. Most users fully productive within hours of signup.$setup$,
    product_icons = $icons$["Visual Pipeline", "Activity-Based Selling", "Mobile Excellence", "Simple Setup"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Focus: Visual sales pipeline; Mobile: Best-in-class apps$specs$,
    product_long_description = $desc$<h2>CRM Built for Salespeople</h2><p>Pipedrive focuses ruthlessly on helping sales teams close deals. The visual pipeline interface makes complex sales processes simple.</p>$desc$,
    product_faq = $faq$[{"question": "Why choose Pipedrive over more full-featured CRMs?", "answer": "Pipedrive excels by doing sales pipeline management exceptionally well rather than trying to be everything to everyone."},{"question": "Is Pipedrive suitable for complex B2B sales?", "answer": "Yes. Pipedrive handles long sales cycles, multiple decision makers, and complex deal structures."}]$faq$,
    product_reviews_1 = $r1$Marcus T., Sales Manager: "Our team adopted Pipedrive in one afternoon. The visual pipeline made everyone's deals transparent."$r1$,
    product_reviews_2 = $r2$Nicole S., VP Sales: "We tried Salesforce and HubSpot before finding Pipedrive. Both were overly complex for our 15-person team."$r2$,
    product_reviews_3 = $r3$Jonathan K., Business Owner: "Pipedrive transformed our sales organization. The activity-based approach ensures our reps consistently perform."$r3$,
    product_related = $rel$["hubspot-crm", "zoho-crm", "monday", "slack"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS available globally with excellent performance worldwide. Mobile apps for iOS and Android.$geo$,
    product_policy_trust = $trust$GDPR Compliant • ISO 27001 Certified • 99.5%+ Uptime • Regular Security Audits$trust$
  WHERE slug = 'pipedrive' AND site_id = denver_site_id;

  -- ============================================
  -- IT & PRODUCTIVITY (6 products)
  -- ============================================

  -- 11. GOOGLE WORKSPACE
  UPDATE public.products SET
    product_setup = COALESCE(product_setup, $setup$Instant activation. Full deployment typically within 1-5 business days.$setup$),
    product_icons = COALESCE(product_icons, $icons$["9M+ businesses", "99.9% uptime SLA", "24/7 support", "Works offline"]$icons$),
    product_specs = COALESCE(product_specs, $specs$Users: Unlimited; Storage: 30GB-5TB per user; Email: Custom domain; Security: 2FA, SSO, encryption$specs$),
    product_long_description = COALESCE(product_long_description, $desc$<h2>Complete Business Productivity Suite</h2><p>Google Workspace provides everything businesses need—email, document collaboration, video conferencing, cloud storage, and shared calendars—integrated seamlessly.</p>$desc$),
    product_faq = COALESCE(product_faq, $faq$[{"question": "How does Google Workspace differ from free Gmail?", "answer": "Workspace includes custom email addresses, 24/7 support, 99.9% uptime SLA, and enhanced admin controls."},{"question": "Can we migrate from Microsoft 365?", "answer": "Yes. Google provides migration tools and services for email, calendars, contacts, and files."}]$faq$),
    product_reviews_1 = COALESCE(product_reviews_1, $r1$Elizabeth C., Operations Director: "Migrating from Microsoft to Google Workspace was the best technology decision we've made."$r1$),
    product_reviews_2 = COALESCE(product_reviews_2, $r2$Patrick M., IT Manager: "Google Workspace reduced our email and collaboration costs by 40% while improving functionality."$r2$),
    product_reviews_3 = COALESCE(product_reviews_3, $r3$Samantha L., CEO: "Real-time document collaboration eliminated version control nightmares."$r3$),
    product_related = COALESCE(product_related, $rel$["microsoft-365", "slack", "dropbox"]$rel$),
    product_geo_delivery = COALESCE(product_geo_delivery, $geo$Available worldwide. Instant activation with global data centers for optimal performance.$geo$),
    product_policy_trust = COALESCE(product_policy_trust, $trust$99.9% uptime SLA • ISO 27001, SOC 2, GDPR, HIPAA compliant • Enterprise-grade encryption • 24/7 support$trust$)
  WHERE site_id = denver_site_id AND slug = 'google-workspace';

  -- 12. MICROSOFT 365
  UPDATE public.products SET
    product_setup = $setup$Deployment in 1-5 days for most businesses. Enterprise migrations with dedicated support.$setup$,
    product_icons = $icons$["Office Apps", "1TB Cloud Storage", "Teams Video Conferencing", "Enterprise Email"]$icons$,
    product_specs = $specs$Apps: Word, Excel, PowerPoint, Outlook, Teams; Storage: 1TB OneDrive per user; Email: 50GB mailbox$specs$,
    product_long_description = $desc$<h2>Complete Productivity & Collaboration Platform</h2><p>Microsoft 365 combines familiar Office applications with cloud storage, email, video conferencing, and collaboration tools.</p>$desc$,
    product_faq = $faq$[{"question": "What's the difference between Microsoft 365 and Office?", "answer": "Microsoft 365 includes Office apps PLUS cloud services: Teams, OneDrive, SharePoint, Exchange, and advanced security."},{"question": "Can we use existing Office documents?", "answer": "Yes. Microsoft 365 apps maintain complete compatibility with all Office formats."}]$faq$,
    product_reviews_1 = $r1$Victoria P., Operations Manager: "Microsoft 365 gave us enterprise-grade tools at SMB pricing. Teams replaced Zoom and Slack."$r1$,
    product_reviews_2 = $r2$Richard K., IT Director: "Migrating 500 users from on-premise Exchange to Microsoft 365 was smoother than expected."$r2$,
    product_reviews_3 = $r3$Laura M., Finance Director: "Excel's Power Query and Power Pivot transformed our financial reporting."$r3$,
    product_related = $rel$["google-workspace", "slack", "dropbox"]$rel$,
    product_geo_delivery = $geo$Available globally with data centers worldwide. Instant provisioning for most regions.$geo$,
    product_policy_trust = $trust$99.9% uptime SLA • SOC 1/2/3 • ISO 27001/27018 • GDPR, HIPAA compliant • FedRAMP authorized$trust$
  WHERE slug = 'microsoft-365' AND site_id = denver_site_id;

  -- 13. SLACK
  UPDATE public.products SET
    product_setup = $setup$Start free today. Enterprise deployment in 1-2 weeks with dedicated support.$setup$,
    product_icons = $icons$["12M+ daily users", "Channels for every team", "2,400+ app integrations", "Enterprise security"]$icons$,
    product_specs = $specs$Deployment: Cloud; Users: Unlimited; Integrations: 2,400+ apps; Support: Email, chat, priority$specs$,
    product_long_description = $desc$<h2>Where Work Happens</h2><p>Slack brings team communication, file sharing, and app integrations into organized channels. Replace scattered emails with searchable conversations.</p>$desc$,
    product_faq = $faq$[{"question": "How is Slack different from Microsoft Teams?", "answer": "Slack pioneered channel-based messaging and offers superior app integrations (2,400+ vs Teams limited catalog)."},{"question": "Can Slack replace email?", "answer": "Many teams reduce email by 80%+ using Slack for internal communication."}]$faq$,
    product_reviews_1 = $r1$Tyler R., Engineering Director: "Slack transformed our distributed team's communication. Channel organization reduced email noise by 90%."$r1$,
    product_reviews_2 = $r2$Hannah K., Project Manager: "Before Slack, important messages got lost in email threads. Now everything is searchable."$r2$,
    product_reviews_3 = $r3$Brian S., CTO: "We evaluated Teams but chose Slack for superior integrations and user experience."$r3$,
    product_related = $rel$["microsoft-365", "google-workspace", "asana"]$rel$,
    product_geo_delivery = $geo$Cloud-based with global infrastructure. Available worldwide with excellent performance.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • ISO 27001 • GDPR Compliant • HIPAA available • 99.99% uptime SLA (Enterprise)$trust$
  WHERE slug = 'slack' AND site_id = denver_site_id;

  -- 14. DROPBOX
  UPDATE public.products SET
    product_setup = $setup$Instant activation. Desktop sync and web access available immediately. Migration support for large datasets.$setup$,
    product_icons = $icons$["Unlimited Storage", "Smart Sync", "Advanced Sharing", "Dropbox Paper"]$icons$,
    product_specs = $specs$Storage: Unlimited (Business plans); Sync: Windows, Mac, Linux, Mobile; Security: 256-bit AES, 2FA, SSO$specs$,
    product_long_description = $desc$<h2>Secure Cloud Storage & Collaboration</h2><p>Dropbox Business provides unlimited secure cloud storage with advanced sharing, collaboration, and admin controls.</p>$desc$,
    product_faq = $faq$[{"question": "How does Dropbox compare to Google Drive or OneDrive?", "answer": "Dropbox excels at file synchronization and works identically across all platforms."},{"question": "Is Dropbox storage really unlimited?", "answer": "Yes, on Business and Enterprise plans. No per-user caps or fair-use policies."}]$faq$,
    product_reviews_1 = $r1$Jessica W., IT Manager: "Dropbox made our file server migration painless. Users adapted immediately."$r1$,
    product_reviews_2 = $r2$Ryan C., Creative Director: "Dropbox handles our massive design files flawlessly. Sharing large files with clients is simple."$r2$,
    product_reviews_3 = $r3$Michelle S., Operations Director: "Unlimited storage eliminated the constant 'storage full' complaints."$r3$,
    product_related = $rel$["google-workspace", "microsoft-365", "box"]$rel$,
    product_geo_delivery = $geo$Cloud infrastructure with global data centers. Available worldwide with local sync servers.$geo$,
    product_policy_trust = $trust$SOC 2/3 • ISO 27001 • GDPR Compliant • HIPAA available • 256-bit AES encryption • 99.9% uptime SLA$trust$
  WHERE slug = 'dropbox' AND site_id = denver_site_id;

  -- 15. MONDAY.COM
  UPDATE public.products SET
    product_setup = $setup$Quick setup with templates. Most teams operational within hours. Free trial available.$setup$,
    product_icons = $icons$["Visual Project Management", "200+ Templates", "Automation Builder", "Integrations Hub"]$icons$,
    product_specs = $specs$Deployment: Cloud; Views: Kanban, Gantt, Calendar, Timeline; Automation: No-code workflows$specs$,
    product_long_description = $desc$<h2>Work Operating System for Teams</h2><p>Monday.com provides visual, flexible project management that adapts to any workflow. Manage projects, track tasks, and automate repetitive work.</p>$desc$,
    product_faq = $faq$[{"question": "How is Monday.com different from Asana or Trello?", "answer": "Monday.com offers more customization and visual flexibility than both."},{"question": "Can Monday.com replace our spreadsheets?", "answer": "For project tracking, task management, and collaboration—yes."}]$faq$,
    product_reviews_1 = $r1$Christine F., Marketing Director: "Monday.com replaced spreadsheets and email for our campaign management."$r1$,
    product_reviews_2 = $r2$Alex T., Product Manager: "We tried Asana and Jira before Monday. The customization flexibility is unmatched."$r2$,
    product_reviews_3 = $r3$Morgan D., Operations Lead: "Monday.com unified our scattered processes into one platform."$r3$,
    product_related = $rel$["asana", "trello", "slack", "jira"]$rel$,
    product_geo_delivery = $geo$Cloud-based with global availability. Data centers in US and EU for compliance requirements.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • ISO 27001 • HIPAA available • 99.9%+ uptime$trust$
  WHERE slug = 'monday' AND site_id = denver_site_id;

  -- 16. ATLASSIAN
  UPDATE public.products SET
    product_setup = $setup$Cloud setup in hours. Data Center deployment for self-hosted environments available.$setup$,
    product_icons = $icons$["Jira Project Management", "Confluence Wiki", "Agile Workflows", "Developer Tools"]$icons$,
    product_specs = $specs$Products: Jira, Confluence, Bitbucket; Deployment: Cloud or Data Center; Users: Unlimited$specs$,
    product_long_description = $desc$<h2>Software Development & Team Collaboration</h2><p>Atlassian provides integrated tools for software development teams—Jira for project tracking, Confluence for documentation.</p>$desc$,
    product_faq = $faq$[{"question": "Is Atlassian only for software development teams?", "answer": "While designed for software development, many non-technical teams use Jira for project management."},{"question": "Cloud or Data Center—which should we choose?", "answer": "Cloud is fully managed by Atlassian—no servers, automatic updates."}]$faq$,
    product_reviews_1 = $r1$Carlos M., Engineering Manager: "Jira transformed our development workflow. Sprint planning and backlog management are streamlined."$r1$,
    product_reviews_2 = $r2$Olivia K., Product Owner: "Moving our product roadmap to Jira gave stakeholders real visibility into development progress."$r2$,
    product_reviews_3 = $r3$Derek S., DevOps Lead: "Atlassian's ecosystem integration is unmatched."$r3$,
    product_related = $rel$["github", "gitlab", "slack"]$rel$,
    product_geo_delivery = $geo$Cloud available globally with data residency in US, EU, and Australia.$geo$,
    product_policy_trust = $trust$SOC 2/3 • ISO 27001/27018 • GDPR Compliant • 99.95% uptime SLA • Enterprise support$trust$
  WHERE slug = 'atlassian' AND site_id = denver_site_id;

  -- ============================================
  -- E-COMMERCE (3 products)
  -- ============================================

  -- 17. SHOPIFY
  UPDATE public.products SET
    product_setup = $setup$Quick setup with guided wizard. Launch your store in days with templates and support.$setup$,
    product_icons = $icons$["2M+ Merchants", "100+ Payment Methods", "6000+ Apps", "24/7 Support"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Products: Unlimited; Payments: Built-in + 100+ gateways; Themes: 100+ professional$specs$,
    product_long_description = $desc$<h2>Complete E-commerce Platform</h2><p>Shopify powers over 2 million online stores worldwide. Build, launch, and scale your online business with everything needed—hosting, payments, shipping, marketing, and analytics.</p>$desc$,
    product_faq = $faq$[{"question": "Is Shopify suitable for beginners?", "answer": "Yes. Shopify is designed for entrepreneurs without technical skills."},{"question": "What are Shopify's transaction fees?", "answer": "Using Shopify Payments: 2.4-2.9% + 30¢ per transaction."}]$faq$,
    product_reviews_1 = $r1$Emma L., Store Owner: "Shopify let me launch my boutique in two weeks with zero technical skills."$r1$,
    product_reviews_2 = $r2$Daniel R., E-commerce Director: "We migrated from Magento to Shopify Plus and cut our development costs 70%."$r2$,
    product_reviews_3 = $r3$Sophie M., Marketing Manager: "Shopify's marketing tools and app integrations transformed our customer acquisition."$r3$,
    product_related = $rel$["klaviyo", "mailchimp"]$rel$,
    product_geo_delivery = $geo$Cloud-based platform available globally. 99.99% uptime with CDN for fast loading worldwide.$geo$,
    product_policy_trust = $trust$PCI DSS Compliant • ISO 27001 • SOC 2 • 99.99% uptime • GDPR Compliant • 24/7 support$trust$
  WHERE slug = 'shopify' AND site_id = denver_site_id;

  -- 18. BIGCOMMERCE
  UPDATE public.products SET
    product_setup = $setup$Guided setup wizard. Launch professional stores in days without technical expertise.$setup$,
    product_icons = $icons$["No Transaction Fees", "Multi-Channel Selling", "Built-in SEO", "Scalable Platform"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Products: Unlimited; Transaction Fees: None; Integrations: 600+$specs$,
    product_long_description = $desc$<h2>Enterprise E-commerce Platform</h2><p>BigCommerce provides powerful e-commerce platform with no transaction fees, built-in features, and enterprise scalability. Sell online, on social media, and marketplaces from one platform.</p>$desc$,
    product_faq = $faq$[{"question": "How does BigCommerce compare to Shopify?", "answer": "BigCommerce has no transaction fees and more built-in features. Shopify has larger app ecosystem."},{"question": "Is BigCommerce suitable for large catalogs?", "answer": "Yes. BigCommerce handles unlimited products and complex catalogs better than most platforms."}]$faq$,
    product_reviews_1 = $r1$Thomas W., E-commerce Manager: "No transaction fees saved us thousands monthly compared to Shopify."$r1$,
    product_reviews_2 = $r2$Rebecca S., Digital Director: "BigCommerce's built-in features eliminated need for expensive apps."$r2$,
    product_reviews_3 = $r3$Kevin L., Store Owner: "Migrated 5,000 products from Magento. BigCommerce performance is excellent."$r3$,
    product_related = $rel$["shopify", "klaviyo", "mailchimp"]$rel$,
    product_geo_delivery = $geo$Cloud-based with global CDN. Available worldwide with excellent performance.$geo$,
    product_policy_trust = $trust$PCI DSS Level 1 • SOC 2 Type II • ISO 27001 • 99.99% uptime • GDPR Compliant$trust$
  WHERE slug = 'bigcommerce' AND site_id = denver_site_id;

  -- 19. WOOCOMMERCE
  UPDATE public.products SET
    product_setup = $setup$Self-hosted WordPress plugin. Setup complexity varies with hosting and requirements.$setup$,
    product_icons = $icons$["WordPress Integration", "Highly Customizable", "5000+ Extensions", "Full Control"]$icons$,
    product_specs = $specs$Platform: WordPress plugin; Hosting: Self-managed; Cost: Free (open source); Extensions: 5000+$specs$,
    product_long_description = $desc$<h2>WordPress E-commerce Plugin</h2><p>WooCommerce is the world's most popular open-source e-commerce platform. Turn your WordPress site into a fully functional online store with complete customization control.</p>$desc$,
    product_faq = $faq$[{"question": "Is WooCommerce really free?", "answer": "The core plugin is free and open source. You'll pay for hosting, domain, theme, and extensions."},{"question": "How does WooCommerce compare to Shopify?", "answer": "WooCommerce offers more control and customization. Shopify provides easier setup and managed hosting."}]$faq$,
    product_reviews_1 = $r1$Jennifer P., Developer: "WooCommerce's flexibility let us build exactly the custom store we envisioned."$r1$,
    product_reviews_2 = $r2$Mark D., Store Owner: "Lower costs than Shopify once we accounted for no monthly fees or transaction charges."$r2$,
    product_reviews_3 = $r3$Sarah T., Agency Owner: "We build client stores on WooCommerce. The customization possibilities are endless."$r3$,
    product_related = $rel$["shopify", "bigcommerce", "wordpress"]$rel$,
    product_geo_delivery = $geo$Self-hosted solution. Performance depends on your hosting provider choice.$geo$,
    product_policy_trust = $trust$Open Source • PCI DSS Compliance Available • Large Community • Extensive Documentation$trust$
  WHERE slug = 'woocommerce' AND site_id = denver_site_id;

  -- ============================================
  -- CLOUD & INFRASTRUCTURE (3 products)
  -- ============================================

  -- 20. AWS
  UPDATE public.products SET
    product_setup = $setup$Account creation immediate. Complex deployments require planning and expertise.$setup$,
    product_icons = $icons$["200+ Services", "Global Infrastructure", "Pay-as-you-go", "Industry Leader"]$icons$,
    product_specs = $specs$Services: 200+ cloud services; Regions: 30+ global; Pricing: Pay-per-use$specs$,
    product_long_description = $desc$<h2>Comprehensive Cloud Computing Platform</h2><p>AWS provides 200+ cloud services including compute, storage, databases, machine learning, and analytics. The world's most comprehensive cloud platform.</p>$desc$,
    product_faq = $faq$[{"question": "How does AWS compare to Azure and Google Cloud?", "answer": "AWS offers the most services and mature features—it pioneered cloud computing."},{"question": "Is AWS cost-effective?", "answer": "AWS pay-as-you-go model is cost-effective for variable workloads."}]$faq$,
    product_reviews_1 = $r1$Benjamin T., Cloud Architect: "AWS's service breadth let us build our entire platform on one provider."$r1$,
    product_reviews_2 = $r2$Rachel S., CTO: "We run 500+ EC2 instances across 5 regions. AWS infrastructure has been rock solid."$r2$,
    product_reviews_3 = $r3$Andrew M., DevOps Manager: "Migrating from on-premise to AWS eliminated our datacenter overhead."$r3$,
    product_related = $rel$["microsoft-azure", "google-cloud"]$rel$,
    product_geo_delivery = $geo$30+ global regions with 99+ availability zones. Deploy anywhere in the world.$geo$,
    product_policy_trust = $trust$300+ Compliance Certifications • SOC 1/2/3 • ISO 27001 • PCI DSS • HIPAA • FedRAMP$trust$
  WHERE slug = 'aws' AND site_id = denver_site_id;

  -- 21. GOOGLE CLOUD
  UPDATE public.products SET
    product_setup = $setup$Account setup immediate. Complex deployments benefit from professional services.$setup$,
    product_icons = $icons$["BigQuery Analytics", "Kubernetes Engine", "AI/ML Leader", "Global Network"]$icons$,
    product_specs = $specs$Services: 100+ cloud products; Regions: 35+ global; Specialties: Data analytics, AI/ML, Kubernetes$specs$,
    product_long_description = $desc$<h2>Cloud Platform Built for Innovation</h2><p>Google Cloud Platform leverages Google's infrastructure powering Search, Gmail, and YouTube. Leading capabilities in data analytics and artificial intelligence.</p>$desc$,
    product_faq = $faq$[{"question": "When should we choose Google Cloud over AWS or Azure?", "answer": "Choose Google Cloud for data analytics workloads (BigQuery excels) or AI/ML applications."},{"question": "Is Google Cloud enterprise-ready?", "answer": "Yes. Fortune 500 companies including Target, PayPal, and Twitter use Google Cloud."}]$faq$,
    product_reviews_1 = $r1$Melissa K., Data Engineering Lead: "BigQuery transformed our analytics capability. Querying petabytes in seconds."$r1$,
    product_reviews_2 = $r2$Jason P., ML Engineer: "Vertex AI unified our scattered ML workflows."$r2$,
    product_reviews_3 = $r3$Katherine S., Infrastructure Director: "GKE is the best Kubernetes experience available."$r3$,
    product_related = $rel$["aws", "microsoft-azure"]$rel$,
    product_geo_delivery = $geo$35+ global regions with over 100 availability zones. Google's premium network tier.$geo$,
    product_policy_trust = $trust$ISO 27001/27017/27018 • SOC 1/2/3 • PCI DSS • HIPAA • FedRAMP • 99.95-99.99% SLA$trust$
  WHERE slug = 'google-cloud' AND site_id = denver_site_id;

  -- 22. MICROSOFT AZURE
  UPDATE public.products SET
    product_setup = $setup$Account creation immediate. Integration with Microsoft 365 and Active Directory streamlines deployment.$setup$,
    product_icons = $icons$["200+ Services", "Hybrid Cloud Leader", "Microsoft Integration", "Enterprise Focus"]$icons$,
    product_specs = $specs$Services: 200+ cloud products; Regions: 60+ global; Specialties: Hybrid cloud, Windows workloads$specs$,
    product_long_description = $desc$<h2>Cloud Platform for Microsoft Ecosystems</h2><p>Microsoft Azure provides comprehensive cloud services with unmatched integration for organizations using Windows, Office 365, and Active Directory.</p>$desc$,
    product_faq = $faq$[{"question": "When should we choose Azure over AWS or Google Cloud?", "answer": "Choose Azure if you're heavily invested in Microsoft ecosystem."},{"question": "Does Azure offer licensing benefits?", "answer": "Yes. Azure Hybrid Benefit lets you use existing Windows Server licenses on Azure."}]$faq$,
    product_reviews_1 = $r1$Gregory F., Infrastructure Director: "Azure's Active Directory integration made our cloud migration seamless."$r1$,
    product_reviews_2 = $r2$Nicole R., Solutions Architect: "Azure Hybrid Benefit saved us hundreds of thousands annually."$r2$,
    product_reviews_3 = $r3$Patrick K., Development Manager: "Azure DevOps integration with our .NET development workflow is seamless."$r3$,
    product_related = $rel$["aws", "google-cloud", "microsoft-365"]$rel$,
    product_geo_delivery = $geo$60+ global regions—more than any cloud provider. Hybrid capabilities.$geo$,
    product_policy_trust = $trust$90+ Compliance Certifications • SOC 1/2/3 • ISO 27001 • FedRAMP High • HIPAA • PCI DSS$trust$
  WHERE slug = 'microsoft-azure' AND site_id = denver_site_id;

  -- ============================================
  -- HR & PEOPLE (6 products)
  -- ============================================

  -- 23. WORKDAY
  UPDATE public.products SET
    product_setup = $setup$Enterprise implementation typically 4-12 months depending on complexity.$setup$,
    product_icons = $icons$["Unified HCM Platform", "Always Current", "Machine Learning", "Global Ready"]$icons$,
    product_specs = $specs$Modules: HCM, Payroll, Talent, Time, Benefits; Users: Unlimited; Updates: Weekly$specs$,
    product_long_description = $desc$<h2>Enterprise Cloud for HR & Finance</h2><p>Workday provides unified enterprise cloud platform for human capital management, financial management, planning, and analytics.</p>$desc$,
    product_faq = $faq$[{"question": "Why choose Workday over Oracle or SAP?", "answer": "Workday is cloud-native and provides continuous updates (no disruptive upgrades)."},{"question": "What's the real cost of Workday?", "answer": "Typical enterprise pays $200-400 per employee annually for HCM."}]$faq$,
    product_reviews_1 = $r1$Elizabeth M., CHRO: "Workday unified our scattered HR systems across 15 countries."$r1$,
    product_reviews_2 = $r2$Thomas J., VP Finance: "Workday's financial management integrated seamlessly with HCM data."$r2$,
    product_reviews_3 = $r3$Maria S., Director of HR Technology: "The continuous update model is game-changing."$r3$,
    product_related = $rel$["bamboohr", "gusto"]$rel$,
    product_geo_delivery = $geo$Cloud platform available globally with data centers in multiple regions.$geo$,
    product_policy_trust = $trust$SOC 1/2 • ISO 27001 • FedRAMP Authorized • GDPR Compliant • 99.7% uptime SLA$trust$
  WHERE slug = 'workday' AND site_id = denver_site_id;

  -- 24. BAMBOOHR
  UPDATE public.products SET
    product_setup = $setup$Quick cloud setup. Most small to mid-market companies fully deployed within 2-4 weeks.$setup$,
    product_icons = $icons$["All-in-One HR", "Easy to Use", "Affordable", "Great Support"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Modules: Core HR, Applicant tracking, Onboarding, Time-off$specs$,
    product_long_description = $desc$<h2>HR Software for Small & Growing Businesses</h2><p>BambooHR provides user-friendly HR software for small to mid-market companies. Manage employee data, hiring, onboarding, and time off from one platform.</p>$desc$,
    product_faq = $faq$[{"question": "Is BambooHR suitable for our company size?", "answer": "BambooHR serves 10-1,000 employee organizations ideally."},{"question": "Does BambooHR include payroll?", "answer": "BambooHR offers optional payroll for U.S. companies as add-on service."}]$faq$,
    product_reviews_1 = $r1$Sarah P., HR Manager: "BambooHR transformed our scattered employee records into organized system."$r1$,
    product_reviews_2 = $r2$Michael C., Operations Director: "We evaluated Workday but it was overkill for our 200-person company."$r2$,
    product_reviews_3 = $r3$Jennifer K., CEO: "BambooHR's support is genuinely exceptional."$r3$,
    product_related = $rel$["gusto", "workday", "greenhouse"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS available globally. Primary focus on U.S. market with payroll service.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • Regular security audits • 99.9% uptime target$trust$
  WHERE slug = 'bamboohr' AND site_id = denver_site_id;

  -- 25. GREENHOUSE
  UPDATE public.products SET
    product_setup = $setup$Cloud deployment ready in days. Import existing candidates and configure workflows quickly.$setup$,
    product_icons = $icons$["Applicant Tracking", "Structured Hiring", "Interview Kits", "Analytics"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Features: ATS, Structured interviews, Scorecards; Integrations: 300+$specs$,
    product_long_description = $desc$<h2>Applicant Tracking & Recruiting Platform</h2><p>Greenhouse provides complete hiring platform with applicant tracking, structured interviews, and hiring analytics. Build better hiring processes and make data-driven decisions.</p>$desc$,
    product_faq = $faq$[{"question": "How does Greenhouse improve hiring quality?", "answer": "Structured interviews with standardized scorecards reduce bias and improve decision consistency."},{"question": "Can Greenhouse integrate with our HRIS?", "answer": "Yes. Greenhouse integrates with BambooHR, Workday, and all major HR systems."}]$faq$,
    product_reviews_1 = $r1$Laura K., Talent Acquisition: "Greenhouse transformed our hiring process. Time-to-hire dropped 30%."$r1$,
    product_reviews_2 = $r2$Marcus R., HR Director: "The structured interview tools eliminated hiring bias we didn't know we had."$r2$,
    product_reviews_3 = $r3$Diana S., Recruiting Manager: "Greenhouse analytics show exactly where our hiring funnel breaks down."$r3$,
    product_related = $rel$["bamboohr", "workday", "lever"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS available globally. Excellent performance worldwide.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • ISO 27001 • Regular security audits$trust$
  WHERE slug = 'greenhouse' AND site_id = denver_site_id;

  -- 26. GUSTO
  UPDATE public.products SET
    product_setup = $setup$Quick setup wizard. Run your first payroll within days of signup.$setup$,
    product_icons = $icons$["Full-Service Payroll", "Benefits Administration", "HR Tools", "Compliance"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Services: Payroll, Benefits, HR, Time tracking; Support: Expert team$specs$,
    product_long_description = $desc$<h2>All-in-One Payroll, Benefits & HR</h2><p>Gusto provides complete payroll, benefits, and HR platform for small to mid-size businesses. Automated payroll, health insurance, 401(k), and compliance—all in one place.</p>$desc$,
    product_faq = $faq$[{"question": "Is Gusto suitable for companies outside the U.S.?", "answer": "Gusto primarily serves U.S. companies. International payroll is limited."},{"question": "How does Gusto pricing work?", "answer": "Base fee ($40/month) plus per-employee fee ($6/month). Benefits administration included."}]$faq$,
    product_reviews_1 = $r1$Amanda T., Business Owner: "Gusto automated our entire payroll process. Saves us 10 hours monthly."$r1$,
    product_reviews_2 = $r2$Chris M., Controller: "Setting up 401(k) through Gusto was shockingly simple compared to traditional providers."$r2$,
    product_reviews_3 = $r3$Nina P., HR Manager: "Gusto's benefits marketplace simplified our health insurance shopping dramatically."$r3$,
    product_related = $rel$["bamboohr", "quickbooks", "xero"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS. Focused on U.S. market with full-service payroll and benefits.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • Bank-level security • Expert support included$trust$
  WHERE slug = 'gusto' AND site_id = denver_site_id;

  -- 27. DEEL
  UPDATE public.products SET
    product_setup = $setup$Quick account setup. Hire international contractors and employees in days, not months.$setup$,
    product_icons = $icons$["Global Payroll", "150+ Countries", "Compliance Automation", "Contractor Management"]$icons$,
    product_specs = $specs$Coverage: 150+ countries; Services: Payroll, Contracts, Compliance, Benefits; Currencies: 120+$specs$,
    product_long_description = $desc$<h2>Global Payroll & Compliance Platform</h2><p>Deel enables companies to hire anyone, anywhere with automated compliance, local contracts, and multi-currency payroll. Manage global teams and contractors from one platform.</p>$desc$,
    product_faq = $faq$[{"question": "How does Deel handle international compliance?", "answer": "Deel maintains legal entities in 150+ countries and automatically generates compliant local contracts."},{"question": "Can we pay contractors in their local currency?", "answer": "Yes. Deel supports 120+ currencies with competitive FX rates."}]$faq$,
    product_reviews_1 = $r1$Victoria L., Head of People: "Deel let us hire our first international employees without establishing foreign entities."$r1$,
    product_reviews_2 = $r2$Sam K., CEO: "Managing 40 contractors across 15 countries was chaos. Deel made it simple."$r2$,
    product_reviews_3 = $r3$Rachel B., Finance Director: "Deel's compliance automation eliminated legal risks we didn't fully understand before."$r3$,
    product_related = $rel$["gusto", "workday", "bamboohr"]$rel$,
    product_geo_delivery = $geo$Global coverage across 150+ countries. Cloud platform accessible worldwide.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • ISO 27001 • Local compliance in 150+ countries$trust$
  WHERE slug = 'deel' AND site_id = denver_site_id;

  -- 28. RIPPLING
  UPDATE public.products SET
    product_setup = $setup$Comprehensive setup. Typical deployment 2-4 weeks including IT and HR systems integration.$setup$,
    product_icons = $icons$["Unified IT & HR", "Device Management", "App Provisioning", "Global Payroll"]$icons$,
    product_specs = $specs$Platform: Unified HR + IT; Services: Payroll, Benefits, Device mgmt, App access; Countries: 90+$specs$,
    product_long_description = $desc$<h2>Unified Workforce Management Platform</h2><p>Rippling combines HR, IT, and finance into one system. Manage payroll, benefits, computers, and app access from single platform. Automate onboarding and offboarding completely.</p>$desc$,
    product_faq = $faq$[{"question": "How is Rippling different from Gusto or BambooHR?", "answer": "Rippling unifies HR and IT systems. Automatically provision laptops, email, and app access when employees are hired."},{"question": "Does Rippling work for international teams?", "answer": "Yes. Rippling supports payroll and compliance in 90+ countries."}]$faq$,
    product_reviews_1 = $r1$Michael W., Operations Director: "Rippling cut our employee onboarding time from 3 days to 3 hours."$r1$,
    product_reviews_2 = $r2$Ashley D., IT Manager: "Automating app provisioning with HR changes eliminated dozens of manual tasks monthly."$r2$,
    product_reviews_3 = $r3$Jordan T., CFO: "Rippling unified our HR and IT spending visibility. ROI was immediate."$r3$,
    product_related = $rel$["gusto", "bamboohr", "okta"]$rel$,
    product_geo_delivery = $geo$Cloud-based with global coverage. Payroll available in 90+ countries.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • ISO 27001 • Regular security audits$trust$
  WHERE slug = 'rippling' AND site_id = denver_site_id;

  -- ============================================
  -- FINANCE & ACCOUNTING (5 products)
  -- ============================================

  -- 29. EXPENSIFY
  UPDATE public.products SET
    product_setup = $setup$Quick signup. Start tracking expenses and submitting reports within hours.$setup$,
    product_icons = $icons$["SmartScan Receipt", "Auto-Categorization", "Approval Workflows", "Free Plan"]$icons$,
    product_specs = $specs$Deployment: Cloud + Mobile; Features: Receipt scanning, Mileage tracking, Corporate cards; Integrations: QuickBooks, Xero$specs$,
    product_long_description = $desc$<h2>Expense Management & Corporate Cards</h2><p>Expensify simplifies expense reporting with SmartScan receipt technology, automated approvals, and corporate card integration. Employees submit expenses in seconds; finance approves faster.</p>$desc$,
    product_faq = $faq$[{"question": "How does SmartScan work?", "answer": "Take photo of receipt. Expensify extracts merchant, amount, and date automatically using OCR."},{"question": "Is Expensify free?", "answer": "Free plan available for individuals. Paid plans ($5-9/user/month) add team features and integrations."}]$faq$,
    product_reviews_1 = $r1$Susan R., Finance Manager: "Expensify cut expense report processing time by 80%. Employees actually like using it."$r1$,
    product_reviews_2 = $r2$Tom L., Controller: "SmartScan accuracy is impressive. Rarely need manual corrections."$r2$,
    product_reviews_3 = $r3$Jackie W., Employee: "Finally an expense app that doesn't make me want to cry. So simple."$r3$,
    product_related = $rel$["quickbooks", "xero", "bill-com"]$rel$,
    product_geo_delivery = $geo$Cloud-based with mobile apps. Available globally with multi-currency support.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • PCI DSS Compliant • Bank-level encryption • GDPR Compliant$trust$
  WHERE slug = 'expensify' AND site_id = denver_site_id;

  -- 30. QUICKBOOKS
  UPDATE public.products SET
    product_setup = $setup$Quick setup wizard. Small businesses operational within hours. Complex setups may need accounting guidance.$setup$,
    product_icons = $icons$["#1 Small Business", "Invoicing", "Expense Tracking", "Payroll Add-on"]$icons$,
    product_specs = $specs$Deployment: Cloud or Desktop; Users: Up to 25; Features: Invoicing, Expenses, Reports, Inventory; Integrations: 650+$specs$,
    product_long_description = $desc$<h2>Small Business Accounting Software</h2><p>QuickBooks is America's #1 accounting software for small businesses. Manage invoices, expenses, payroll, and taxes from one platform. Simple enough for beginners, powerful enough for growth.</p>$desc$,
    product_faq = $faq$[{"question": "QuickBooks Online vs Desktop—which should I choose?", "answer": "Online is cloud-based, accessible anywhere, and gets automatic updates. Desktop offers more features but ties you to one computer."},{"question": "Can QuickBooks handle inventory?", "answer": "Yes. QuickBooks tracks inventory quantities, costs, and sales. Plus and Advanced plans include advanced inventory features."}]$faq$,
    product_reviews_1 = $r1$Maria D., Business Owner: "QuickBooks made accounting manageable for someone with zero accounting background."$r1$,
    product_reviews_2 = $r2$Frank S., Bookkeeper: "QuickBooks bank feeds and auto-categorization save hours monthly."$r2$,
    product_reviews_3 = $r3$Linda K., Controller: "QuickBooks grew with our business from 5 to 50 employees seamlessly."$r3$,
    product_related = $rel$["xero", "freshbooks", "gusto"]$rel$,
    product_geo_delivery = $geo$Cloud-based QuickBooks Online available in multiple countries. Desktop version U.S.-focused.$geo$,
    product_policy_trust = $trust$SOC 2 Certified • Bank-level encryption • Multi-factor authentication • Regular backups$trust$
  WHERE slug = 'quickbooks' AND site_id = denver_site_id;

  -- 31. XERO
  UPDATE public.products SET
    product_setup = $setup$Guided setup with accounting basics covered. Small businesses operational within days.$setup$,
    product_icons = $icons$["Beautiful Interface", "Bank Reconciliation", "Unlimited Users", "Mobile Apps"]$icons$,
    product_specs = $specs$Deployment: Cloud-based; Users: Unlimited; Features: Invoicing, Expenses, Bank feeds, Inventory; Integrations: 1000+$specs$,
    product_long_description = $desc$<h2>Beautiful Business Accounting Software</h2><p>Xero provides cloud accounting with beautiful interface and powerful features. Unlimited users, real-time collaboration, and bank reconciliation that actually works. Popular alternative to QuickBooks.</p>$desc$,
    product_faq = $faq$[{"question": "How does Xero compare to QuickBooks?", "answer": "Xero has better multi-currency support and unlimited users at all pricing tiers. QuickBooks has more U.S.-specific features."},{"question": "Does Xero include payroll?", "answer": "Payroll available as add-on in supported countries (US, UK, Australia, NZ). Integrates with Gusto for U.S. payroll."}]$faq$,
    product_reviews_1 = $r1$Oliver M., Accountant: "Xero's interface is genuinely beautiful. Clients actually enjoy using it."$r1$,
    product_reviews_2 = $r2$Emma T., Finance Director: "Unlimited users at every pricing tier is game-changer for collaborative accounting."$r2$,
    product_reviews_3 = $r3$Noah K., Business Owner: "Xero's multi-currency support handles our international business perfectly."$r3$,
    product_related = $rel$["quickbooks", "gusto", "bill-com"]$rel$,
    product_geo_delivery = $geo$Cloud-based with strong international focus. Available in 180+ countries with multi-currency.$geo$,
    product_policy_trust = $trust$ISO 27001 Certified • SOC 2 Type II • GDPR Compliant • Bank-level security • Daily backups$trust$
  WHERE slug = 'xero' AND site_id = denver_site_id;

  -- 32. FRESHBOOKS
  UPDATE public.products SET
    product_setup = $setup$Simple setup wizard. Freelancers and small businesses ready in minutes.$setup$,
    product_icons = $icons$["Easy Invoicing", "Time Tracking", "Expense Management", "Client Portal"]$icons$,
    product_specs = $specs$Deployment: Cloud-based; Focus: Service businesses, Freelancers; Features: Invoicing, Time, Expenses, Proposals$specs$,
    product_long_description = $desc$<h2>Accounting Software for Service Businesses</h2><p>FreshBooks makes invoicing and accounting simple for freelancers, consultants, and service businesses. Professional invoices, time tracking, expense management, and client portal—designed for simplicity.</p>$desc$,
    product_faq = $faq$[{"question": "Is FreshBooks suitable for product-based businesses?", "answer": "FreshBooks focuses on service businesses and lacks inventory management. Product businesses should consider QuickBooks or Xero."},{"question": "How does FreshBooks time tracking work?", "answer": "Track time by project/client via desktop, mobile, or browser. Time entries automatically flow to invoices."}]$faq$,
    product_reviews_1 = $r1$Claire P., Consultant: "FreshBooks invoicing is so simple. Clients pay faster with online payment option."$r1$,
    product_reviews_2 = $r2$Jake M., Freelance Designer: "Time tracking integration with invoicing saves me hours monthly."$r2$,
    product_reviews_3 = $r3$Monica S., Agency Owner: "Client portal professional. Clients can see project status and invoices anytime."$r3$,
    product_related = $rel$["quickbooks", "xero", "harvest"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS available globally. Primary focus on North American market.$geo$,
    product_policy_trust = $trust$Bank-level encryption • PCI DSS Compliant • Daily backups • 99.9% uptime • GDPR Compliant$trust$
  WHERE slug = 'freshbooks' AND site_id = denver_site_id;

  -- 33. BILL.COM
  UPDATE public.products SET
    product_setup = $setup$Cloud setup with bank and accounting integration. Most businesses operational within week.$setup$,
    product_icons = $icons$["AP Automation", "AR Management", "Approval Workflows", "Bank Integration"]$icons$,
    product_specs = $specs$Deployment: Cloud-based; Features: AP/AR automation, Approvals, Payments, Integrations: QuickBooks, Xero, NetSuite$specs$,
    product_long_description = $desc$<h2>Accounts Payable & Receivable Automation</h2><p>Bill.com automates accounts payable and receivable processes. Digital approvals, automated payments, and seamless accounting integration eliminate manual bill pay and invoicing workflows.</p>$desc$,
    product_faq = $faq$[{"question": "How does Bill.com save time?", "answer": "Vendors submit invoices electronically. Approval workflows route automatically. Payments process in bulk. Eliminates paper checks and manual data entry."},{"question": "What does Bill.com cost?", "answer": "Plans start at $45/month for AP essentials. Per-transaction fees apply for payments. Calculate based on your transaction volume."}]$faq$,
    product_reviews_1 = $r1$Patricia L., Controller: "Bill.com eliminated 90% of our paper check processing. Approval workflows caught errors we would have missed."$r1$,
    product_reviews_2 = $r2$Andrew C., Finance Manager: "Our AP team went from 3 people to 1 after implementing Bill.com. ROI was immediate."$r2$,
    product_reviews_3 = $r3$Melissa R., Accounting Manager: "Vendor management is so much easier. They submit invoices electronically and we pay with one click."$r3$,
    product_related = $rel$["quickbooks", "xero", "expensify"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS. Primary focus on U.S. market with domestic payments.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • Bank-level security • PCI DSS • Multi-factor authentication • FDIC insured$trust$
  WHERE slug = 'bill-com' AND site_id = denver_site_id;

  -- ============================================
  -- MARKETING & COMMUNICATION (2 products)
  -- ============================================

  -- 34. MAILCHIMP
  UPDATE public.products SET
    product_setup = $setup$Quick signup. Send your first email campaign within hours. Free plan available.$setup$,
    product_icons = $icons$["Email Marketing", "Automation", "Free Plan", "Easy Templates"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Features: Email campaigns, Automation, Landing pages, CRM; Free: Up to 500 contacts$specs$,
    product_long_description = $desc$<h2>Email Marketing & Automation Platform</h2><p>Mailchimp provides email marketing for businesses of all sizes. Create campaigns, automate workflows, and analyze results. Start free and scale as your audience grows.</p>$desc$,
    product_faq = $faq$[{"question": "Is Mailchimp's free plan really free forever?", "answer": "Yes. Free plan includes 500 contacts and 1,000 monthly emails with Mailchimp branding."},{"question": "Can Mailchimp handle e-commerce?", "answer": "Yes. Mailchimp integrates with Shopify, WooCommerce, and major platforms for abandoned cart emails and product recommendations."}]$faq$,
    product_reviews_1 = $r1$Jessica B., Marketing Manager: "Mailchimp's templates and drag-drop editor make professional emails easy."$r1$,
    product_reviews_2 = $r2$David H., Small Business Owner: "Started on free plan, grew to paid tier. Mailchimp scaled with our business perfectly."$r2$,
    product_reviews_3 = $r3$Amy L., E-commerce Manager: "Abandoned cart automation recovered thousands in sales monthly."$r3$,
    product_related = $rel$["klaviyo", "hubspot-crm", "shopify"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS available globally. Email deliverability optimized worldwide.$geo$,
    product_policy_trust = $trust$GDPR Compliant • SOC 2 Type II • 99.99% uptime • CAN-SPAM compliant • ISO 27001$trust$
  WHERE slug = 'mailchimp' AND site_id = denver_site_id;

  -- 35. KLAVIYO (Last product)
  UPDATE public.products SET
    product_setup = $setup$Quick integration with e-commerce platform. Start sending targeted emails within hours.$setup$,
    product_icons = $icons$["E-commerce Focus", "SMS Marketing", "Advanced Segmentation", "Revenue Attribution"]$icons$,
    product_specs = $specs$Deployment: Cloud SaaS; Channels: Email + SMS; Focus: E-commerce; Integrations: Shopify, BigCommerce, WooCommerce$specs$,
    product_long_description = $desc$<h2>Email & SMS Marketing for E-commerce</h2><p>Klaviyo provides email and SMS marketing built specifically for e-commerce. Advanced segmentation, revenue attribution, and deep integration with online stores drive measurable sales growth.</p>$desc$,
    product_faq = $faq$[{"question": "How is Klaviyo different from Mailchimp?", "answer": "Klaviyo is built for e-commerce with product recommendations, revenue tracking, and shopping behavior triggers. Mailchimp is more general-purpose."},{"question": "Does Klaviyo include SMS marketing?", "answer": "Yes. Email and SMS in one platform. Coordinate campaigns across channels with unified customer data."}]$faq$,
    product_reviews_1 = $r1$Taylor M., E-commerce Director: "Klaviyo's revenue attribution showed which emails actually drive sales. Game-changer for our strategy."$r1$,
    product_reviews_2 = $r2$Brandon S., Marketing Manager: "Abandoned cart flows recovered 15% of lost sales. ROI was 10x in first month."$r2$,
    product_reviews_3 = $r3$Courtney R., Store Owner: "Product recommendation emails from Klaviyo increased average order value 25%."$r3$,
    product_related = $rel$["mailchimp", "shopify", "bigcommerce"]$rel$,
    product_geo_delivery = $geo$Cloud-based SaaS with global email deliverability. SMS available in 200+ countries.$geo$,
    product_policy_trust = $trust$SOC 2 Type II • GDPR Compliant • TCPA Compliant (SMS) • ISO 27001 • 99.9% uptime$trust$
  WHERE slug = 'klaviyo' AND site_id = denver_site_id;

END $$;

-- ============================================
-- VERIFICATION QUERY
-- ============================================
SELECT 
  category,
  COUNT(*) as total_products,
  SUM(CASE WHEN product_setup IS NOT NULL AND product_setup != '' THEN 1 ELSE 0 END) as has_setup,
  SUM(CASE WHEN product_long_description IS NOT NULL AND product_long_description != '' THEN 1 ELSE 0 END) as has_description,
  SUM(CASE WHEN product_faq IS NOT NULL AND product_faq != '' THEN 1 ELSE 0 END) as has_faq,
  SUM(CASE WHEN product_reviews_1 IS NOT NULL AND product_reviews_1 != '' THEN 1 ELSE 0 END) as has_reviews
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com')
GROUP BY category
ORDER BY category;

-- Show individual product status
SELECT 
  slug,
  name,
  category,
  CASE WHEN product_setup IS NOT NULL THEN '✓' ELSE '✗' END as setup,
  CASE WHEN product_long_description IS NOT NULL THEN '✓' ELSE '✗' END as description,
  CASE WHEN product_faq IS NOT NULL THEN '✓' ELSE '✗' END as faq,
  CASE WHEN product_reviews_1 IS NOT NULL THEN '✓' ELSE '✗' END as reviews
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com')
ORDER BY sort_order, slug;
