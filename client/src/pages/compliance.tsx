import '../styles/zennova.css';
import { Link } from 'wouter';

export default function Compliance() {
    return (
        <div className="zn-body">
            <header className="zn-header">
                <nav className="zn-nav">
                    <Link href="/" className="zn-logo">ZenNova</Link>
                    <Link href="/" className="zn-nav-cta">Back to Home</Link>
                </nav>
            </header>

            <main style={{ paddingTop: '120px', paddingBottom: '80px' }}>
                <div className="zn-container">
                    <article style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'var(--zn-text-dark)' }}>GDPR & EU AI Act Compliance</h1>
                        <p style={{ color: 'var(--zn-text-gray)', marginBottom: '40px' }}>Last updated: December 2024</p>

                        <section style={{ marginBottom: '48px' }}>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '24px', color: 'var(--zn-primary)' }}>GDPR Compliance</h2>
                            
                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Data Protection Officer</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                    Contact our Data Protection Officer at <a href="mailto:hello@zennova.app" style={{ color: 'var(--zn-primary)' }}>hello@zennova.app</a> for any GDPR-related inquiries.
                                </p>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Legal Basis for Processing</h3>
                                <ul style={{ color: 'var(--zn-text-gray)', lineHeight: '2', paddingLeft: '24px' }}>
                                    <li><strong>Consent:</strong> For processing health data and marketing communications</li>
                                    <li><strong>Contract:</strong> For providing our wellness navigation services</li>
                                    <li><strong>Legitimate Interest:</strong> For improving our platform and preventing fraud</li>
                                </ul>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Data Subject Rights</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8', marginBottom: '12px' }}>
                                    Under GDPR, EU residents have the following rights:
                                </p>
                                <ul style={{ color: 'var(--zn-text-gray)', lineHeight: '2', paddingLeft: '24px' }}>
                                    <li>Right to Access (Art. 15)</li>
                                    <li>Right to Rectification (Art. 16)</li>
                                    <li>Right to Erasure / "Right to be Forgotten" (Art. 17)</li>
                                    <li>Right to Restriction of Processing (Art. 18)</li>
                                    <li>Right to Data Portability (Art. 20)</li>
                                    <li>Right to Object (Art. 21)</li>
                                </ul>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Data Retention</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                    We retain your data only as long as necessary to provide our services or as required by law. Upon account deletion, personal data is removed within 30 days, except where legal retention is required.
                                </p>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>International Transfers</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                    Your data is stored in EU-based data centers. Any transfers outside the EEA are protected by Standard Contractual Clauses (SCCs) approved by the European Commission.
                                </p>
                            </div>
                        </section>

                        <section style={{ marginBottom: '48px' }}>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '24px', color: 'var(--zn-accent)' }}>EU AI Act Compliance</h2>
                            
                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>AI System Classification</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                    ZenNova's AI-powered recommendation system is classified as a <strong>limited-risk AI system</strong> under the EU AI Act. Our system provides wellness suggestions and booking facilitation, not medical diagnosis or treatment.
                                </p>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Transparency Requirements</h3>
                                <ul style={{ color: 'var(--zn-text-gray)', lineHeight: '2', paddingLeft: '24px' }}>
                                    <li>Users are clearly informed when interacting with AI-generated content</li>
                                    <li>AI recommendations are labeled as such throughout the platform</li>
                                    <li>We explain how AI personalization works in our product documentation</li>
                                </ul>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Human Oversight</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                    Our AI system operates under human oversight. Users always have the final decision on booking and wellness choices. AI recommendations are suggestions, not mandates.
                                </p>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Data Quality & Bias Mitigation</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                    We regularly audit our AI models for bias and ensure training data is diverse and representative. Our recommendation algorithms are designed to be fair and inclusive across all user demographics.
                                </p>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--zn-text-dark)' }}>Technical Documentation</h3>
                                <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                    We maintain comprehensive technical documentation of our AI systems, including risk assessments and performance metrics, in compliance with EU AI Act requirements.
                                </p>
                            </div>
                        </section>

                        <section style={{ marginBottom: '32px', padding: '24px', background: 'var(--zn-bg-light-green)', borderRadius: '16px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>Questions or Concerns?</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                If you have any questions about our compliance practices or wish to exercise your rights, please contact us at:<br /><br />
                                <strong>Email:</strong> <a href="mailto:hello@zennova.app" style={{ color: 'var(--zn-primary)' }}>hello@zennova.app</a><br />
                                <strong>Address:</strong> Vienna, Austria
                            </p>
                        </section>
                    </article>
                </div>
            </main>

            <footer className="zn-footer">
                <div className="zn-container">
                    <div className="zn-footer-bottom">
                        <p>Made with 💚 in Vienna</p>
                        <p>© 2025 ZenNova.App • All rights reserved</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
