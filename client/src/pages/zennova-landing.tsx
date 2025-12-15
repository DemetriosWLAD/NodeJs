import { useState } from 'react';
import '@/styles/zennova.css';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

type PlanType = 'basic' | 'standard' | 'premium';

export default function ZennovaLanding() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<PlanType>('standard');
    const [waitlistCount, setWaitlistCount] = useState(1247);
    const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
    const { toast } = useToast();

    const planNames = {
        'basic': 'Basic',
        'standard': 'Standard',
        'premium': 'Premium'
    };

    const planDetails = {
        'basic': 'Free forever',
        'standard': '€5/month forever (Early Bird)',
        'premium': '€35/month'
    };

    const openSignup = (plan: PlanType) => {
        setSelectedPlan(plan);
        setFormState('idle');
        setIsModalOpen(true);
    };

    const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormState('loading');

        const formData = new FormData(e.currentTarget);
        const email = formData.get('email');
        const name = formData.get('name');

        try {
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, name, plan: selectedPlan }),
            });

            const data = await response.json();

            if (response.ok) {
                setFormState('success');
                setWaitlistCount(prev => prev + 1);
                toast({
                    title: "Welcome to ZenNova! 🎉",
                    description: "Check your email for a welcome message.",
                });
            } else {
                throw new Error(data.error || 'Failed to signup');
            }
        } catch (error: any) {
            toast({
                title: "Oops!",
                description: error.message || "Something went wrong. Please try again.",
                variant: "destructive",
            });
            setFormState('idle');
        }
    };

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const faqs = [
        {
            q: "When will ZenNova launch?",
            a: "Beta access starts Winter 2025 for waitlist members. Full launch is planned for Spring 2026. Early adopters get lifetime pricing lock."
        },
        {
            q: "Which fitness trackers do you support?",
            a: "We integrate with Apple Health, Google Fit, Garmin, Fitbit, Whoop, Oura, and 50+ other devices. Your data stays unified in one place."
        },
        {
            q: "How does AI personalization work?",
            a: "Our AI analyzes your health data, goals, and preferences to provide tailored recommendations — from daily routines to retreat bookings. The more you use it, the smarter it gets."
        },
        {
            q: "Is my health data secure?",
            a: "Absolutely. We use bank-level encryption, never sell your data, and are GDPR compliant. Your wellness data is yours alone."
        },
        {
            q: "Can I cancel anytime?",
            a: "Yes! No contracts, no commitments. Cancel with one click whenever you want. Early Bird pricing stays locked even if you pause and return."
        },
        {
            q: "What makes ZenNova different from other wellness apps?",
            a: "We don't just track — we navigate. One unified hub replaces 10+ apps. AI turns your data into actionable steps. One-click booking for retreats, classes, and experiences."
        }
    ];

    return (
        <div className="zn-body">
            {/* HEADER */}
            <header className="zn-header" data-testid="header">
                <nav className="zn-nav">
                    <a href="#" className="zn-logo" data-testid="logo">ZenNova</a>
                    <div className="zn-nav-links">
                        <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works'); }} data-testid="link-how-it-works">How It Works</a>
                        <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }} data-testid="link-features">Features</a>
                        <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }} data-testid="link-pricing">Pricing</a>
                        <button className="zn-nav-cta" onClick={() => openSignup('standard')} data-testid="button-nav-cta">Join Waitlist</button>
                    </div>
                </nav>
            </header>

            {/* SECTION 1: HERO */}
            <section className="zn-hero" id="hero" data-testid="section-hero">
                <div className="zn-hero-content">
                    <div className="zn-hero-badge" data-testid="hero-badge">
                        <span className="zn-pulse"></span>
                        For True Wellness Warriors
                    </div>
                    <h1 className="zn-hero-title" data-testid="hero-title">
                        Don't track life —<br />
                        <span className="zn-gradient-text">navigate it.</span><br />
                        All in one app.
                    </h1>
                    <p className="zn-hero-subtitle" data-testid="hero-subtitle">
                        We create new life standard — wellness navigation.
                    </p>
                    <div className="zn-hero-ctas">
                        <button className="zn-btn-primary" onClick={() => openSignup('standard')} data-testid="button-hero-cta">
                            Start Your Journey
                        </button>
                        <button className="zn-btn-secondary" onClick={() => scrollToSection('how-it-works')} data-testid="button-hero-demo">
                            See How It Works
                        </button>
                    </div>
                    <div className="zn-trust-bar" data-testid="trust-bar">
                        <div className="zn-trust-item">
                            <span className="zn-trust-icon">🌍</span>
                            <span>47 countries</span>
                        </div>
                        <div className="zn-trust-item">
                            <span className="zn-trust-icon">✨</span>
                            <span>{waitlistCount.toLocaleString()} early adopters</span>
                        </div>
                        <div className="zn-trust-item">
                            <span className="zn-trust-icon">🔒</span>
                            <span>Privacy-first</span>
                        </div>
                    </div>
                </div>
                <div className="zn-hero-visual">
                    <div className="zn-phone-mockup">
                        <div className="zn-phone-screen">
                            <div className="zn-app-header">
                                <span className="zn-app-logo">ZN</span>
                                <span className="zn-app-title">Your Navigator</span>
                            </div>
                            <div className="zn-app-card">
                                <div className="zn-app-card-icon">🧬</div>
                                <div>
                                    <div className="zn-app-card-title">AI Insight</div>
                                    <div className="zn-app-card-text">Your HRV is 15% up! Perfect day for HIIT.</div>
                                </div>
                            </div>
                            <div className="zn-app-card">
                                <div className="zn-app-card-icon">📅</div>
                                <div>
                                    <div className="zn-app-card-title">Recommended</div>
                                    <div className="zn-app-card-text">Yoga retreat in Bali — matches your goals</div>
                                </div>
                            </div>
                            <button className="zn-app-btn">Book in 1 Click</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: THE PROBLEM */}
            <section className="zn-section zn-problem" id="problem" data-testid="section-problem">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">The Problem</span>
                        <h2 className="zn-section-title">Sound Familiar?</h2>
                        <p className="zn-section-subtitle">You're tracking everything. But nothing feels connected.</p>
                    </div>
                    <div className="zn-problem-grid">
                        <div className="zn-problem-card">
                            <div className="zn-problem-icon">📱</div>
                            <h3>App Overload</h3>
                            <p>10+ apps for fitness, sleep, nutrition, meditation... yet nothing talks to each other.</p>
                        </div>
                        <div className="zn-problem-card">
                            <div className="zn-problem-icon">🔍</div>
                            <h3>Hours of Research</h3>
                            <p>Finding the right retreat, class, or wellness experience takes forever. Too many options, no guidance.</p>
                        </div>
                        <div className="zn-problem-card">
                            <div className="zn-problem-icon">📊</div>
                            <h3>Data Without Action</h3>
                            <p>You have all the numbers — HRV, steps, calories — but what should you actually DO with them?</p>
                        </div>
                        <div className="zn-problem-card">
                            <div className="zn-problem-icon">😤</div>
                            <h3>Scattered Habits</h3>
                            <p>Your wellness routine feels fragmented. Tracking becomes a chore, not a lifestyle.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3: THE SOLUTION (AI) */}
            <section className="zn-section zn-solution" id="how-it-works" data-testid="section-solution">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">The Solution</span>
                        <h2 className="zn-section-title">How AI Navigation Works</h2>
                        <p className="zn-section-subtitle">From data to action in 5 simple steps</p>
                    </div>
                    <div className="zn-steps-timeline">
                        <div className="zn-step" data-testid="step-1">
                            <div className="zn-step-number">1</div>
                            <div className="zn-step-content">
                                <h3>Connect</h3>
                                <p>Link your wearables, health apps, and wellness data. Apple Health, Garmin, Whoop, Oura — all unified.</p>
                            </div>
                        </div>
                        <div className="zn-step" data-testid="step-2">
                            <div className="zn-step-number">2</div>
                            <div className="zn-step-content">
                                <h3>Understand</h3>
                                <p>AI analyzes your patterns, goals, and preferences. It learns what works for YOU specifically.</p>
                            </div>
                        </div>
                        <div className="zn-step" data-testid="step-3">
                            <div className="zn-step-number">3</div>
                            <div className="zn-step-content">
                                <h3>Navigate</h3>
                                <p>Get personalized recommendations: "Your HRV is low — skip HIIT today, try yoga instead."</p>
                            </div>
                        </div>
                        <div className="zn-step" data-testid="step-4">
                            <div className="zn-step-number">4</div>
                            <div className="zn-step-content">
                                <h3>Act</h3>
                                <p>One-click booking for retreats, classes, and experiences. No research needed — AI did it for you.</p>
                            </div>
                        </div>
                        <div className="zn-step" data-testid="step-5">
                            <div className="zn-step-number">5</div>
                            <div className="zn-step-content">
                                <h3>Thrive</h3>
                                <p>Build sustainable habits with our caring community. Replace scattered routines with a positive lifestyle.</p>
                            </div>
                        </div>
                    </div>
                    <div className="zn-privacy-badge" data-testid="privacy-badge">
                        <span className="zn-privacy-icon">🔒</span>
                        <div>
                            <strong>Your data stays yours.</strong>
                            <p>Bank-level encryption. GDPR compliant. We never sell your information.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4: CUSTOMER JOURNEY STORY */}
            <section className="zn-section zn-story" id="story" data-testid="section-story">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">Real Stories</span>
                        <h2 className="zn-section-title">From Burnout to Balance</h2>
                        <p className="zn-section-subtitle">See how ZenNova transforms wellness journeys</p>
                    </div>
                    <div className="zn-story-card">
                        <div className="zn-story-avatar">
                            <span>M</span>
                        </div>
                        <div className="zn-story-content">
                            <div className="zn-story-header">
                                <h3>Maria, 34</h3>
                                <span className="zn-story-tag">Wellness Warrior</span>
                            </div>
                            <div className="zn-story-quote">
                                "I was using 8 different apps. Sleep tracker, nutrition app, fitness tracker, meditation timer... 
                                Nothing connected. I spent hours researching retreats, reading reviews, comparing prices."
                            </div>
                            <div className="zn-story-divider">
                                <span>After ZenNova</span>
                            </div>
                            <div className="zn-story-result">
                                <p>"One app. One dashboard. AI that actually understands my goals. Last week, it suggested a yoga retreat 
                                in Portugal that matched my schedule, budget, AND fitness level. Booked it in 30 seconds."</p>
                                <div className="zn-story-stats">
                                    <div className="zn-story-stat">
                                        <span className="zn-stat-number">8→1</span>
                                        <span className="zn-stat-label">Apps replaced</span>
                                    </div>
                                    <div className="zn-story-stat">
                                        <span className="zn-stat-number">5h</span>
                                        <span className="zn-stat-label">Saved weekly</span>
                                    </div>
                                    <div className="zn-story-stat">
                                        <span className="zn-stat-number">30s</span>
                                        <span className="zn-stat-label">To book retreat</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5: KEY FEATURES */}
            <section className="zn-section zn-features" id="features" data-testid="section-features">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">Key Features</span>
                        <h2 className="zn-section-title">Finally! A Universal Solution</h2>
                        <p className="zn-section-subtitle">Three pillars of wellness navigation</p>
                    </div>
                    <div className="zn-features-grid">
                        <div className="zn-feature-card zn-feature-main" data-testid="feature-1">
                            <div className="zn-feature-icon">💚</div>
                            <h3>Healthy Attachment</h3>
                            <p>Replace scattered routines with a sustainable lifestyle. It's not tracking — it's caring. Build positive habits that stick.</p>
                            <ul className="zn-feature-list">
                                <li>Unified wellness dashboard</li>
                                <li>Caring community support</li>
                                <li>Progress visualization</li>
                            </ul>
                        </div>
                        <div className="zn-feature-card" data-testid="feature-2">
                            <div className="zn-feature-icon">⚡</div>
                            <h3>1-Click Actions</h3>
                            <p>From data to decision in seconds. Simple steps instead of complex research and endless scrolling.</p>
                            <ul className="zn-feature-list">
                                <li>AI recommendations</li>
                                <li>Instant booking</li>
                                <li>Smart scheduling</li>
                            </ul>
                        </div>
                        <div className="zn-feature-card" data-testid="feature-3">
                            <div className="zn-feature-icon">🎯</div>
                            <h3>One Wellness Hub</h3>
                            <p>Replace 10+ apps with one intelligent platform. Everything connected. Everything in sync.</p>
                            <ul className="zn-feature-list">
                                <li>50+ device integrations</li>
                                <li>Unified data view</li>
                                <li>Cross-platform sync</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 6: SOCIAL PROOF & TRUST */}
            <section className="zn-section zn-trust" id="trust" data-testid="section-trust">
                <div className="zn-container">
                    <div className="zn-stats-grid">
                        <div className="zn-stat-card" data-testid="stat-1">
                            <div className="zn-stat-value">{waitlistCount.toLocaleString()}+</div>
                            <div className="zn-stat-desc">Early Adopters</div>
                        </div>
                        <div className="zn-stat-card" data-testid="stat-2">
                            <div className="zn-stat-value">47</div>
                            <div className="zn-stat-desc">Countries</div>
                        </div>
                        <div className="zn-stat-card" data-testid="stat-3">
                            <div className="zn-stat-value">50+</div>
                            <div className="zn-stat-desc">Device Integrations</div>
                        </div>
                        <div className="zn-stat-card" data-testid="stat-4">
                            <div className="zn-stat-value">100%</div>
                            <div className="zn-stat-desc">Privacy Focused</div>
                        </div>
                    </div>
                    <div className="zn-integrations">
                        <p className="zn-integrations-title">Connects with your favorite devices</p>
                        <div className="zn-integrations-grid">
                            <div className="zn-integration-badge">Apple Health</div>
                            <div className="zn-integration-badge">Garmin</div>
                            <div className="zn-integration-badge">Fitbit</div>
                            <div className="zn-integration-badge">Whoop</div>
                            <div className="zn-integration-badge">Oura</div>
                            <div className="zn-integration-badge">Google Fit</div>
                        </div>
                    </div>
                    <div className="zn-security-badges">
                        <div className="zn-security-badge">
                            <span>🔐</span>
                            <span>Bank-Level Encryption</span>
                        </div>
                        <div className="zn-security-badge">
                            <span>🇪🇺</span>
                            <span>GDPR Compliant</span>
                        </div>
                        <div className="zn-security-badge">
                            <span>🚫</span>
                            <span>Never Sell Data</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 7: PRICING */}
            <section className="zn-section zn-pricing" id="pricing" data-testid="section-pricing">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">Pricing</span>
                        <h2 className="zn-section-title">Choose Your Journey</h2>
                        <p className="zn-section-subtitle">Start free. Upgrade anytime. Cancel anytime.</p>
                    </div>
                    <div className="zn-pricing-grid">
                        {/* BASIC */}
                        <div className="zn-pricing-card" data-testid="pricing-basic">
                            <h3 className="zn-pricing-name">Basic</h3>
                            <p className="zn-pricing-desc">For curious explorers</p>
                            <div className="zn-pricing-amount">
                                <span className="zn-price">€0</span>
                                <span className="zn-price-period">forever free</span>
                            </div>
                            <ul className="zn-pricing-features">
                                <li>Connect fitness trackers</li>
                                <li>5 AI questions/month</li>
                                <li>Basic wellness tips</li>
                                <li>Community access</li>
                            </ul>
                            <button className="zn-pricing-btn" onClick={() => openSignup('basic')} data-testid="button-basic">
                                Start Free
                            </button>
                        </div>

                        {/* STANDARD */}
                        <div className="zn-pricing-card zn-pricing-featured" data-testid="pricing-standard">
                            <div className="zn-pricing-badge">⭐ MOST POPULAR</div>
                            <h3 className="zn-pricing-name">Standard</h3>
                            <p className="zn-pricing-desc">For serious enthusiasts</p>
                            <div className="zn-pricing-amount">
                                <span className="zn-price-old">€10</span>
                                <span className="zn-price zn-price-green">€5</span>
                                <span className="zn-price-period">per month</span>
                            </div>
                            <div className="zn-early-bird">
                                🎁 Early Bird: €5/month locked forever!
                            </div>
                            <ul className="zn-pricing-features">
                                <li><strong>Everything in Basic</strong></li>
                                <li>Unlimited AI consultations</li>
                                <li>Personal route planning</li>
                                <li>One-click booking</li>
                                <li>Live journey support</li>
                                <li>Share stories & photos</li>
                                <li>Priority support 24/7</li>
                            </ul>
                            <button className="zn-pricing-btn zn-pricing-btn-primary" onClick={() => openSignup('standard')} data-testid="button-standard">
                                Get 50% OFF Forever
                            </button>
                            <p className="zn-pricing-note">First 1,000 users only</p>
                        </div>

                        {/* PREMIUM */}
                        <div className="zn-pricing-card" data-testid="pricing-premium">
                            <h3 className="zn-pricing-name">Premium</h3>
                            <p className="zn-pricing-desc">For wellness warriors</p>
                            <div className="zn-pricing-amount">
                                <span className="zn-price">€35</span>
                                <span className="zn-price-period">per month</span>
                            </div>
                            <ul className="zn-pricing-features">
                                <li><strong>Everything in Standard</strong></li>
                                <li>AI concierge 24/7</li>
                                <li>VIP partner access</li>
                                <li>Personal wellness manager</li>
                                <li>Exclusive retreats</li>
                                <li>Custom wellness programs</li>
                            </ul>
                            <button className="zn-pricing-btn" onClick={() => openSignup('premium')} data-testid="button-premium">
                                Choose Premium
                            </button>
                        </div>
                    </div>
                    <p className="zn-launch-info">
                        🚀 Launch: Spring 2026 • 🎁 Early Access: Winter 2025
                    </p>
                </div>
            </section>

            {/* SECTION 8: FAQ */}
            <section className="zn-section zn-faq" id="faq" data-testid="section-faq">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">FAQ</span>
                        <h2 className="zn-section-title">Questions & Answers</h2>
                    </div>
                    <div className="zn-faq-list">
                        {faqs.map((faq, index) => (
                            <div 
                                key={index} 
                                className={`zn-faq-item ${expandedFaq === index ? 'active' : ''}`}
                                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                data-testid={`faq-item-${index}`}
                            >
                                <div className="zn-faq-question">
                                    <span>{faq.q}</span>
                                    <span className="zn-faq-icon">{expandedFaq === index ? '−' : '+'}</span>
                                </div>
                                {expandedFaq === index && (
                                    <div className="zn-faq-answer">{faq.a}</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 9: FINAL CTA */}
            <section className="zn-section zn-final-cta" id="final-cta" data-testid="section-final-cta">
                <div className="zn-container">
                    <div className="zn-cta-content">
                        <h2>Ready to Navigate Your Wellness?</h2>
                        <p>Join {waitlistCount.toLocaleString()}+ early adopters. Get exclusive beta access and Early Bird pricing.</p>
                        <button className="zn-cta-button" onClick={() => openSignup('standard')} data-testid="button-final-cta">
                            Start Your Journey
                        </button>
                        <p className="zn-cta-note">
                            🎁 First 1,000 users: €5/month forever (instead of €10)<br />
                            No credit card required now.
                        </p>
                    </div>
                </div>
            </section>

            {/* SECTION 10: FOOTER */}
            <footer className="zn-footer" data-testid="footer">
                <div className="zn-container">
                    <div className="zn-footer-content">
                        <div className="zn-footer-brand">
                            <span className="zn-footer-logo">ZenNova</span>
                            <p>Don't track life — navigate it.</p>
                        </div>
                        <div className="zn-footer-links">
                            <div className="zn-footer-col">
                                <h4>Product</h4>
                                <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>Features</a>
                                <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Pricing</a>
                                <a href="#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a>
                            </div>
                            <div className="zn-footer-col">
                                <h4>Company</h4>
                                <a href="mailto:hello@zennova.app">Contact</a>
                                <a href="#">Privacy Policy</a>
                                <a href="#">Terms of Service</a>
                            </div>
                            <div className="zn-footer-col">
                                <h4>Connect</h4>
                                <a href="#">Instagram</a>
                                <a href="#">Twitter</a>
                                <a href="#">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                    <div className="zn-footer-bottom">
                        <p>Made with 💚 in Vienna</p>
                        <p>© 2025 ZenNova.App • All rights reserved</p>
                    </div>
                </div>
            </footer>

            {/* SIGNUP MODAL */}
            {isModalOpen && (
                <div className="zn-modal-overlay" onClick={() => setIsModalOpen(false)} data-testid="modal-overlay">
                    <div className="zn-modal" onClick={(e) => e.stopPropagation()} data-testid="signup-modal">
                        <button className="zn-modal-close" onClick={() => setIsModalOpen(false)} data-testid="button-close-modal">×</button>
                        
                        {formState !== 'success' ? (
                            <>
                                <h2 className="zn-modal-title">Join the Waitlist</h2>
                                <p className="zn-modal-subtitle">Get early access • <strong>{waitlistCount.toLocaleString()}</strong> people waiting</p>
                                
                                <form onSubmit={handleSignup} className="zn-modal-form" data-testid="signup-form">
                                    <div className="zn-form-group">
                                        <label>Email *</label>
                                        <input 
                                            type="email" 
                                            name="email" 
                                            required 
                                            placeholder="your@email.com"
                                            data-testid="input-email"
                                        />
                                    </div>
                                    <div className="zn-form-group">
                                        <label>Name *</label>
                                        <input 
                                            type="text" 
                                            name="name" 
                                            required 
                                            placeholder="Your name"
                                            data-testid="input-name"
                                        />
                                    </div>
                                    
                                    <div className="zn-plan-info">
                                        <div className="zn-plan-name">
                                            Selected Plan: <strong>{planNames[selectedPlan]}</strong>
                                        </div>
                                        <div className="zn-plan-price">{planDetails[selectedPlan]}</div>
                                    </div>
                                    
                                    <button 
                                        type="submit" 
                                        className="zn-btn-primary zn-btn-full"
                                        disabled={formState === 'loading'}
                                        data-testid="button-submit"
                                    >
                                        {formState === 'loading' ? 'Joining...' : 'Join Waitlist'}
                                    </button>
                                    
                                    <p className="zn-modal-note">
                                        ✓ No credit card required<br />
                                        ✓ Early Bird price locked forever
                                    </p>
                                </form>
                            </>
                        ) : (
                            <div className="zn-success-message" data-testid="success-message">
                                <div className="zn-success-icon">🎉</div>
                                <h3>Welcome to ZenNova!</h3>
                                <p>Check your email — we've sent you a welcome message.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <Toaster />
        </div>
    );
}
