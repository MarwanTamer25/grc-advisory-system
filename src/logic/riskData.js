export const RISK_LIBRARY = [
    // --- 1. ACCESS CONTROL & IDENTITY (10 Risks) ---
    { id: 'AC-01', risk: "Unauthorized Access to Admin Accounts", impact: "High", likelihood: "Medium", level: "High", mitigation: "MFA enforcement & PAM solutions", tags: ['general'] },
    { id: 'AC-02', risk: "Privilege Escalation by Malicious Insider", impact: "High", likelihood: "Low", level: "High", mitigation: "Least Privilege & User Behavior Analytics", tags: ['general'] },
    { id: 'AC-03', risk: "Brute Force / Credential Stuffing Attacks", impact: "Medium", likelihood: "High", level: "High", mitigation: "Account Lockout Policies & Captcha", tags: ['general'] },
    { id: 'AC-04', risk: "Stale User Accounts (Terminated Employees)", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "Automated Off-boarding Process", tags: ['general'] },
    { id: 'AC-05', risk: "Shared Account Usage", impact: "Medium", likelihood: "High", level: "Medium", mitigation: "Policy Prohibition & Individual Identity", tags: ['general'] },
    { id: 'AC-06', risk: "Weak Password Policies", impact: "High", likelihood: "High", level: "Critical", mitigation: "Enforce Complexity & Rotation", tags: ['general'] },
    { id: 'AC-07', risk: "Lack of MFA on VPN/Remote Access", impact: "Critical", likelihood: "Medium", level: "Critical", mitigation: "Mandatory MFA for Remote Access", tags: ['remote', 'hybrid'] },
    { id: 'AC-08', risk: "Vendor/Third-Party Excessive Access", impact: "High", likelihood: "Medium", level: "High", mitigation: "Vendor Access Review & Time-bound access", tags: ['vendors'] },
    { id: 'AC-09', risk: "Service Account Compromise", impact: "High", likelihood: "Low", level: "High", mitigation: "Service Account Rotation & Monitoring", tags: ['general'] },
    { id: 'AC-10', risk: "Social Engineering / Phishing aimed at Admins", impact: "Critical", likelihood: "High", level: "Critical", mitigation: "Security Awareness Training", tags: ['general'] },

    // --- 2. DATA SECURITY & PRIVACY (10 Risks) ---
    { id: 'DS-01', risk: "Unencrypted Sensitive Data at Rest", impact: "Critical", likelihood: "Medium", level: "Critical", mitigation: "AES-256 Encryption for Databases/S3", tags: ['general'] },
    { id: 'DS-02', risk: "Data Leakage via Email/Messaging", impact: "High", likelihood: "High", level: "High", mitigation: "DLP Solutions & Email Filtering", tags: ['general'] },
    { id: 'DS-03', risk: "Unauthorized Data Export by Employees", impact: "High", likelihood: "Medium", level: "High", mitigation: "Endpoint DLP & USB blocking", tags: ['general'] },
    { id: 'DS-04', risk: "Exposure of PII in Logs", impact: "Medium", likelihood: "Medium", level: "High", mitigation: "Log Sanitization & Masking", tags: ['pii'] },
    { id: 'DS-05', risk: "Accidental Public Exposure of S3 Buckets", impact: "Critical", likelihood: "Medium", level: "Critical", mitigation: "Cloud Security Posture Management (CSPM)", tags: ['cloud'] },
    { id: 'DS-06', risk: "Ransomware Encrypting Critical Data", impact: "Critical", likelihood: "High", level: "Critical", mitigation: "Immutable Backups & EDR", tags: ['general'] },
    { id: 'DS-07', risk: "Database Injection (SQLi) Attacks", impact: "High", likelihood: "Medium", level: "High", mitigation: "Input Validation & WAF", tags: ['app'] },
    { id: 'DS-08', risk: "Insecure Data Deletion / Residual Data", impact: "Low", likelihood: "Low", level: "Low", mitigation: "Secure Deletion Standards (DoD 5220.22-M)", tags: ['hardware', 'onprem'] },
    { id: 'DS-09', risk: "Loss of Encryption Keys", impact: "Critical", likelihood: "Low", level: "Critical", mitigation: "KMS & Key Rotation Policy", tags: ['general'] },
    { id: 'DS-10', risk: "Production Data in Test Environments", impact: "Medium", likelihood: "High", level: "Medium", mitigation: "Data Masking / Synthetic Data", tags: ['app'] },

    // --- 3. INFRASTRUCTURE & NETWORK (10 Risks) ---
    { id: 'IN-01', risk: "Unpatched Server Vulnerabilities", impact: "High", likelihood: "High", level: "High", mitigation: "Automated Patch Management", tags: ['onprem', 'hybrid', 'cloud'] },
    { id: 'IN-02', risk: "DDoS Attack Causing Downtime", impact: "High", likelihood: "Medium", level: "High", mitigation: "DDoS Protection (Cloudflare/AWS Shield)", tags: ['app'] },
    { id: 'IN-03', risk: "Man-in-the-Middle Attack on Wi-Fi", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "WPA3 Enterprise & VPN", tags: ['office', 'hybrid'] },
    { id: 'IN-04', risk: "Cloud Control Plane Compromise", impact: "Critical", likelihood: "Low", level: "Critical", mitigation: "CloudTrail Monitoring & IP Restrictions", tags: ['cloud'] },
    { id: 'IN-05', risk: "Shadow IT / Unauthorized Devices", impact: "Medium", likelihood: "High", level: "Medium", mitigation: "Network Access Control (NAC)", tags: ['office', 'hybrid'] },
    { id: 'IN-06', risk: "DNS Hijacking", impact: "High", likelihood: "Low", level: "High", mitigation: "DNSSEC & Domain Locking", tags: ['app'] },
    { id: 'IN-07', risk: "VPN Gateway Vulnerability", impact: "Critical", likelihood: "Low", level: "High", mitigation: "Patching & Zero Trust Architecture", tags: ['remote', 'hybrid', 'network'] },
    { id: 'IN-08', risk: "Insecure Container Configurations (K8s)", impact: "High", likelihood: "Medium", level: "High", mitigation: "Image Scanning & K8s Admission Controllers", tags: ['cloud', 'app'] },
    { id: 'IN-09', risk: "Lack of Network Segmentation", impact: "High", likelihood: "Medium", level: "High", mitigation: "VLANs & Firewalls", tags: ['onprem', 'hybrid', 'network'] },
    { id: 'IN-10', risk: "Expired SSL/TLS Certificates", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "Certificate Lifecycle Management", tags: ['app'] },

    // --- 4. ENDPOINT & MOBILE (8 Risks) ---
    { id: 'EP-01', risk: "Lost/Stolen Laptop without Encryption", impact: "High", likelihood: "Medium", level: "High", mitigation: "Full Disk Encryption (BitLocker/FileVault)", tags: ['remote', 'hybrid', 'office'] },
    { id: 'EP-02', risk: "Malware Infection via USB Drive", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "USB Port Blocking", tags: ['office', 'hybrid'] },
    { id: 'EP-03', risk: "Phishing Attack on Mobile Device", impact: "Medium", likelihood: "High", level: "Medium", mitigation: "Mobile Threat Defense (MTD)", tags: ['general'] },
    { id: 'EP-04', risk: "Outdated OS on Employee Devices", impact: "High", likelihood: "High", level: "High", mitigation: "MDM Enforced Updates", tags: ['general'] },
    { id: 'EP-05', risk: "Bypassing Endpoint Security Controls", impact: "High", likelihood: "Low", level: "High", mitigation: "Tamper Protection & EDR", tags: ['general'] },
    { id: 'EP-06', risk: "Unsecured Personal Device (BYOD)", impact: "High", likelihood: "High", level: "High", mitigation: "Containerized Work Profiles", tags: ['remote', 'hybrid'] },
    { id: 'EP-07', risk: "Drive-by Download Attack", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "Web Filtering & Browser Isolation", tags: ['general'] },
    { id: 'EP-08', risk: "Installation of Malicious Software", impact: "High", likelihood: "Medium", level: "High", mitigation: "Application Whitelisting", tags: ['general'] },

    // --- 5. COMPLIANCE & LEGAL (7 Risks) ---
    { id: 'CL-01', risk: "Failure to Report Data Breach (GDPR)", impact: "Critical", likelihood: "Low", level: "Critical", mitigation: "Incident Response Plan with Legal Counsel", tags: ['pii'] },
    { id: 'CL-02', risk: "Non-Compliance with Industry Regs (HIPAA/PCI)", impact: "Critical", likelihood: "Low", level: "Critical", mitigation: "Regular Compliance Audits", tags: ['health', 'finance'] },
    { id: 'CL-03', risk: "Lack of Vendor Contracts (BAA/DPA)", impact: "High", likelihood: "Medium", level: "High", mitigation: "Legal Review of Vendors", tags: ['vendors'] },
    { id: 'CL-04', risk: "Software License Violation", impact: "Medium", likelihood: "Low", level: "Low", mitigation: "Software Asset Management", tags: ['general'] },
    { id: 'CL-05', risk: "Cross-Border Data Transfer Violation", impact: "High", likelihood: "Low", level: "High", mitigation: "Data Residency Controls", tags: ['global', 'eu', 'pii'] },
    { id: 'CL-06', risk: "Accessibility Non-Compliance (ADA)", impact: "Low", likelihood: "Low", level: "Low", mitigation: "WCAG Testing", tags: ['app'] },
    { id: 'CL-07', risk: "Intellectual Property Theft by Competitor", impact: "Critical", likelihood: "Low", level: "High", mitigation: "DLP & Access Monitoring", tags: ['ip'] },

    // --- 6. OPERATIONAL & BUSINESS (8 Risks) ---
    { id: 'OP-01', risk: "Key Person Dependency (Bus Factor)", impact: "High", likelihood: "Medium", level: "High", mitigation: "Cross-training & Documentation", tags: ['general'] },
    { id: 'OP-02', risk: "Lack of Disaster Recovery Plan", impact: "Critical", likelihood: "Low", level: "Critical", mitigation: "BCP/DR Testing", tags: ['general'] },
    { id: 'OP-03', risk: "Social Media Account Takeover", impact: "High", likelihood: "Medium", level: "High", mitigation: "MFA on Social Accounts", tags: ['marketing', 'general'] },
    { id: 'OP-04', risk: "Insider Trading / Fraud", impact: "Critical", likelihood: "Low", level: "High", mitigation: "Financial Controls & Audits", tags: ['finance', 'public'] },
    { id: 'OP-05', risk: "Failure of Critical API Provider", impact: "High", likelihood: "Medium", level: "High", mitigation: "Redundant Providers / Circuit Breakers", tags: ['app'] },
    { id: 'OP-06', risk: "Physical Office Break-in", impact: "Medium", likelihood: "Low", level: "Medium", mitigation: "CCTV & Access Cards", tags: ['office', 'hybrid'] },
    { id: 'OP-07', risk: "Document Loss via Paper Trash", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "Shredding Policy", tags: ['office', 'hybrid'] },
    { id: 'OP-08', risk: "Backup Corruption / Failure to Restore", impact: "Critical", likelihood: "Medium", level: "Critical", mitigation: "Regular Restore Drills", tags: ['general'] },

    // --- 7. EMERGING & ADVANCED (7 Risks) ---
    { id: 'AD-01', risk: "AI/LLM Data Leakage (ChatGPT)", impact: "Medium", likelihood: "High", level: "Medium", mitigation: "AI Usage Policy & Enterprise Licenses", tags: ['general'] },
    { id: 'AD-02', risk: "Supply Chain Software Implant", impact: "Critical", likelihood: "Low", level: "Critical", mitigation: "SBOM & Binary Analysis", tags: ['app'] },
    { id: 'AD-03', risk: "Deepfake CEO Fraud", impact: "High", likelihood: "Low", level: "High", mitigation: "Verification Protocols for Wire Transfers", tags: ['finance', 'general'] },
    { id: 'AD-04', risk: "IoT Device Compromise (Cameras/Printers)", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "IoT Segmentation", tags: ['office', 'hybrid', 'iot'] },
    { id: 'AD-05', risk: "Cryptojacking on Company Infra", impact: "Medium", likelihood: "Medium", level: "Medium", mitigation: "CPU Spike Monitoring", tags: ['cloud', 'onprem'] },
    { id: 'AD-06', risk: "API Business Logic Abuse", impact: "High", likelihood: "Medium", level: "High", mitigation: "API Gateway Rate Limiting", tags: ['app'] },
    { id: 'AD-07', risk: "Quantum Decryption (Future Risk)", impact: "Critical", likelihood: "Low", level: "Low", mitigation: "Crypto Agility Planning", tags: ['longterm'] }
];
