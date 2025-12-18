import '../styles/zennova.css';
import { Link } from 'wouter';

export default function PrivacyPolicy() {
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
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'var(--zn-text-dark)' }}>Privacy Policy</h1>
                        <p style={{ color: 'var(--zn-text-gray)', marginBottom: '40px' }}>Last updated: December 2024</p>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>1. Introduction</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                ZenNova.App ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our wellness navigation platform.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>2. Information We Collect</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8', marginBottom: '16px' }}>
                                <strong>Personal Information:</strong> Name, email address, and contact details you provide when joining our waitlist or creating an account.
                            </p>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8', marginBottom: '16px' }}>
                                <strong>Health & Wellness Data:</strong> With your explicit consent, we may collect data from connected fitness trackers (heart rate, sleep, activity levels) to provide personalized recommendations.
                            </p>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                <strong>Usage Data:</strong> Information about how you interact with our platform to improve our services.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>3. How We Use Your Information</h2>
                            <ul style={{ color: 'var(--zn-text-gray)', lineHeight: '2', paddingLeft: '24px' }}>
                                <li>To provide personalized wellness recommendations</li>
                                <li>To process bookings for retreats, hotels, and experiences</li>
                                <li>To send you updates about our services (with your consent)</li>
                                <li>To improve and optimize our platform</li>
                                <li>To comply with legal obligations</li>
                            </ul>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>4. Data Security</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                We implement bank-level encryption (AES-256) and industry-standard security measures to protect your personal and health data. Your data is stored securely in GDPR-compliant data centers within the European Union.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>5. Your Rights</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8', marginBottom: '16px' }}>
                                Under GDPR, you have the right to:
                            </p>
                            <ul style={{ color: 'var(--zn-text-gray)', lineHeight: '2', paddingLeft: '24px' }}>
                                <li>Access your personal data</li>
                                <li>Rectify inaccurate data</li>
                                <li>Request deletion of your data</li>
                                <li>Object to processing</li>
                                <li>Data portability</li>
                                <li>Withdraw consent at any time</li>
                            </ul>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>6. Contact Us</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                For any privacy-related questions or to exercise your rights, contact us at:<br />
                                <a href="mailto:hello@zennova.app" style={{ color: 'var(--zn-primary)' }}>hello@zennova.app</a>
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
