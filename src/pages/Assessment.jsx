import React, { useState } from 'react';
import {
    INDUSTRIES, REGIONS, BUSINESS_MODELS, COMPANY_SIZES,
    HOSTING_TYPES, OS_TYPES, DATA_TYPES, DATA_VOLUMES,
    SECURITY_PREFS, RISK_TOLERANCE
} from '../logic/constants';

const Assessment = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const totalSteps = 6;

    const [formData, setFormData] = useState({
        // A. Profile
        name: '', region: 'us', model: 'b2b', industry: 'saas', size: '11-50',
        // B. Org
        employees: 25, departments: 4, remote: 'yes', vendors: 'yes', outsourcedIT: 'no',
        // C. Tech
        hosting: 'cloud', cloudProvider: 'aws', os: 'mac', saas: 'yes', network: 'yes',
        // D. Data
        dataTypes: [], dataVolume: 'medium',
        // E. Security
        mfa: 'mandatory', password: 'strong', logging: 'advanced', adminCount: 2,
        // F. Compliance
        riskTolerance: 'medium', auditReady: 'no'
    });

    const update = (field, value) => setFormData(p => ({ ...p, [field]: value }));
    const toggle = (field, value) => {
        setFormData(p => {
            const arr = p[field];
            return { ...p, [field]: arr.includes(value) ? arr.filter(x => x !== value) : [...arr, value] };
        });
    };

    const next = () => step < totalSteps ? setStep(step + 1) : onComplete(formData);
    const back = () => setStep(Math.max(1, step - 1));

    return (
        <div className="container" style={{ maxWidth: '800px', paddingTop: '2rem' }}>
            <div className="glass-card">
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ margin: 0 }}>Consultant Assessment</h2>
                    <span className="badge badge-warning">Section {step} / {totalSteps}</span>
                </div>

                {/* STEP 1: BUSINESS PROFILE */}
                {step === 1 && (
                    <div className="animate-fade-in">
                        <h3>A. Business Profile</h3>
                        <div className="input-group">
                            <label>Company Name</label>
                            <input type="text" className="form-control" value={formData.name} onChange={e => update('name', e.target.value)} />
                        </div>
                        <div className="grid-2">
                            <Select label="Region" value={formData.region} onChange={e => update('region', e.target.value)} options={REGIONS} />
                            <Select label="Industry" value={formData.industry} onChange={e => update('industry', e.target.value)} options={INDUSTRIES} />
                            <Select label="Business Model" value={formData.model} onChange={e => update('model', e.target.value)} options={BUSINESS_MODELS} />
                            <Select label="Company Size" value={formData.size} onChange={e => update('size', e.target.value)} options={COMPANY_SIZES} />
                        </div>
                    </div>
                )}

                {/* STEP 2: ORGANIZATION */}
                {step === 2 && (
                    <div className="animate-fade-in">
                        <h3>B. Organization & Workforce</h3>
                        <div className="grid-2">
                            <div className="input-group">
                                <label>Number of Employees</label>
                                <input type="number" className="form-control" value={formData.employees} onChange={e => update('employees', parseInt(e.target.value))} />
                            </div>
                            <div className="input-group">
                                <label>Internal Departments</label>
                                <input type="number" className="form-control" value={formData.departments} onChange={e => update('departments', parseInt(e.target.value))} />
                            </div>
                        </div>
                        <div className="grid-2">
                            <RadioGroup label="Remote Employees?" value={formData.remote} onChange={v => update('remote', v)} options={['yes', 'no']} />
                            <RadioGroup label="Third-Party Vendors?" value={formData.vendors} onChange={v => update('vendors', v)} options={['yes', 'no']} />
                            <RadioGroup label="Outsourced IT?" value={formData.outsourcedIT} onChange={v => update('outsourcedIT', v)} options={['yes', 'no']} />
                        </div>
                    </div>
                )}

                {/* STEP 3: TECHNOLOGY */}
                {step === 3 && (
                    <div className="animate-fade-in">
                        <h3>C. Technology Environment</h3>
                        <div className="grid-2">
                            <Select label="Hosting Type" value={formData.hosting} onChange={e => update('hosting', e.target.value)} options={HOSTING_TYPES} />
                            {formData.hosting !== 'onprem' && (
                                <div className="input-group">
                                    <label>Cloud Provider</label>
                                    <select className="form-control" value={formData.cloudProvider} onChange={e => update('cloudProvider', e.target.value)}>
                                        <option value="aws">AWS</option><option value="azure">Azure</option><option value="gcp">GCP</option>
                                    </select>
                                </div>
                            )}
                            <Select label="Operating System" value={formData.os} onChange={e => update('os', e.target.value)} options={OS_TYPES} />
                        </div>
                        <div className="grid-2" style={{ marginTop: '1rem' }}>
                            <RadioGroup label="Uses SaaS Apps?" value={formData.saas} onChange={v => update('saas', v)} options={['yes', 'no']} />
                            <RadioGroup label="Internal Network/VPN?" value={formData.network} onChange={v => update('network', v)} options={['yes', 'no']} />
                        </div>
                    </div>
                )}

                {/* STEP 4: DATA */}
                {step === 4 && (
                    <div className="animate-fade-in">
                        <h3>D. Data Sensitivity & Assets</h3>
                        <div className="input-group">
                            <label>Data Volume</label>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                {DATA_VOLUMES.map(d => (
                                    <button key={d.id} className={`btn ${formData.dataVolume === d.id ? '' : 'btn-outline'}`} onClick={() => update('dataVolume', d.id)} style={{ flex: 1 }}>{d.label}</button>
                                ))}
                            </div>
                        </div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Types of Data Stored</label>
                        <div style={{ display: 'grid', gap: '0.8rem', gridTemplateColumns: '1fr 1fr' }}>
                            {DATA_TYPES.map(d => (
                                <label key={d.id} style={checkStyle(formData.dataTypes.includes(d.id))}>
                                    <input type="checkbox" checked={formData.dataTypes.includes(d.id)} onChange={() => toggle('dataTypes', d.id)} style={{ marginRight: '0.5rem' }} />
                                    {d.label}
                                </label>
                            ))}
                        </div>
                    </div>
                )}

                {/* STEP 5: SECURITY PREFS */}
                {step === 5 && (
                    <div className="animate-fade-in">
                        <h3>E. Access & Security Preferences</h3>
                        <div className="grid-2">
                            <Select label="MFA Policy" value={formData.mfa} onChange={e => update('mfa', e.target.value)} options={SECURITY_PREFS.mfa} />
                            <Select label="Password Policy" value={formData.password} onChange={e => update('password', e.target.value)} options={SECURITY_PREFS.password} />
                            <Select label="Logging Level" value={formData.logging} onChange={e => update('logging', e.target.value)} options={SECURITY_PREFS.logging} />
                            <div className="input-group">
                                <label>Admin Users</label>
                                <input type="number" className="form-control" value={formData.adminCount} onChange={e => update('adminCount', parseInt(e.target.value))} />
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 6: COMPLIANCE */}
                {step === 6 && (
                    <div className="animate-fade-in">
                        <h3>F. Compliance & Risk Awareness</h3>
                        <Select label="Risk Tolerance" value={formData.riskTolerance} onChange={e => update('riskTolerance', e.target.value)} options={RISK_TOLERANCE} />
                        <div style={{ marginTop: '1rem' }}>
                            <RadioGroup label="Audit Readiness (Do you expect an audit soon?)" value={formData.auditReady} onChange={v => update('auditReady', v)} options={['yes', 'no']} />
                        </div>

                        <div className="glass-card" style={{ marginTop: '2rem', background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52, 211, 153, 0.3)' }}>
                            <h4 style={{ marginTop: 0 }}>Ready to Generate?</h4>
                            <p>We will map all 30+ inputs to ISO/NIST frameworks and calculate your security maturity score.</p>
                        </div>
                    </div>
                )}

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                    <button className="btn btn-outline" onClick={back} disabled={step === 1}>Back</button>
                    <button className="btn" onClick={next}>{step === totalSteps ? 'Generate Ultimate Report' : 'Next Section'}</button>
                </div>
            </div>
        </div>
    );
};

// Components
const Select = ({ label, value, onChange, options }) => (
    <div className="input-group">
        <label>{label}</label>
        <select className="form-control" value={value} onChange={onChange}>
            {options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
    </div>
);

const RadioGroup = ({ label, value, onChange, options }) => (
    <div className="input-group">
        <label>{label}</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
            {options.map(o => (
                <button key={o} className={`btn ${value === o ? '' : 'btn-outline'}`} onClick={() => onChange(o)} style={{ textTransform: 'capitalize', padding: '0.5rem 1rem' }}>{o}</button>
            ))}
        </div>
    </div>
);

const checkStyle = (active) => ({
    display: 'flex', alignItems: 'center', padding: '0.8rem', borderRadius: '4px',
    background: active ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255,255,255,0.05)',
    cursor: 'pointer', border: active ? '1px solid var(--accent-primary)' : '1px solid transparent'
});

export default Assessment;
