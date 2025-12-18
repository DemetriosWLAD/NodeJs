import '../styles/zennova.css';
import { Link } from 'wouter';

export default function TermsOfService() {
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
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'var(--zn-text-dark)' }}>Terms of Service</h1>
                        <p style={{ color: 'var(--zn-text-gray)', marginBottom: '40px' }}>Last updated: December 2024</p>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>1. Acceptance of Terms</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                By accessing or using ZenNova.App, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>2. Description of Service</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                ZenNova is an AI-powered wellness navigation platform that provides personalized wellness recommendations and facilitates bookings for retreats, hotels, flights, and wellness experiences. Our service acts as an intermediary connecting users with third-party wellness providers.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>3. User Accounts</h2>
                            <ul style={{ color: 'var(--zn-text-gray)', lineHeight: '2', paddingLeft: '24px' }}>
                                <li>You must provide accurate and complete information when creating an account</li>
                                <li>You are responsible for maintaining the security of your account credentials</li>
                                <li>You must be at least 18 years old to use our services</li>
                                <li>One person or entity may only maintain one account</li>
                            </ul>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>4. Subscription & Payments</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8', marginBottom: '16px' }}>
                                <strong>Free Plan:</strong> Basic features available at no cost.
                            </p>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8', marginBottom: '16px' }}>
                                <strong>Paid Plans:</strong> Premium features require a monthly subscription. Prices are displayed in EUR and may be subject to promotional discounts as advertised.
                            </p>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                <strong>Cancellation:</strong> You may cancel your subscription at any time. Access continues until the end of your current billing period.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>5. Health Disclaimer</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                ZenNova provides wellness recommendations for informational purposes only. Our AI-generated suggestions are not medical advice. Always consult qualified healthcare professionals before making health-related decisions. We are not responsible for any health outcomes resulting from following our recommendations.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>6. Third-Party Services</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                Bookings made through ZenNova are subject to the terms and conditions of the respective service providers (hotels, retreats, airlines, etc.). We facilitate these bookings but are not responsible for the services provided by third parties.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>7. Intellectual Property</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                All content, features, and functionality of ZenNova are owned by us and protected by international copyright, trademark, and other intellectual property laws.
                            </p>
                        </section>

                        <section style={{ marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--zn-primary)' }}>8. Contact</h2>
                            <p style={{ color: 'var(--zn-text-gray)', lineHeight: '1.8' }}>
                                For questions about these Terms, contact us at:<br />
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
