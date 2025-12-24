export const INDUSTRIES = [
  { id: 'fintech', label: 'FinTech / Banking' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'saas', label: 'Technology / SaaS' },
  { id: 'ecommerce', label: 'E-commerce / Retail' },
  { id: 'agency', label: 'Agency / Professional Services' },
  { id: 'manufacturing', label: 'Manufacturing / Industrial' },
  { id: 'other', label: 'Other' }
];

export const REGIONS = [
  { id: 'us', label: 'United States (US)' },
  { id: 'eu', label: 'European Union (EU)' },
  { id: 'uae', label: 'UAE / Middle East' },
  { id: 'apac', label: 'Asia Pacific (APAC)' },
  { id: 'global', label: 'Global / Multi-Region' }
];

export const BUSINESS_MODELS = [
  { id: 'b2b', label: 'B2B (Business to Business)' },
  { id: 'b2c', label: 'B2C (Business to Consumer)' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'enterprise', label: 'Enterprise Software' }
];

export const COMPANY_SIZES = [
  { id: '1-10', label: '1-10 (Seed / Ideation)' },
  { id: '11-50', label: '11-50 (Startup)' },
  { id: '51-200', label: '51-200 (Scale-up)' },
  { id: '200+', label: '200+ (Established)' }
];

export const HOSTING_TYPES = [
  { id: 'cloud', label: 'Cloud (AWS/Azure/GCP)' },
  { id: 'onprem', label: 'On-Premise / Datacenter' },
  { id: 'hybrid', label: 'Hybrid' }
];

export const OS_TYPES = [
  { id: 'windows', label: 'Windows Shop' },
  { id: 'mac', label: 'Mac/Apple Driven' },
  { id: 'linux', label: 'Linux / Mixed' }
];

export const DATA_TYPES = [
  { id: 'customer', label: 'Customer Data' },
  { id: 'financial', label: 'Financial Data' },
  { id: 'pii', label: 'Personal Data (PII)' },
  { id: 'health', label: 'Health Data (PHI)' },
  { id: 'ip', label: 'Intellectual Property (IP)' }
];

export const DATA_VOLUMES = [
  { id: 'low', label: 'Low (< 1GB / < 1k records)' },
  { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High (Big Data / > 1M records)' }
];

export const SECURITY_PREFS = {
  mfa: [
    { id: 'optional', label: 'Optional / None' },
    { id: 'required', label: 'Required (Admins Only)' },
    { id: 'mandatory', label: 'Mandatory (All Users)' }
  ],
  password: [
    { id: 'basic', label: 'Basic (8 chars)' },
    { id: 'strong', label: 'Strong (12+ chars, complex)' }
  ],
  logging: [
    { id: 'basic', label: 'Basic (Errors only)' },
    { id: 'advanced', label: 'Advanced (Audit Trails, SIEM)' }
  ]
};

export const RISK_TOLERANCE = [
  { id: 'low', label: 'Low (Risk Averse)' },
  { id: 'medium', label: 'Medium (Balanced)' },
  { id: 'high', label: 'High (Aggressive Growth)' }
];
