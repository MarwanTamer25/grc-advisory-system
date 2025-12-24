import React, { useMemo } from 'react';
import { generateReport } from '../logic/grcEngine';

const Report = ({ profile, onReset }) => {
    const data = useMemo(() => generateReport(profile), [profile]);

    return (
        <div className="container" style={{ paddingBottom: '4rem', maxWidth: '1000px' }}>

            {/* HEADER */}
            <div className="report-header">
                <div>
                    <h1>GRC ADVISORY REPORT</h1>
                    <p>Generated for {profile.name} | {new Date().toLocaleDateString()}</p>
                </div>
                <div className="no-print" style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-outline" onClick={() => window.print()}>Print / Export PDF</button>
                    <button className="btn btn-outline" onClick={onReset}>New Assessment</button>
                </div>
            </div>

            <div className="report-body">

                {/* A. EXECUTIVE SUMMARY */}
                <section className="box">
                    <h2>📘 A. Executive Summary</h2>
                    <div className="grid-3">
                        <div className="kpi">
                            <label>Security Posture</label>
                            <div style={{ color: 'var(--accent-primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>{data.summary.posture}</div>
                        </div>
                        <div className="kpi">
                            <label>Overall Risk</label>
                            <div style={{ color: 'var(--warning)', fontSize: '1.5rem', fontWeight: 'bold' }}>{data.summary.riskRating}</div>
                        </div>
                        <div className="kpi">
                            <label>Compliance Exposure</label>
                            <div>{data.summary.complianceExposure}</div>
                        </div>
                    </div>
                </section>

                {/* J. MATURITY SCORE (Moved up for impact) */}
                <section className="box">
                    <h2>📊 J. Security Maturity Score</h2>
                    <div className="grid-2">
                        <div>
                            <MetricBar label="Governance" score={data.maturity.governance} />
                            <MetricBar label="Access Control" score={data.maturity.access} />
                            <MetricBar label="Risk Management" score={data.maturity.risk} />
                            <MetricBar label="Compliance" score={data.maturity.compliance} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                            <div className="radial-score">{data.maturity.overall}%</div>
                            <div style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Overall Maturity</div>
                        </div>
                    </div>
                </section>

                {/* B. GOVERNANCE */}
                <section>
                    <h2>🏛️ B. Governance Framework</h2>
                    <div className="card-grid">
                        {data.governance.roles.map((r, i) => (
                            <div key={i} className="mini-card">
                                <strong>{r.title}</strong>
                                <p>{r.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* C. ACCESS & D. MATRIX */}
                <section>
                    <div className="grid-2">
                        <div>
                            <h2>🔐 C. Access Control</h2>
                            <table className="table">
                                <tbody>
                                    {data.access.stats.map((s, i) => <tr key={i}><td>{s.label}</td><td><strong>{s.value}</strong></td></tr>)}
                                    {data.access.rules.map((s, i) => <tr key={i}><td>{s.control}</td><td>{s.val}</td></tr>)}
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <h2>👤 D. Privilege Matrix</h2>
                            <table className="table">
                                <thead><tr><th>Role</th><th>Permissions</th></tr></thead>
                                <tbody>
                                    {data.matrix.map((m, i) => <tr key={i}><td>{m.role}</td><td style={{ fontSize: '0.85rem' }}>{m.perm}</td></tr>)}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* E. RISK REGISTER */}
                <section>
                    <h2>⚠️ E. Risk Assessment Report</h2>
                    <table className="table risk-table">
                        <thead><tr><th>ID</th><th>Risk Scenario</th><th>Impact</th><th>Likelihood</th><th>Level</th><th>Key Mitigation</th></tr></thead>
                        <tbody>
                            {data.risks.map(r => (
                                <tr key={r.id}>
                                    <td>{r.id}</td><td>{r.risk}</td><td>{r.impact}</td><td>{r.likelihood}</td>
                                    <td><span className={`badge badge-danger`}>{r.level}</span></td>
                                    <td>{r.mitigation}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                {/* G. COMPLIANCE & H. LOGGING */}
                <section>
                    <div className="grid-2">
                        <div>
                            <h2>📜 G. Compliance Status</h2>
                            <ul className="check-list">
                                {data.compliance.map((c, i) => (
                                    <li key={i}>
                                        <strong>{c.std}</strong>: {c.status}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2>🧪 H. Logging & Audit</h2>
                            <div className="mini-card">
                                <div><strong>Retention:</strong> {data.logging.retention}</div>
                                <div><strong>Audit Freq:</strong> {data.logging.frequency}</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* K. RECOMMENDATIONS */}
                <section className="box box-highlight">
                    <h2>📌 K. Actionable Recommendations</h2>
                    <ul className="action-list">
                        {data.recommendations.map((rec, i) => <li key={i}>{rec.replace('action: ', '')}</li>)}
                    </ul>
                </section>

                <section className="no-print" style={{ textAlign: 'center', marginTop: '4rem', opacity: 0.6 }}>
                    <p>📄 L. Deliverables: This report can be printed to PDF as a formal record.</p>
                </section>
            </div>

            <style>{`
        .report-header { display: flex; justifyContent: space-between; align-items: center; margin-bottom: 2rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 1rem; }
        h1 { margin: 0; font-size: 1.8rem; }
        h2 { color: var(--accent-primary); border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem; margin-top: 2.5rem; }
        .box { background: rgba(0,0,0,0.2); padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; }
        .box-highlight { border: 1px solid var(--accent-primary); background: rgba(56, 189, 248, 0.05); }
        .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }
        .kpi { text-align: center; }
        .card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
        .mini-card { background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 6px; }
        .table { width: 100%; border-collapse: collapse; margin-top: 0.5rem; }
        .table th, .table td { padding: 0.75rem; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .table th { color: var(--accent-secondary); font-size: 0.9rem; text-transform: uppercase; }
        .radial-score { width: 100px; height: 100px; border-radius: 50%; border: 8px solid var(--success); display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; }
        .action-list li { margin-bottom: 0.8rem; font-size: 1.1rem; }
        
        @media print {
          body { background: white; color: black; }
          .no-print { display: none; }
          .box, .mini-card, .table { background: none; border: 1px solid #ccc; color: black; }
          .table th { background: #eee; color: black; }
          h1, h2, h3 { color: black !important; }
          .radial-score { border-color: black; color: black; }
        }
      `}</style>
        </div>
    );
};

const MetricBar = ({ label, score }) => (
    <div style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
            <span>{label}</span>
            <span>{score}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${score}%`, height: '100%', background: score > 75 ? 'var(--success)' : (score > 50 ? 'var(--warning)' : 'var(--danger)') }}></div>
        </div>
    </div>
);

export default Report;
