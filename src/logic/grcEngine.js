import { RISK_LIBRARY } from './riskData';

export function generateReport(inputs) {
    // --- 1. MATURITY SCORING ENGINE ---
    const calculateMaturity = () => {
        let govScore = 50; // Base
        let accessScore = 50;
        let riskScore = 50;
        let compScore = 50;

        // Governance Adjustments
        if (inputs.size === '51-200' || inputs.size === '200+') govScore += 10;
        if (inputs.departments > 2) govScore += 10;
        if (inputs.outsourcedIT === 'no') govScore += 10; // Internal IT usually means better control

        // Access Adjustments
        if (inputs.mfa === 'mandatory') accessScore += 30;
        else if (inputs.mfa === 'required') accessScore += 15;
        if (inputs.password === 'strong') accessScore += 10;
        const adminRatio = inputs.adminCount / inputs.employees;
        if (adminRatio <= 0.1) accessScore += 10; // Good ratio

        // Risk Adjustments
        if (inputs.logging === 'advanced') riskScore += 20;
        if (inputs.riskTolerance === 'low') riskScore += 10; // Conservative is safer
        if (inputs.auditReady === 'yes') riskScore += 20;

        // Compliance Adjustments
        if (inputs.industry === 'fintech' || inputs.industry === 'healthcare') compScore += 10; // Assuming forced compliance
        if (inputs.dataTypes.includes('pii')) compScore -= 10; // Harder to comply
        if (inputs.auditReady === 'yes') compScore += 30;

        return {
            governance: Math.min(100, govScore),
            access: Math.min(100, accessScore),
            risk: Math.min(100, riskScore),
            compliance: Math.min(100, compScore),
            overall: Math.round((govScore + accessScore + riskScore + compScore) / 4)
        };
    };

    const maturity = calculateMaturity();

    // --- 2. RISK REGISTER GENERATOR ---
    /* 
       Dynamic Risk Selection Logic:
       1. Always include 'general' risks.
       2. Include 'cloud' if hosting is cloud.
       3. Include 'onprem/office' if hosting onprem or office model.
       4. Include 'remote' if remote workforce.
       5. Include 'pii/health/finance' based on data types.
       6. Include 'app' if SaaS/App dev (assumed for most tech).
    */

    const relevantTags = new Set(['general']);

    if (inputs.hosting === 'cloud') relevantTags.add('cloud');
    if (inputs.hosting === 'onprem' || inputs.hosting === 'hybrid') {
        relevantTags.add('onprem');
        relevantTags.add('hardware');
    }

    if (inputs.remote === 'yes' || inputs.remote === 'hybrid') relevantTags.add('remote');
    if (inputs.remote === 'no' || inputs.remote === 'hybrid') {
        relevantTags.add('office');
        relevantTags.add('physical');
    }

    if (inputs.network === 'yes') relevantTags.add('network');

    // Data Tags
    if (inputs.dataTypes.includes('pii')) relevantTags.add('pii');
    if (inputs.dataTypes.includes('health')) relevantTags.add('health');
    if (inputs.dataTypes.includes('financial')) relevantTags.add('finance');
    if (inputs.dataTypes.includes('ip')) relevantTags.add('ip');

    // Vendors
    if (inputs.vendors === 'yes') relevantTags.add('vendors');

    // App/Tech specifics (Assume all tech companies have 'app' risks)
    if (inputs.industry === 'saas' || inputs.industry === 'ecommerce' || inputs.industry === 'fintech') {
        relevantTags.add('app');
    }

    // Filter the library
    let activeRisks = RISK_LIBRARY.filter(r => {
        // Check if risk has at least one relevant tag
        return r.tags.some(tag => relevantTags.has(tag));
    });

    const riskOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
    activeRisks.sort((a, b) => riskOrder[a.level] - riskOrder[b.level]);

    // Map to simple structure
    const risks = activeRisks.map(r => ({
        id: r.id,
        risk: r.risk,
        impact: r.impact,
        likelihood: r.likelihood,
        level: r.level,
        mitigation: r.mitigation
    }));

    // --- 3. SECTION GENERATION ---

    return {
        // A. Executive Summary
        summary: {
            posture: maturity.overall > 80 ? "Strong" : (maturity.overall > 60 ? "Moderate" : "Weak"),
            riskRating: inputs.riskTolerance.toUpperCase(),
            complianceExposure: inputs.industry === 'fintech' || inputs.industry === 'healthcare' ? "High Regulatory Scrutiny" : "Standard Commercial Compliance"
        },

        // B. Governance
        governance: {
            roles: [
                { title: "System Owner", desc: "Executive accountable for system operations." },
                { title: "Security Officer", desc: "Responsible for security controls implementation." },
                { title: "Data Protection Officer", desc: "Ensures privacy compliance (GDPR/CCPA)." }
            ]
        },

        // C. Access Control
        access: {
            stats: [
                { label: "Total Users", value: inputs.employees },
                { label: "Admin Accounts", value: inputs.adminCount },
                { label: "Privileged Ratio", value: `${Math.round((inputs.adminCount / inputs.employees) * 100)}%` }
            ],
            rules: [
                { control: "MFA", val: inputs.mfa === 'mandatory' ? "✅ Enforced (All)" : "⚠️ Upgrade Needed" },
                { control: "Shared Accounts", val: "🚫 Prohibited" },
                { control: "Reviews", val: "Quarterly" }
            ]
        },

        // D. Privilege Matrix
        matrix: [
            { role: "Super Admin", perm: "Full System Access (Read/Write/Delete/Config)" },
            { role: "Manager", perm: "Dept Data (Read/Write), User Mgmt (Dept only)" },
            { role: "Standard User", perm: "Own Data (Read/Write), Public Data (Read)" },
            { role: "Auditor", perm: "Logs & Reports (Read Only)" }
        ],

        // E. Risk Assessment (The Register)
        risks: risks,

        // F. Mitigation Controls
        mitigation: [
            "Enforce Multi-Factor Authentication (MFA) on all external access.",
            "Encrypt all sensitive databases (AES-256).",
            `Retain logs for ${inputs.logging === 'advanced' ? '12' : '6'} months.`,
            "Restrict vendor access to specific IP ranges / time windows."
        ],

        // G. Compliance
        compliance: [
            { std: "ISO 27001", status: "Recommended Framework" },
            { std: "GDPR/CCPA", status: inputs.dataTypes.includes('pii') ? "REQUIRED" : "N/A" },
            { std: "PCI-DSS", status: inputs.dataTypes.includes('financial') ? "REQUIRED" : "N/A" },
            { std: "SOC 2", status: inputs.industry === 'saas' ? "Highly Recommended" : "Optional" }
        ],

        // H. Logging
        logging: {
            retention: "12 Months (Hot storage for 3 months)",
            alerts: "Failed login spikes, Root access, Privileged creation",
            frequency: "Daily automated analysis, Weekly manual review"
        },

        // I. Incident Response
        incidentResponse: {
            levels: ["Low (Laptop check)", "Medium (Malware)", "High (Data Breach)"],
            steps: ["Identification", "Containment", "Eradication", "Recovery", "Lessons Learned"]
        },

        // J. Maturity Score
        maturity: maturity,

        // K. Recommendations
        recommendations: [
            inputs.mfa !== 'mandatory' ? "action: Upgrade to Mandatory MFA for all users." : null,
            inputs.adminCount > 3 ? "action: Reduce Admin count to < 3." : null,
            inputs.auditReady === 'no' ? "action: Begin evidence collection for Audit." : null,
            "action: Conduct annual Penetration Testing.",
            "action: Implement Security Awareness Training."
        ].filter(Boolean)
    };
}
