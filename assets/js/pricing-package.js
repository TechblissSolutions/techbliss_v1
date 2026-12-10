// Data object for pricing plans
const pricingPlans = {
  googleWorkspace: {
    home: [
      {
        id: "gw-business-starter",
        title: "Business Starter",
        price: "₹2,500", // Updated price
        additionalInfo: "",
        benefits: [
          "Secure business email",
          "100 participant video meetings",
          "30 GB pooled storage per user",
          "Basic security and management controls",
        ],
      },
      {
        id: "gw-business-standard",
        title: "Business Standard",
        price: "₹10,500", // Updated price
        additionalInfo: "",
        benefits: [
          "Secure business email",
          "150 participant video meetings + recording",
          "2 TB pooled storage per user",
          "Enhanced security and management features",
        ],
      },
      {
        id: "gw-business-plus",
        title: "Business Plus",
        price: "₹15,000", // Updated price
        additionalInfo: "",
        benefits: [
          "Business email with eDiscovery & retention",
          "500 participant video meetings + attendance tracking",
          "5 TB pooled storage per user",
          "Advanced security and endpoint management",
        ],
      },
      {
        id: "gw-enterprise",
        title: "Enterprise",
        price: "Contact Sales for Pricing",
        additionalInfo: "",
        benefits: [
          "Business email with S/MIME encryption",
          "1000 participant video meetings + noise cancellation",
          "5 TB pooled storage per user (expandable)",
          "Comprehensive security, compliance, and support",
        ],
      },
    ],
    business: [
      {
        id: "gw-business-basic",
        title: "Google Workspace Basic Business",
        subtitle: "Startup Essentials",
        price: "₹1,200", // Updated price
        description: "Google Workspace essentials for small businesses",
        benefits: [
          "Business Email",
          "Video Meetings (100 participants)",
          "30GB Cloud Storage",
        ],
      },
      {
        id: "gw-business-standard",
        title: "Google Workspace Standard Business",
        subtitle: "Growth Plan",
        price: "₹2,000", // Updated price
        description: "Enhanced collaboration tools for growing businesses",
        benefits: [
          "Custom Business Email",
          "2TB Cloud Storage",
          "Advanced Security Controls",
        ],
      },
      {
        id: "gw-business-premium",
        title: "Google Workspace Premium Business",
        subtitle: "Advanced Business Package",
        price: "₹3,000", // Updated price
        description: "Advanced tools for enterprises",
        benefits: [
          "Priority Customer Support",
          "Enterprise Security Controls",
          "5TB Cloud Storage (Scalable)",
        ],
      },
    ],
  },
  microsoft365: {
    home: [
      {
        id: "m365-business-starter",
        title: "Business Starter",
        price: "₹2,760",
        additionalInfo: "",
        benefits: [
          "Secure business email",
          "100 participant video meetings",
          "30 GB pooled storage per user",
          "Basic security and management controls",
        ],
      },
      {
        id: "m365-business-standard",
        title: "Business Standard",
        price: "₹11,040",
        additionalInfo: "",
        benefits: [
          "Secure business email",
          "150 participant video meetings + recording",
          "2 TB pooled storage per user",
          "Enhanced security and management features",
        ],
      },
      {
        id: "m365-business-plus",
        title: "Business Plus",
        price: "₹16,560",
        additionalInfo: "",
        benefits: [
          "Business email with eDiscovery & retention",
          "500 participant video meetings + attendance tracking",
          "5 TB pooled storage per user",
          "Advanced security and endpoint management",
        ],
      },
      {
        id: "m365-enterprise",
        title: "Enterprise",
        price: "Contact Sales for Pricing",
        additionalInfo: "",
        benefits: [
          "Business email with S/MIME encryption",
          "1000 participant video meetings + noise cancellation",
          "5 TB pooled storage per user (expandable)",
          "Comprehensive security, compliance, and support",
        ],
      },
    ],
    business: [
      {
        id: "m365-business-basic",
        title: "Microsoft 365 Basic Business",
        subtitle: "Startup Essentials",
        price: "$15",
        description: "Microsoft 365 essentials for small businesses",
        benefits: [
          "Business Email",
          "Video Meetings (100 participants)",
          "30GB Cloud Storage",
        ],
      },
      {
        id: "m365-business-standard",
        title: "Microsoft 365 Standard Business",
        subtitle: "Growth Plan",
        price: "$25",
        description: "Enhanced collaboration tools for growing businesses",
        benefits: [
          "Custom Business Email",
          "2TB Cloud Storage",
          "Advanced Security Controls",
        ],
      },
      {
        id: "m365-business-premium",
        title: "Microsoft 365 Premium Business",
        subtitle: "Advanced Business Package",
        price: "$35",
        description: "Advanced tools for enterprises",
        benefits: [
          "Priority Customer Support",
          "Enterprise Security Controls",
          "5TB Cloud Storage (Scalable)",
        ],
      },
    ],
  },
  zohoMail: {
    business: [
      {
        id: "mail-lite",
        title: "Mail Lite",
        price: "₹59/user",
        additionalInfo: "",
        benefits: [
          "Mailbox Storage: ✅ 5GB / 10GB per user",
          "Attachment Limit: ✅ 25MB",
          "Custom Domain Email: ✅ Yes",
          "Email Forwarding & Filters: ✅ Yes",
          "IMAP/POP Support: ✅ Yes",
          "Mobile & Desktop Apps: ✅ Yes",
          "eDiscovery & Archiving: ❌",
          "End-to-End Encryption: ✅ Basic Encryption",
          "Zoho Workplace Apps (Docs, Sheet, Cliq, Meeting): ❌",
          "Delivery Time: Instant Setup",
        ],
      },
      {
        id: "mail-premium",
        title: "Mail Premium",
        price: "₹199/user",
        additionalInfo: "",
        benefits: [
          "Mailbox Storage: ✅ 50GB per user",
          "Attachment Limit: ✅ 1GB",
          "Custom Domain Email: ✅ Yes",
          "Email Forwarding & Filters: ✅ Yes",
          "IMAP/POP Support: ✅ Yes",
          "Mobile & Desktop Apps: ✅ Yes",
          "eDiscovery & Archiving: ✅ Yes",
          "End-to-End Encryption: ✅ Advanced Encryption",
          "Zoho Workplace Apps (Docs, Sheet, Cliq, Meeting): ❌",
          "Delivery Time: Instant Setup",
        ],
      },
      {
        id: "workplace-suite",
        title: "Workplace Suite",
        price: "₹399/user",
        additionalInfo: "",
        benefits: [
          "Mailbox Storage: ✅ 100GB per user",
          "Attachment Limit: ✅ 1GB",
          "Custom Domain Email: ✅ Yes",
          "Email Forwarding & Filters: ✅ Yes",
          "IMAP/POP Support: ✅ Yes",
          "Mobile & Desktop Apps: ✅ Yes",
          "eDiscovery & Archiving: ✅ Yes",
          "End-to-End Encryption: ✅ AI-Powered Security",
          "Zoho Workplace Apps (Docs, Sheet, Cliq, Meeting): ✅ Yes",
          "Delivery Time: Instant Setup",
        ],
      },
    ],
  },

  /*///////// services \\\\\\\\\\\\\ */
  graphicDesign: {
    business: [
      {
        id: "graphic-basic",
        title: "Basic Package",
        price: "₹5,000",
        additionalInfo: "",
        benefits: [
          "Logo Design: 2 concepts, 2 revisions",
          "Business Card: 1 design, print-ready file",
          "Social Media Posts: 5 static posts",
          "Brochure/Flyer: 1-page flyer",
          "Website UI Design: ❌",
          "Packaging Design: ❌",
          "Delivery Time: 3-5 days",
        ],
      },
      {
        id: "graphic-standard",
        title: "Standard Package",
        price: "₹12,000",
        additionalInfo: "",
        benefits: [
          "Logo Design: 3 concepts, 4 revisions",
          "Business Card: 2 design options, editable files",
          "Social Media Posts: 10 static posts",
          "Brochure/Flyer: 4-page brochure",
          "Website UI Design: 3-page UI design",
          "Packaging Design: 1 packaging design",
          "Delivery Time: 7-10 days",
        ],
      },
      {
        id: "graphic-premium",
        title: "Premium Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "Logo Design: 5 concepts, unlimited revisions",
          "Business Card: 3 design options, editable + print files",
          "Social Media Posts: 15 posts (mix of static & animated)",
          "Brochure/Flyer: 8-page company profile",
          "Website UI Design: 5-page UI design",
          "Packaging Design: 2 packaging designs",
          "Delivery Time: 12-15 days",
        ],
      },
    ],
  },
  mobileApp: {
    business: [
      {
        id: "mobile-basic",
        title: "Basic Package",
        price: "₹30,000 - ₹50,000",
        additionalInfo: "",
        benefits: [
          "Platform: Android OR iOS (Single)",
          "App Type: Simple (Basic UI, Static)",
          "UI/UX Design: Basic Template",
          "Features: 3-5 Screens, Basic Forms",
          "Backend: No Backend",
          "Admin Panel: No",
          "Database: No",
          "Push Notifications: No",
          "Payment Gateway: No",
          "Security Features: Basic App Security",
          "Delivery Time: 3-4 Weeks",
          "Post-Launch Support: 1 Month Free Support",
        ],
      },
      {
        id: "mobile-standard",
        title: "Standard Package",
        price: "₹80,000 - ₹1,50,000",
        additionalInfo: "",
        benefits: [
          "Platform: Android & iOS (Hybrid)",
          "App Type: Business (Database, API)",
          "UI/UX Design: Custom UI/UX Design",
          "Features: 6-12 Screens, API Integration",
          "Backend: Basic Backend (Firebase/API)",
          "Admin Panel: Basic Admin Dashboard",
          "Database: Firebase/MySQL",
          "Push Notifications: Yes",
          "Payment Gateway: Yes (Basic)",
          "Security Features: Standard Encryption",
          "Delivery Time: 6-8 Weeks",
          "Post-Launch Support: 3 Months Free Support",
        ],
      },
      {
        id: "mobile-premium",
        title: "Premium Package",
        price: "₹2,00,000+",
        additionalInfo: "",
        benefits: [
          "Platform: Android & iOS (Native)",
          "App Type: Advanced (AI, AR/VR, Custom Features)",
          "UI/UX Design: Premium UI/UX + Animations",
          "Features: 12+ Screens, Complex Features",
          "Backend: Advanced Backend (Custom Server)",
          "Admin Panel: Advanced Admin Panel",
          "Database: Scalable DB (SQL/NoSQL)",
          "Push Notifications: Yes, Advanced Automation",
          "Payment Gateway: Yes (Multiple Payment Options)",
          "Security Features: High-Level Security (2FA, SSL)",
          "Delivery Time: 10-12 Weeks",
          "Post-Launch Support: 6 Months Free Support",
        ],
      },
    ],
  },
  ecommerce: {
    business: [
      {
        id: "ecommerce-basic",
        title: "Basic Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Design & Theme: Pre-designed template, limited customization",
          "Product Listings: Up to 50 products",
          "Payment Gateway Integration: Single payment gateway integration",
          "Shopping Cart & Checkout: Standard cart and checkout flow",
          "CMS & Inventory Management: Basic Content Management System (CMS)",
          "Mobile Responsive: Yes",
          "Security: Basic SSL certificate",
          "SEO & Digital Marketing: Basic SEO setup",
          "Delivery Time: 4-6 Weeks",
          "Post-Launch Support: 1 Month Free Support",
        ],
      },
      {
        id: "ecommerce-standard",
        title: "Standard Package",
        price: "₹1,00,000",
        additionalInfo: "",
        benefits: [
          "Design & Theme: Semi-custom template with branding tweaks",
          "Product Listings: Up to 200 products",
          "Payment Gateway Integration: Multiple gateway options",
          "Shopping Cart & Checkout: Advanced cart with upsell options",
          "CMS & Inventory Management: Advanced CMS with inventory management features",
          "Mobile Responsive: Yes",
          "Security: SSL + standard security setup",
          "SEO & Digital Marketing: SEO + integrated marketing tools",
          "Delivery Time: 8-10 Weeks",
          "Post-Launch Support: 3 Months Free Support",
        ],
      },
      {
        id: "ecommerce-premium",
        title: "Premium Package",
        price: "₹2,00,000+",
        additionalInfo: "",
        benefits: [
          "Design & Theme: Fully custom design tailored to your brand",
          "Product Listings: Unlimited products",
          "Payment Gateway Integration: Multiple gateways with advanced options",
          "Shopping Cart & Checkout: Optimized checkout with abandoned cart recovery",
          "CMS & Inventory Management: Fully custom CMS with extensive functionalities",
          "Mobile Responsive: Yes, optimized for all devices",
          "Security: Advanced security with PCI compliance",
          "SEO & Digital Marketing: Comprehensive SEO strategy and digital marketing tools",
          "Delivery Time: 12-16 Weeks",
          "Post-Launch Support: 6 Months Free Support",
        ],
      },
    ],
  },
  website: {
    business: [
      {
        id: "website-basic",
        title: "Basic Package",
        price: "₹5,000",
        additionalInfo: "",
        benefits: [
          "Pages: Up to 3 Pages",
          "Design: Basic UI, Template-Based",
          "Responsive Design: ✅",
          "Contact Form: ❌",
          "SEO Friendly: ❌",
          "Domain & Hosting: ❌",
          "Delivery Time: 3-5 Days",
        ],
      },
      {
        id: "website-standard",
        title: "Standard Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "Pages: Up to 5 Pages",
          "Design: Custom Design",
          "Responsive Design: ✅",
          "Contact Form: ✅",
          "SEO Friendly: ✅",
          "Domain & Hosting: 1 Year Free",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "website-premium",
        title: "Premium Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Pages: Up to 10 Pages",
          "Design: Fully Customized UI",
          "Responsive Design: ✅",
          "Contact Form: ✅",
          "SEO Friendly: ✅",
          "Domain & Hosting: 1 Year Free",
          "Delivery Time: 10-15 Days",
        ],
      },
    ],
  },
  seo: {
    business: [
      {
        id: "seo-basic",
        title: "Basic Package",
        price: "₹5,000",
        additionalInfo: "",
        benefits: [
          "On-Page SEO: ✅ Basic Optimization",
          "Off-Page SEO: ✅ Basic Backlinking",
          "Local SEO: ✅ Google My Business Setup",
          "Technical SEO: ✅ Basic Fixes",
          "Keyword Research: ✅ Basic (10 Keywords)",
          "SEO Content Writing: ❌",
          "Competitor Analysis: ❌",
          "Monthly Reports: ✅",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "seo-standard",
        title: "Standard Package",
        price: "₹12,000",
        additionalInfo: "",
        benefits: [
          "On-Page SEO: ✅ Advanced Optimization",
          "Off-Page SEO: ✅ High-Authority Backlinks",
          "Local SEO: ✅ Local Listings & Reviews",
          "Technical SEO: ✅ Speed Optimization & Indexing",
          "Keyword Research: ✅ Advanced (30 Keywords)",
          "SEO Content Writing: ✅ Blog & Web Content",
          "Competitor Analysis: ✅ Basic Analysis",
          "Monthly Reports: ✅ Advanced Reports",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "seo-premium",
        title: "Premium Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "On-Page SEO: ✅ Full Optimization & Content Strategy",
          "Off-Page SEO: ✅ Premium Link Building & Guest Posts",
          "Local SEO: ✅ Hyperlocal Targeting & Local Citations",
          "Technical SEO: ✅ Advanced Site Audit & Fixes",
          "Keyword Research: ✅ Pro-Level (50+ Keywords)",
          "SEO Content Writing: ✅ Blog, Web Content & Landing Pages",
          "Competitor Analysis: ✅ In-Depth Competitive Research",
          "Monthly Reports: ✅ Custom Reports & Strategy Suggestions",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  smm: {
    business: [
      {
        id: "smm-basic",
        title: "Basic Package",
        price: "₹8,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: 1 (Facebook or Instagram)",
          "Paid Ads Management: ❌",
          "Ad Types: ❌",
          "Content Calendar: 8 Posts",
          "Engagement: ✅ Basic",
          "ORM: ✅ Monitoring Only",
          "Competitor Analysis: ❌",
          "Influencer Collaboration: ❌",
          "Monthly Reports: ✅ Basic",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "smm-standard",
        title: "Standard Package",
        price: "₹18,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: 2 (FB + Instagram or LinkedIn)",
          "Paid Ads Management: ₹10K Ad Budget Handling",
          "Ad Types: Traffic & Engagement Ads",
          "Content Calendar: 12 Posts",
          "Engagement: ✅ Advanced",
          "ORM: ✅ Reviews & DMs Management",
          "Competitor Analysis: ✅ Basic",
          "Influencer Collaboration: ❌",
          "Monthly Reports: ✅ Advanced",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "smm-premium",
        title: "Premium Package",
        price: "₹35,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: 3+ (FB, IG, LinkedIn, Twitter, etc.)",
          "Paid Ads Management: ₹25K+ Ad Budget Handling",
          "Ad Types: Conversion, Retargeting & Lead Generation Ads",
          "Content Calendar: 20+ Posts",
          "Engagement: ✅ Pro-Level (Community Building)",
          "ORM: ✅ Proactive ORM & Crisis Management",
          "Competitor Analysis: ✅ Detailed Insights",
          "Influencer Collaboration: ✅ Brand Partnerships",
          "Monthly Reports: ✅ Custom Reporting & Insights",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  pMarketing: {
    business: [
      {
        id: "pMarketing-basic",
        title: "Basic Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: Google Ads (Search)",
          "Search Engine Marketing (SEM): ✅ Basic (Keyword-Based)",
          "Google Ads Budget Handling: Up to ₹50K",
          "YouTube Ads: ❌",
          "Display Ads: ❌",
          "Conversion Tracking: ✅ Basic",
          "Landing Page Creation: ❌",
          "Competitor Ad Analysis: ❌",
          "A/B Testing: ❌",
          "Monthly Reports: ✅",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "pMarketing-standard",
        title: "Standard Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: Google Ads + YouTube",
          "Search Engine Marketing (SEM): ✅ Advanced (Keyword & Audience Targeting)",
          "Google Ads Budget Handling: Up to ₹1.5L",
          "YouTube Ads: ✅ Video Campaigns",
          "Display Ads: ✅ Basic",
          "Conversion Tracking: ✅ Advanced",
          "Landing Page Creation: ✅ Basic (1 Page)",
          "Competitor Ad Analysis: ✅ Basic",
          "A/B Testing: ✅ Ad Creatives & Copy",
          "Monthly Reports: ✅ Advanced Analytics",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "pMarketing-premium",
        title: "Premium Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: Google Ads, YouTube, Display Network",
          "Search Engine Marketing (SEM): ✅ Full-Funnel Strategy (Search, Display, Shopping, Retargeting)",
          "Google Ads Budget Handling: ₹3L+",
          "YouTube Ads: ✅ Advanced YouTube Ads (Pre-roll, Bumper, Skippable)",
          "Display Ads: ✅ Advanced Strategy",
          "Conversion Tracking: ✅ AI-Driven Optimization",
          "Landing Page Creation: ✅ Custom Landing Pages",
          "Competitor Ad Analysis: ✅ Detailed Insights",
          "A/B Testing: ✅ Multiple Ad Variations & Funnels",
          "Monthly Reports: ✅ In-Depth Data-Driven Reports",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  ecommerceMarketing: {
    business: [
      {
        id: "ecommerceMarketing-basic",
        title: "Basic Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: 1 (Amazon or Flipkart)",
          "Product Listing Optimization: ✅ Basic Titles & Descriptions",
          "Amazon & Flipkart Ads (PPC): ❌",
          "Shopify Store Management: ❌",
          "Conversion Rate Optimization (CRO): ❌",
          "Competitor Analysis: ❌",
          "Influencer Marketing: ❌",
          "Retargeting & Email Marketing: ❌",
          "Monthly Reports: ✅ Basic Sales Report",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "ecommerceMarketing-standard",
        title: "Standard Package",
        price: "₹30,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: 2 (Amazon + Flipkart or Shopify)",
          "Product Listing Optimization: ✅ Advanced SEO-Optimized Listings",
          "Amazon & Flipkart Ads (PPC): ₹50K Ad Budget Handling",
          "Shopify Store Management: ✅ Basic Store Setup",
          "Conversion Rate Optimization (CRO): ✅ Heatmaps & UX Fixes",
          "Competitor Analysis: ✅ Basic",
          "Influencer Marketing: ✅ Micro-Influencer Collabs",
          "Retargeting & Email Marketing: ✅ Abandoned Cart Recovery",
          "Monthly Reports: ✅ Detailed Performance Analysis",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "ecommerceMarketing-premium",
        title: "Premium Package",
        price: "₹60,000",
        additionalInfo: "",
        benefits: [
          "Platforms Covered: 3+ (Amazon, Flipkart, Shopify, Custom Store)",
          "Product Listing Optimization: ✅ A+ Content, Bullet Points & Enhanced SEO",
          "Amazon & Flipkart Ads (PPC): ₹1L+ Ad Budget Handling",
          "Shopify Store Management: ✅ Advanced Store Optimization & CRO",
          "Conversion Rate Optimization (CRO): ✅ Full Sales Funnel Optimization",
          "Competitor Analysis: ✅ Advanced (Pricing, Ads, Keywords)",
          "Influencer Marketing: ✅ Celebrity & Macro-Influencers",
          "Retargeting & Email Marketing: ✅ Advanced Retargeting & Personalized Emails",
          "Monthly Reports: ✅ Pro-Level Data & ROI Optimization",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  sAndI: {
    business: [
      {
        id: "sAndI-basic",
        title: "Basic Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "Google Workspace Setup: ✅ Basic (Emails, Drive)",
          "CRM Setup: ❌",
          "ERP Integration: ❌",
          "SaaS Software Setup: ✅ Basic User Access",
          "Data Migration & Backup: ❌",
          "Custom Workflows & Automation: ❌",
          "Security & Compliance Setup: ✅ Basic",
          "Training & Documentation: ❌",
          "Delivery Time: 3-5 Days",
        ],
      },
      {
        id: "sAndI-standard",
        title: "Standard Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "Google Workspace Setup: ✅ Advanced (Meet, Docs, Admin Setup)",
          "CRM Setup: ✅ Standard CRM (HubSpot, Zoho)",
          "ERP Integration: ❌",
          "SaaS Software Setup: ✅ API Integrations",
          "Data Migration & Backup: ✅ Cloud Migration",
          "Custom Workflows & Automation: ✅ Zapier & Basic Automation",
          "Security & Compliance Setup: ✅ Two-Factor, Access Controls",
          "Training & Documentation: ✅ User Training Guide",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "sAndI-premium",
        title: "Premium Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Google Workspace Setup: ✅ Full Deployment & Custom Policies",
          "CRM Setup: ✅ Custom CRM Setup & Automation",
          "ERP Integration: ✅ ERP Implementation (SAP, Odoo, Tally)",
          "SaaS Software Setup: ✅ Custom Development & White-Label Solutions",
          "Data Migration & Backup: ✅ Advanced Data Migration & Security",
          "Custom Workflows & Automation: ✅ Advanced Process Automation",
          "Security & Compliance Setup: ✅ Advanced Compliance (GDPR, ISO)",
          "Training & Documentation: ✅ Live Training & Ongoing Support",
          "Delivery Time: 15-20 Days",
        ],
      },
    ],
  },
  dataMigrationIntegration: {
    business: [
      {
        id: "dataMigrationIntegration-basic",
        title: "Basic Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Cloud Migration: ✅ Basic Setup (Small Data)",
          "Server Transfers: ✅ Basic (Shared to VPS)",
          "SaaS Migration: ❌",
          "Database Migration: ❌",
          "Integration with Existing Systems: ❌",
          "Security & Compliance Checks: ✅ Basic",
          "Backup & Disaster Recovery: ❌",
          "Testing & Validation: ✅ Basic Tests",
          "Post-Migration Support: 7 Days",
          "Delivery Time: 3-5 Days",
        ],
      },
      {
        id: "dataMigrationIntegration-standard",
        title: "Standard Package",
        price: "₹35,000",
        additionalInfo: "",
        benefits: [
          "Cloud Migration: ✅ Mid-Level Workloads",
          "Server Transfers: ✅ VPS to Dedicated",
          "SaaS Migration: ✅ Standard Migration",
          "Database Migration: ✅ MySQL/PostgreSQL Migration",
          "Integration with Existing Systems: ✅ API-Based Integration",
          "Security & Compliance Checks: ✅ Data Encryption & Compliance",
          "Backup & Disaster Recovery: ✅ Backup Before Migration",
          "Testing & Validation: ✅ Performance Testing",
          "Post-Migration Support: 30 Days",
          "Delivery Time: 7-15 Days",
        ],
      },
      {
        id: "dataMigrationIntegration-premium",
        title: "Premium Package",
        price: "₹75,000",
        additionalInfo: "",
        benefits: [
          "Cloud Migration: ✅ Enterprise-Level Migration",
          "Server Transfers: ✅ Multi-Server & Global Transfers",
          "SaaS Migration: ✅ Multi-Platform SaaS Migration",
          "Database Migration: ✅ Large-Scale & Multi-DB Migration",
          "Integration with Existing Systems: ✅ Advanced Custom API & Middleware",
          "Security & Compliance Checks: ✅ Full Audit (GDPR, HIPAA, ISO)",
          "Backup & Disaster Recovery: ✅ Automated Backups & Disaster Recovery Setup",
          "Testing & Validation: ✅ Full Load & Stress Testing",
          "Post-Migration Support: 60 Days",
          "Delivery Time: 20-30 Days",
        ],
      },
    ],
  },
  managedITSupport: {
    business: [
      {
        id: "managedITSupport-basic",
        title: "Basic Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "IT Helpdesk Support: ✅ Basic (Email & Remote Support)",
          "Cybersecurity Monitoring: ✅ Firewall Setup",
          "Software & Hardware Support: ✅ Basic Fixes",
          "Cloud & Server Management: ❌",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "managedITSupport-standard",
        title: "Standard Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "IT Helpdesk Support: ✅ 24/7 Support",
          "Cybersecurity Monitoring: ✅ Advanced Threat Detection",
          "Software & Hardware Support: ✅ Troubleshooting & Updates",
          "Cloud & Server Management: ✅ Cloud Backup & Sync",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "managedITSupport-premium",
        title: "Premium Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "IT Helpdesk Support: ✅ Dedicated IT Team",
          "Cybersecurity Monitoring: ✅ Full-Scale Security Audit",
          "Software & Hardware Support: ✅ Enterprise-Level Maintenance",
          "Cloud & Server Management: ✅ Full Cloud Infra Management",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  employeeTraining: {
    business: [
      {
        id: "employeeTraining-basic",
        title: "Basic Package",
        price: "₹5,000",
        additionalInfo: "",
        benefits: [
          "Workshops & Webinars: ✅ Basic Sessions",
          "Certifications: ❌",
          "Product Training: ✅ Software Basics",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "employeeTraining-standard",
        title: "Standard Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Workshops & Webinars: ✅ Industry Experts",
          "Certifications: ✅ Recognized Certifications",
          "Product Training: ✅ Hands-on Training",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "employeeTraining-premium",
        title: "Premium Package",
        price: "₹30,000",
        additionalInfo: "",
        benefits: [
          "Workshops & Webinars: ✅ Custom Corporate Training",
          "Certifications: ✅ Partnered with Institutions",
          "Product Training: ✅ Full Custom Product Mastery",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  aiChatbots: {
    business: [
      {
        id: "aiChatbots-basic",
        title: "Basic Package",
        price: "₹20,000",
        additionalInfo: "",
        benefits: [
          "Platform: WhatsApp Only",
          "Chatbot Functionality: ✅ Predefined Responses",
          "Lead Generation & Sales: ❌",
          "Support & Ticketing: ✅ FAQ & Ticketing",
          "Delivery Time: 10-15 Days",
        ],
      },
      {
        id: "aiChatbots-standard",
        title: "Standard Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Platform: Website + WhatsApp",
          "Chatbot Functionality: ✅ AI-Powered Chatbot",
          "Lead Generation & Sales: ✅ Basic Lead Capture",
          "Support & Ticketing: ✅ Advanced AI Support",
          "Delivery Time: 20-30 Days",
        ],
      },
      {
        id: "aiChatbots-premium",
        title: "Premium Package",
        price: "₹1,00,000",
        additionalInfo: "",
        benefits: [
          "Platform: Omni-Channel (Website, WhatsApp, Socials)",
          "Chatbot Functionality: ✅ Full AI NLP & Automation",
          "Lead Generation & Sales: ✅ Smart AI-Driven Sales Process",
          "Support & Ticketing: ✅ Full CRM Integration",
          "Delivery Time: 30-45 Days",
        ],
      },
    ],
  },
  aiLeadGeneration: {
    business: [
      {
        id: "aiLeadGeneration-basic",
        title: "Basic Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Lead Sources: LinkedIn & Email",
          "Predictive Analysis: ❌",
          "Automated Outreach: ✅ Email Sequences",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "aiLeadGeneration-standard",
        title: "Standard Package",
        price: "₹35,000",
        additionalInfo: "",
        benefits: [
          "Lead Sources: Website & Socials",
          "Predictive Analysis: ✅ AI-Based Lead Scoring",
          "Automated Outreach: ✅ AI Chatbots",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "aiLeadGeneration-premium",
        title: "Premium Package",
        price: "₹75,000",
        additionalInfo: "",
        benefits: [
          "Lead Sources: Full Omni-Channel",
          "Predictive Analysis: ✅ Smart Retargeting",
          "Automated Outreach: ✅ Personalized AI Calls & Ads",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  aiInfluencers: {
    business: [
      {
        id: "aiInfluencers-basic",
        title: "Basic Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "Video Avatars: ✅ Basic AI Avatar",
          "AI-Generated Content: ✅ Scripted AI Videos",
          "Brand Integration: ❌",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "aiInfluencers-standard",
        title: "Standard Package",
        price: "₹75,000",
        additionalInfo: "",
        benefits: [
          "Video Avatars: ✅ Lifelike AI Avatar",
          "AI-Generated Content: ✅ Interactive AI Videos",
          "Brand Integration: ✅ Custom Branding",
          "Delivery Time: 15-20 Days",
        ],
      },
      {
        id: "aiInfluencers-premium",
        title: "Premium Package",
        price: "₹1,50,000",
        additionalInfo: "",
        benefits: [
          "Video Avatars: ✅ Custom AI Clone",
          "AI-Generated Content: ✅ Full Digital AI Persona",
          "Brand Integration: ✅ Personalized AI for Brand",
          "Delivery Time: 30+ Days",
        ],
      },
    ],
  },
  aiGeneratedContent: {
    business: [
      {
        id: "aiGeneratedContent-basic",
        title: "Basic Package",
        price: "₹5,000",
        additionalInfo: "",
        benefits: [
          "Type of Content: Text & Image",
          "Customization: Basic",
          "Delivery Time: 2-3 Days",
        ],
      },
      {
        id: "aiGeneratedContent-standard",
        title: "Standard Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Type of Content: Video & Audio",
          "Customization: Advanced",
          "Delivery Time: 5-7 Days",
        ],
      },
      {
        id: "aiGeneratedContent-premium",
        title: "Premium Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Type of Content: Fully Custom AI Model",
          "Customization: Custom AI Training",
          "Delivery Time: 10-15 Days",
        ],
      },
    ],
  },
  /*///////// More \\\\\\\\\\\\\ */
  leadGeneration: {
    business: [
      {
        id: "leadGeneration-basic",
        title: "Basic Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "Target Audience: Local B2C",
          "Lead Outreach Channels: LinkedIn OR Email",
          "Personalization: ❌",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "leadGeneration-standard",
        title: "Standard Package",
        price: "₹30,000",
        additionalInfo: "",
        benefits: [
          "Target Audience: National B2B & B2C",
          "Lead Outreach Channels: LinkedIn + Email",
          "Personalization: ✅ Medium",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "leadGeneration-premium",
        title: "Premium Package",
        price: "₹60,000",
        additionalInfo: "",
        benefits: [
          "Target Audience: Global B2B & High-Value Clients",
          "Lead Outreach Channels: Omni-Channel (LinkedIn, Email, WhatsApp, Calls)",
          "Personalization: ✅ High",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  inboundContentMarketing: {
    business: [
      {
        id: "inboundContentMarketing-basic",
        title: "Basic Package",
        price: "₹8,000",
        additionalInfo: "",
        benefits: [
          "Content Types: SEO Blogs & Articles",
          "Keyword Research: ✅ Basic",
          "Content Promotion: ❌",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "inboundContentMarketing-standard",
        title: "Standard Package",
        price: "₹20,000",
        additionalInfo: "",
        benefits: [
          "Content Types: Whitepapers, Case Studies",
          "Keyword Research: ✅ Advanced",
          "Content Promotion: ✅ Social Sharing",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "inboundContentMarketing-premium",
        title: "Premium Package",
        price: "₹40,000",
        additionalInfo: "",
        benefits: [
          "Content Types: Thought Leadership & PR Content",
          "Keyword Research: ✅ Expert SEO Targeting",
          "Content Promotion: ✅ Full Distribution (SEO + Socials)",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  conversionRateOptimization: {
    business: [
      {
        id: "conversionRateOptimization-basic",
        title: "Basic Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Landing Page Optimization: ✅ Basic UI Fixes",
          "A/B Testing: ❌",
          "Funnel Setup: ❌",
          "Delivery Time: 5-7 Days",
        ],
      },
      {
        id: "conversionRateOptimization-standard",
        title: "Standard Package",
        price: "₹35,000",
        additionalInfo: "",
        benefits: [
          "Landing Page Optimization: ✅ Advanced UX Tweaks",
          "A/B Testing: ✅ Ad Copy & UX Testing",
          "Funnel Setup: ✅ Retargeting & Analytics",
          "Delivery Time: 10-15 Days",
        ],
      },
      {
        id: "conversionRateOptimization-premium",
        title: "Premium Package",
        price: "₹75,000",
        additionalInfo: "",
        benefits: [
          "Landing Page Optimization: ✅ Custom High-Conversion Design",
          "A/B Testing: ✅ Full Sales Funnel Optimization",
          "Funnel Setup: ✅ AI-Powered Smart Funnels",
          "Delivery Time: 20+ Days",
        ],
      },
    ],
  },
  mediaAndPrintMarketing: {
    business: [
      {
        id: "mediaAndPrintMarketing-basic",
        title: "Basic Package",
        price: "₹20,000",
        additionalInfo: "",
        benefits: [
          "Press Release (PR): ✅ Basic PR in Local Media",
          "Magazine Ads: ❌",
          "Newspaper Mentions: ✅ Small Column Feature",
          "TV & Radio Promotions: ❌",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "mediaAndPrintMarketing-standard",
        title: "Standard Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Press Release (PR): ✅ Regional & Online PR",
          "Magazine Ads: ✅ Featured in Business Magazines",
          "Newspaper Mentions: ✅ Half-Page Ad",
          "TV & Radio Promotions: ✅ Local TV/Radio",
          "Delivery Time: 15-20 Days",
        ],
      },
      {
        id: "mediaAndPrintMarketing-premium",
        title: "Premium Package",
        price: "₹1,00,000",
        additionalInfo: "",
        benefits: [
          "Press Release (PR): ✅ National & International PR",
          "Magazine Ads: ✅ Cover Story & Full Page Ad",
          "Newspaper Mentions: ✅ Full-Page Premium Ad",
          "TV & Radio Promotions: ✅ National Media Coverage",
          "Delivery Time: 30+ Days",
        ],
      },
    ],
  },
  celebrityInfluencerCollaborations: {
    business: [
      {
        id: "celebrityInfluencerCollaborations-basic",
        title: "Basic Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Influencer Type: Micro-Influencers (10K-100K)",
          "Platform: Instagram/TikTok",
          "Content Deliverables: ✅ 1 Video + 1 Post",
          "Product Sponsorship: ❌",
          "Delivery Time: 10-15 Days",
        ],
      },
      {
        id: "celebrityInfluencerCollaborations-standard",
        title: "Standard Package",
        price: "₹1,50,000",
        additionalInfo: "",
        benefits: [
          "Influencer Type: Mid-Tier (100K-500K)",
          "Platform: Instagram, YouTube",
          "Content Deliverables: ✅ 3 Videos + Stories",
          "Product Sponsorship: ✅ Giveaway & Shoutouts",
          "Delivery Time: 20-30 Days",
        ],
      },
      {
        id: "celebrityInfluencerCollaborations-premium",
        title: "Premium Package",
        price: "₹5,00,000+",
        additionalInfo: "",
        benefits: [
          "Influencer Type: Celebrity (1M+ Followers)",
          "Platform: Omni-Channel (All Platforms)",
          "Content Deliverables: ✅ Full Campaign & Brand Endorsement",
          "Product Sponsorship: ✅ TV, Events, and Exclusive Endorsement",
          "Delivery Time: 45+ Days",
        ],
      },
    ],
  },
  eventExhibitionMarketing: {
    business: [
      {
        id: "eventExhibitionMarketing-basic",
        title: "Basic Package",
        price: "₹30,000",
        additionalInfo: "",
        benefits: [
          "Event Type: Local Events",
          "Booth Design & Setup: ❌",
          "Marketing Collateral: ✅ Flyers & Brochures",
          "Influencer & PR Coverage: ❌",
          "Delivery Time: 15 Days",
        ],
      },
      {
        id: "eventExhibitionMarketing-standard",
        title: "Standard Package",
        price: "₹75,000",
        additionalInfo: "",
        benefits: [
          "Event Type: National Conferences",
          "Booth Design & Setup: ✅ Basic Branding & Display",
          "Marketing Collateral: ✅ Merchandise & Digital Branding",
          "Influencer & PR Coverage: ✅ Social Media & Press",
          "Delivery Time: 30 Days",
        ],
      },
      {
        id: "eventExhibitionMarketing-premium",
        title: "Premium Package",
        price: "₹2,00,000+",
        additionalInfo: "",
        benefits: [
          "Event Type: Global Exhibitions",
          "Booth Design & Setup: ✅ Custom Theme & Setup",
          "Marketing Collateral: ✅ Full Custom Marketing Materials",
          "Influencer & PR Coverage: ✅ Celebrity, Press & TV Coverage",
          "Delivery Time: 45+ Days",
        ],
      },
    ],
  },
  brandingORM: {
    business: [
      {
        id: "brandingORM-basic",
        title: "Basic Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "ORM (Reputation Management): ✅ Review Monitoring",
          "SEO & Content Cleanup: ❌",
          "Growth & Engagement: ✅ Social Media Strategy",
          "Influencer & Brand Campaigns: ❌",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "brandingORM-standard",
        title: "Standard Package",
        price: "₹40,000",
        additionalInfo: "",
        benefits: [
          "ORM (Reputation Management): ✅ Crisis Response",
          "SEO & Content Cleanup: ✅ Suppress Negative Articles",
          "Growth & Engagement: ✅ Full ORM Strategy",
          "Influencer & Brand Campaigns: ✅ Small Influencer Support",
          "Delivery Time: Ongoing",
        ],
      },
      {
        id: "brandingORM-premium",
        title: "Premium Package",
        price: "₹1,00,000",
        additionalInfo: "",
        benefits: [
          "ORM (Reputation Management): ✅ Brand Growth & Repair",
          "SEO & Content Cleanup: ✅ Complete Online Image Control",
          "Growth & Engagement: ✅ Brand Awareness & PR",
          "Influencer & Brand Campaigns: ✅ Large-Scale Brand Partnerships",
          "Delivery Time: Ongoing",
        ],
      },
    ],
  },
  ugcSocialMediaVideos: {
    business: [
      {
        id: "ugcSocialMediaVideos-basic",
        title: "Basic Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "UGC Videos: ✅ Product Review",
          "Short-Form Content: ✅ Instagram Reel",
          "Influencer & Brand Collabs: ❌",
          "Viral Trend Videos: ✅ 1 Challenge Video",
          "Delivery Time: 7 Days",
        ],
      },
      {
        id: "ugcSocialMediaVideos-standard",
        title: "Standard Package",
        price: "₹30,000",
        additionalInfo: "",
        benefits: [
          "UGC Videos: ✅ Testimonial + Review",
          "Short-Form Content: ✅ Reels + TikTok",
          "Influencer & Brand Collabs: ✅ 1-2 Small Influencers",
          "Viral Trend Videos: ✅ 3 Trend Videos",
          "Delivery Time: 15 Days",
        ],
      },
      {
        id: "ugcSocialMediaVideos-premium",
        title: "Premium Package",
        price: "₹75,000+",
        additionalInfo: "",
        benefits: [
          "UGC Videos: ✅ Full Campaign",
          "Short-Form Content: ✅ Custom Storytelling & Editing",
          "Influencer & Brand Collabs: ✅ High-Profile Brand Video",
          "Viral Trend Videos: ✅ Full Trend-Based Strategy",
          "Delivery Time: 30 Days",
        ],
      },
    ],
  },
  commercialCorporateVideos: {
    business: [
      {
        id: "commercialCorporateVideos-basic",
        title: "Basic Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "Ad & Promotional Videos: ✅ Simple Ad",
          "Corporate Videos: ✅ Single Interview",
          "Training & eLearning: ✅ Simple How-To",
          "Delivery Time: 10-15 Days",
        ],
      },
      {
        id: "commercialCorporateVideos-standard",
        title: "Standard Package",
        price: "₹75,000",
        additionalInfo: "",
        benefits: [
          "Ad & Promotional Videos: ✅ Animated Ad",
          "Corporate Videos: ✅ Multi-Person Documentary",
          "Training & eLearning: ✅ Course Modules",
          "Delivery Time: 20-30 Days",
        ],
      },
      {
        id: "commercialCorporateVideos-premium",
        title: "Premium Package",
        price: "₹2,00,000+",
        additionalInfo: "",
        benefits: [
          "Ad & Promotional Videos: ✅ High-Production Ad",
          "Corporate Videos: ✅ High-Quality Corporate Film",
          "Training & eLearning: ✅ Interactive eLearning Experience",
          "Delivery Time: 45+ Days",
        ],
      },
    ],
  },
  highProductionCinematicContent: {
    business: [
      {
        id: "highProductionCinematicContent-basic",
        title: "Basic Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Professional Shoots: ✅ 4K Video Shoot",
          "Animation & Motion Graphics: ❌",
          "Drone & Aerial Videos: ❌",
          "Music & Entertainment Videos: ✅ Basic Video",
          "Delivery Time: 15-20 Days",
        ],
      },
      {
        id: "highProductionCinematicContent-standard",
        title: "Standard Package",
        price: "₹1,50,000",
        additionalInfo: "",
        benefits: [
          "Professional Shoots: ✅ Multi-Camera Setup",
          "Animation & Motion Graphics: ✅ 2D Animation",
          "Drone & Aerial Videos: ✅ Drone Shots",
          "Music & Entertainment Videos: ✅ Full-Production Music Video",
          "Delivery Time: 30-45 Days",
        ],
      },
      {
        id: "highProductionCinematicContent-premium",
        title: "Premium Package",
        price: "₹5,00,000+",
        additionalInfo: "",
        benefits: [
          "Professional Shoots: ✅ Full Cinematic Production",
          "Animation & Motion Graphics: ✅ High-End 3D Animation",
          "Drone & Aerial Videos: ✅ Fully Cinematic Drone & VFX",
          "Music & Entertainment Videos: ✅ High-Budget Music & Film",
          "Delivery Time: 60+ Days",
        ],
      },
    ],
  },
  ecommerceProductVideos: {
    business: [
      {
        id: "ecommerceProductVideos-basic",
        title: "Basic Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Product Demo Videos: ✅ Simple Demo",
          "Unboxing & Review Videos: ✅ Simple Unboxing",
          "Live Shopping & Webinars: ❌",
          "Comparison & 'Top X' Videos: ✅ Feature Breakdown",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "ecommerceProductVideos-standard",
        title: "Standard Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Product Demo Videos: ✅ Detailed Hands-On",
          "Unboxing & Review Videos: ✅ Multi-Angle Showcase",
          "Live Shopping & Webinars: ✅ Live Q&A & Sales",
          "Comparison & 'Top X' Videos: ✅ Professional Reviews",
          "Delivery Time: 15-30 Days",
        ],
      },
      {
        id: "ecommerceProductVideos-premium",
        title: "Premium Package",
        price: "₹1,50,000+",
        additionalInfo: "",
        benefits: [
          "Product Demo Videos: ✅ High-End Studio Shoot",
          "Unboxing & Review Videos: ✅ Celebrity/Product Endorsement",
          "Live Shopping & Webinars: ✅ Full Interactive Sales Event",
          "Comparison & 'Top X' Videos: ✅ High-Quality Ads & Sponsorships",
          "Delivery Time: 45+ Days",
        ],
      },
    ],
  },
  cloudTelephony: {
    business: [
      {
        id: "cloudTelephony-basic",
        title: "Basic Package",
        price: "₹5,000",
        additionalInfo: "",
        benefits: [
          "IVR Levels: ✅ Single-Level IVR",
          "Call Handling: ✅ Basic Call Routing",
          "Custom Greetings & Menus: ✅ Standard Greeting",
          "Call Recording & Logs: ✅ Call Logs",
          "Integration (CRM, WhatsApp, etc.): ❌",
          "Live Dashboard & Analytics: ❌",
          "24/7 Support & Maintenance: ✅ Basic Support",
          "Delivery Time: 3-5 Days",
        ],
      },
      {
        id: "cloudTelephony-standard",
        title: "Standard Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "IVR Levels: ✅ Multi-Level IVR",
          "Call Handling: ✅ Smart Routing with Call Queues",
          "Custom Greetings & Menus: ✅ Custom Voice Prompts",
          "Call Recording & Logs: ✅ Call Recording (30 Days)",
          "Integration (CRM, WhatsApp, etc.): ✅ CRM & WhatsApp Integration",
          "Live Dashboard & Analytics: ✅ Call Analytics Dashboard",
          "24/7 Support & Maintenance: ✅ 24/7 Support",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "cloudTelephony-premium",
        title: "Premium Package",
        price: "₹30,000+",
        additionalInfo: "",
        benefits: [
          "IVR Levels: ✅ AI-Powered IVR with Speech Recognition",
          "Call Handling: ✅ Automated Call Distribution (ACD)",
          "Custom Greetings & Menus: ✅ AI-Generated & Multilingual Greetings",
          "Call Recording & Logs: ✅ Advanced Call Analytics & Storage",
          "Integration (CRM, WhatsApp, etc.): ✅ API Access for Custom Integrations",
          "Live Dashboard & Analytics: ✅ AI-Based Call Insights & Reports",
          "24/7 Support & Maintenance: ✅ Dedicated Account Manager",
          "Delivery Time: 10-15 Days",
        ],
      },
    ],
  },
  internetLeaseLine: {
    business: [
      {
        id: "internetLeaseLine-basic",
        title: "Basic Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "Bandwidth: ✅ 50 Mbps Dedicated",
          "Symmetric Upload & Download: ✅ Yes",
          "Static IP: ✅ 1 Static IP",
          "99.5% Uptime Guarantee: ✅ Yes",
          "Dedicated Support: ✅ Standard Support",
          "MPLS & VPN Compatibility: ❌",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "internetLeaseLine-standard",
        title: "Standard Package",
        price: "₹25,000",
        additionalInfo: "",
        benefits: [
          "Bandwidth: ✅ 100 Mbps Dedicated",
          "Symmetric Upload & Download: ✅ Yes",
          "Static IP: ✅ 5 Static IPs",
          "99.5% Uptime Guarantee: ✅ Yes",
          "Dedicated Support: ✅ 24/7 NOC Monitoring",
          "MPLS & VPN Compatibility: ✅ MPLS Integration",
          "Delivery Time: 10-15 Days",
        ],
      },
      {
        id: "internetLeaseLine-premium",
        title: "Premium Package",
        price: "₹50,000+",
        additionalInfo: "",
        benefits: [
          "Bandwidth: ✅ 500 Mbps - 1 Gbps Dedicated",
          "Symmetric Upload & Download: ✅ Yes",
          "Static IP: ✅ 10+ Static IPs",
          "99.5% Uptime Guarantee: ✅ 99.9% Uptime with SLA",
          "Dedicated Support: ✅ Priority SLA-Based Support",
          "MPLS & VPN Compatibility: ✅ MPLS + VPN for Secure Connectivity",
          "Delivery Time: 15-30 Days",
        ],
      },
    ],
  },
  sipTrunking: {
    business: [
      {
        id: "sipTrunking-basic",
        title: "Basic Package",
        price: "₹5,000",
        additionalInfo: "",
        benefits: [
          "Number of Channels: ✅ 10 Channels",
          "Concurrent Calls: ✅ Up to 10 Calls",
          "Call Routing & Forwarding: ✅ Basic Routing",
          "Caller ID & Number Masking: ✅ Basic Caller ID",
          "Integration (PBX, CRM, etc.): ✅ PBX Integration",
          "Call Recording & Monitoring: ❌",
          "24/7 Support & Maintenance: ✅ Standard Support",
          "Delivery Time: 3-5 Days",
        ],
      },
      {
        id: "sipTrunking-standard",
        title: "Standard Package",
        price: "₹15,000",
        additionalInfo: "",
        benefits: [
          "Number of Channels: ✅ 50 Channels",
          "Concurrent Calls: ✅ Up to 50 Calls",
          "Call Routing & Forwarding: ✅ Smart Call Routing",
          "Caller ID & Number Masking: ✅ Custom Caller ID",
          "Integration (PBX, CRM, etc.): ✅ PBX & CRM Integration",
          "Call Recording & Monitoring: ✅ Call Logs & Recording",
          "24/7 Support & Maintenance: ✅ Priority Support",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "sipTrunking-premium",
        title: "Premium Package",
        price: "₹30,000+",
        additionalInfo: "",
        benefits: [
          "Number of Channels: ✅ 100+ Channels",
          "Concurrent Calls: ✅ Unlimited Calls",
          "Call Routing & Forwarding: ✅ Advanced Routing with Failover",
          "Caller ID & Number Masking: ✅ Dynamic Number Masking",
          "Integration (PBX, CRM, etc.): ✅ API Access for Custom Integration",
          "Call Recording & Monitoring: ✅ Advanced Call Analytics & AI Insights",
          "24/7 Support & Maintenance: ✅ Dedicated Account Manager",
          "Delivery Time: 10-15 Days",
        ],
      },
    ],
  },
  mpls: {
    business: [
      {
        id: "mpls-basic",
        title: "Basic Package",
        price: "₹20,000",
        additionalInfo: "",
        benefits: [
          "Bandwidth: ✅ 10 Mbps",
          "Dedicated Private Network: ✅ Yes",
          "QoS (Quality of Service): ✅ Basic QoS",
          "Redundancy & Failover: ✅ Basic Redundancy",
          "Secure VPN & Encryption: ✅ IPsec Encryption",
          "Cloud & Data Center Access: ❌",
          "24/7 Network Monitoring: ✅ Standard Monitoring",
          "SLA (Service Level Agreement): ✅ 99.5% Uptime",
          "Delivery Time: 10-15 Days",
        ],
      },
      {
        id: "mpls-standard",
        title: "Standard Package",
        price: "₹50,000",
        additionalInfo: "",
        benefits: [
          "Bandwidth: ✅ 100 Mbps",
          "Dedicated Private Network: ✅ Yes",
          "QoS (Quality of Service): ✅ Priority QoS for Voice & Video",
          "Redundancy & Failover: ✅ Automatic Failover",
          "Secure VPN & Encryption: ✅ VPN + MPLS",
          "Cloud & Data Center Access: ✅ Cloud Connectivity (AWS, Azure, GCP)",
          "24/7 Network Monitoring: ✅ NOC (Network Operations Center) Monitoring",
          "SLA (Service Level Agreement): ✅ 99.9% Uptime",
          "Delivery Time: 15-30 Days",
        ],
      },
      {
        id: "mpls-premium",
        title: "Premium Package",
        price: "₹1,00,000+",
        additionalInfo: "",
        benefits: [
          "Bandwidth: ✅ 500 Mbps - 1 Gbps",
          "Dedicated Private Network: ✅ Global MPLS Network",
          "QoS (Quality of Service): ✅ Advanced QoS with Traffic Engineering",
          "Redundancy & Failover: ✅ Multi-Region Redundancy",
          "Secure VPN & Encryption: ✅ Enterprise-Grade Security with Firewall",
          "Cloud & Data Center Access: ✅ Direct Peering with Data Centers",
          "24/7 Network Monitoring: ✅ Dedicated NOC Team",
          "SLA (Service Level Agreement): ✅ 99.99% Uptime with SLA",
          "Delivery Time: 30+ Days",
        ],
      },
    ],
  },
  endToEndITSupport: {
    business: [
      {
        id: "endToEndITSupport-basic",
        title: "Basic Package",
        price: "₹10,000",
        additionalInfo: "",
        benefits: [
          "IT Helpdesk Support: ✅ 8x5 Support",
          "Hardware & Software Support: ✅ Basic Troubleshooting",
          "Cloud & Server Management: ❌",
          "Cybersecurity & Firewall: ✅ Basic Security Checks",
          "Data Backup & Recovery: ✅ Weekly Backup",
          "SaaS & ERP Support: ❌",
          "Network & Connectivity: ✅ Basic Networking",
          "Compliance & Auditing: ❌",
          "On-Demand IT Consultation: ❌",
          "Delivery Time: 3-5 Days",
        ],
      },
      {
        id: "endToEndITSupport-standard",
        title: "Standard Package",
        price: "₹30,000",
        additionalInfo: "",
        benefits: [
          "IT Helpdesk Support: ✅ 24x7 Support",
          "Hardware & Software Support: ✅ Remote & On-Site Support",
          "Cloud & Server Management: ✅ Cloud Setup & Maintenance",
          "Cybersecurity & Firewall: ✅ Advanced Threat Protection",
          "Data Backup & Recovery: ✅ Daily Backup",
          "SaaS & ERP Support: ✅ CRM, ERP, SaaS Support",
          "Network & Connectivity: ✅ VPN & Remote Access Setup",
          "Compliance & Auditing: ✅ GDPR, ISO, SOC Compliance",
          "On-Demand IT Consultation: ✅ Quarterly IT Strategy Meetings",
          "Delivery Time: 7-10 Days",
        ],
      },
      {
        id: "endToEndITSupport-premium",
        title: "Premium Package",
        price: "₹75,000+",
        additionalInfo: "",
        benefits: [
          "IT Helpdesk Support: ✅ Dedicated IT Team",
          "Hardware & Software Support: ✅ Enterprise-Grade IT Management",
          "Cloud & Server Management: ✅ Multi-Cloud & Hybrid Management",
          "Cybersecurity & Firewall: ✅ AI-Powered Security & Incident Response",
          "Data Backup & Recovery: ✅ Real-Time Disaster Recovery",
          "SaaS & ERP Support: ✅ Custom Software & API Integration",
          "Network & Connectivity: ✅ MPLS, SD-WAN, and Advanced Networking",
          "Compliance & Auditing: ✅ Enterprise Security Audits",
          "On-Demand IT Consultation: ✅ Dedicated IT Consultant",
          "Delivery Time: 10-15 Days",
        ],
      },
    ],
  },
};
// Function to render pricing plans for a specific type (home or business)
function renderPricingPlans(service, containerId, planType, layoutClass) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const plans = pricingPlans[service]?.[planType];
  if (!plans) return;

  const plansHtml = plans
    .map(
      (plan) => `
      <div class="${layoutClass}">
        <div class="price-grid th-ani">
            <div class="price-title-wrap">
              <h4 class="price-grid_price">${
                plan.price
              }<span class="duration">${
        plan.additionalInfo ? plan.additionalInfo : ""
      }</span></h4>
            </div>
            <div class="media-body">
              <h3 class="box-title">${plan.title}</h3>
            </div>
            <p class="price-grid_text">Get Popular Plan From Us</p>
            <div class="available-list">
              <ul>
                ${plan.benefits
                  .map(
                    (benefit) => `
                  <li>${benefit}</li>
                `
                  )
                  .join("")}
              </ul>
            </div>
            <a class="th-btn style7 style-radius showPopupBtn" data-key="${plan.id}">Get Started</a>
          </div>
        </div>
      </div>
    `
    )
    .join("");

 // Create the download button content with the current service key
 const downloadButtonHtml = `
 <div class="d-flex flex-wrap mt-5 justify-content-center gap-4">
   <button class="btn-four th-btn style-radius text-capitalize btn-download showPopupBtn" data-key="Comparison Pricing Plan ${service}">
     Download All Price Plans Comparison <i class="fas fa-download"></i>
   </button>
 </div>`;
// Append plans and button to the container
container.innerHTML = plansHtml; // Set the plans first
container.insertAdjacentHTML("beforeend", downloadButtonHtml); // Append the button
}

// Function to render all pricing plans for specified services
function renderAllPricingPlans() {
  const services = [
    "googleWorkspace",
    "microsoft365",
    "zohoMail",
    "graphicDesign",
    "mobileApp",
    "ecommerce",
    "website",
    "seo",
    "smm",
    "pMarketing",
    "ecommerceMarketing",
    "sAndI",
    "dataMigrationIntegration",
    "managedITSupport",
    "employeeTraining",
    "aiChatbots",
    "aiLeadGeneration",
    "aiInfluencers",
    "aiGeneratedContent",
    "leadGeneration",
    "inboundContentMarketing",
    "conversionRateOptimization",
    "mediaAndPrintMarketing",
    "celebrityInfluencerCollaborations",
    "eventExhibitionMarketing",
    "brandingORM",
    "ugcSocialMediaVideos",
    "commercialCorporateVideos",
    "highProductionCinematicContent",
    "ecommerceProductVideos",
    "cloudTelephony",
    "internetLeaseLine",
    "sipTrunking",
    "mpls",
    "endToEndITSupport",
  ];

  services.forEach((service) => {
    const layoutClass =
      service === "googleWorkspace" || service === "microsoft365"
        ? "col-xl-3 col-md-6 price_wrapp mb-4 mb-md-0 "
        : "col-xl-4 col-md-6 price_wrapp mb-4 mb-md-0 "; // Use different layout for other services

    // Render both home and business plans if they exist
    if (pricingPlans[service]?.home) {
      renderPricingPlans(
        service,
        `${service}-homePricing`,
        "home",
        layoutClass
      );
    }
    renderPricingPlans(
      service,
      `${service}-businessPricing`,
      "business",
      layoutClass
    );
  });
}




// Toggle function to display only the selected plan type (home or business)
function showPricingPlan(plan) {
  const isHome = plan === "home";
  const planTypes = ["googleWorkspace", "microsoft365"];

  planTypes.forEach((service) => {
    document.getElementById(`${service}-homePricing`).style.display = isHome
      ? "flex"
      : "none";
    document.getElementById(`${service}-businessPricing`).style.display = isHome
      ? "none"
      : "flex";
  });

  document.getElementById("homeBtn").classList.toggle("active", isHome);
  document.getElementById("businessBtn").classList.toggle("active", !isHome);
}

// When the DOM is ready, render the pricing plans and show Home plans by default
document.addEventListener("DOMContentLoaded", () => {
  renderAllPricingPlans();

  showPricingPlan("home"); // Show Home pricing by default

  const buttons = {
    googleWorkspaceEducation: {
      containerId: "googleWorkspaceEducation-btn-container",
      items: [
        {
          id: "Google Workspace ",
          title: "Google Workspace ",
          link: "google-workspace.html",
          showPopup: false,
        },
        {
          id: "Google Workspace Education",
          title: "Google Workspace Education",
          link: "google-workspace-education.html",
          showPopup: false,
        },
        {
          id: "Transfer",
          title: "Transfer",
          link: "#",
          showPopup: true,
        },
      ],
    },
    googleWorkspaceEducationMain: {
      containerId: "googleWorkspaceEducationMain-btn-container",
      items: [
        {
          id: "Google Workspace Pricing ",
          title: "Google Workspace Pricing ",
          link: "google-workspace-pricing.html",
          showPopup: false,
        },
        {
          id: "Google Workspace Education",
          title: "Google Workspace Education",
          link: "google-workspace-education.html",
          showPopup: false,
        },
        {
          id: "Transfer",
          title: "Transfer",
          link: "#",
          showPopup: true,
        },
      ],
    },
    microsoft365Education: {
      containerId: "microsoft365Education-btn-container",
      items: [
        {
          id: "Microsoft 365",
          title: "Microsoft 365",
          link: "microsoft-365.html",
          showPopup: false,
        },
        {
          id: "Microsoft 365 Education",
          title: "Microsoft 365 Education",
          link: "microsoft-365-education.html",
          showPopup: false,
        },
        {
          id: "Transfer",
          title: "Transfer",
          link: "#",
          showPopup: true,
        },
      ],
    },
    microsoft365EducationMain: {
      containerId: "microsoft365EducationMain-btn-container",
      items: [
        {
          id: "Microsoft 365 Pricing",
          title: "Microsoft 365 Pricing",
          link: "microsoft-365-pricing.html",
          showPopup: false,
        },
        {
          id: "Microsoft 365 Education",
          title: "Microsoft 365 Education",
          link: "microsoft-365-education.html",
          showPopup: false,
        },
        {
          id: "Transfer",
          title: "Transfer",
          link: "#",
          showPopup: true,
        },
      ],
    },
    zohoMail: {
      containerId: "zohoMail-btn-container",
      items: [
        {
          id: "Zoho Mail Pricing",
          title: "Zoho Mail Pricing",
          link: "zohoMail-pricing.html",
          showPopup: false,
        },
        {
          id: "Transfer",
          title: "Transfer",
          link: "",
          showPopup: true,
        },
      ],
    },
    googleCloudPlatform: {
      containerId: "googleCloudPlatform-btn-container",
      items: [
        {
          id: "GCP New Requirement",
          title: "GCP New Requirement",
          link: "",
          showPopup: true,
        },
        {
          id: "Existing GCP Client",
          title: "Existing GCP Client",
          link: "",
          showPopup: true,
        },
        {
          id: "GCP : POC",
          title: "GCP : POC",
          link: "",
          showPopup: true,
        },
      ],
    },
    microsoftAzure: {
      containerId: "microsoftAzure-btn-container",
      items: [
        {
          id: "Azure New Requirement",
          title: "Azure New Requirement",
          link: "",
          showPopup: true,
        },
        {
          id: "Existing Azure Client",
          title: "Existing Azure Client",
          link: "",
          showPopup: true,
        },
        {
          id: "Azure : POC",
          title: "Azure : POC",
          link: "",
          showPopup: true,
        },
      ],
    },
    aws: {
      containerId: "aws-btn-container",
      items: [
        {
          id: "Aws New Requirement",
          title: "Aws New Requirement",
          link: "",
          showPopup: true,
        },
        {
          id: "Existing Aws Client",
          title: "Existing Aws Client",
          link: "",
          showPopup: true,
        },
        {
          id: "Aws : POC",
          title: "Aws : POC",
          link: "",
          showPopup: true,
        },
      ],
    },
    hybridMail: {
      containerId: "hybridMail-btn-container",
      items: [
        {
          id: "Hybrid Mail Pricing",
          title: "Hybrid Mail Pricing",
          link: "",
          showPopup: true,
        },
      ],
    },
    hybridCloud: {
      containerId: "hybridCloud-btn-container",
      items: [
        {
          id: "Hybrid Cloud Pricing",
          title: "Hybrid Cloud Pricing",
          link: "",
          showPopup: true,
        },
      ],
    },
  };
  // Function to generate and render buttons
  function renderButtons(buttonsObj) {
      Object.values(buttonsObj).forEach(({ containerId, items }) => {
          const container = document.getElementById(containerId);
          if (container) {
              container.innerHTML = items
                  .map((button) => {
                      if (button.showPopup) {
                          // Create button for showing popup
                          return `
                              <div class="col w-100 d-flex justify-content-center btn-four">
                                  <button class="showPopupBtn" data-key="${button.id}">${button.title} <i class="fas fa-chevron-right"></i></button>
                              </div>
                          `;
                      } else {
                          // Create anchor tag for regular links
                          return `
                              <div class="col w-100 d-flex justify-content-center btn-four">
                                  <a href="${button.link}" class="" data-key="${button.id}">${button.title} <i class="fas fa-chevron-right"></i></a>
                              </div>
                          `;
                      }
                  })
                  .join("");
          }
      });
  }
  renderButtons(buttons);
});
