import { useState, useEffect, useRef } from 'react';
import '@/styles/zennova.css';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { motion, useInView } from 'framer-motion';
import { translations, Language } from '@/lib/translations';

type PlanType = 'none' | 'basic' | 'standard' | 'premium';


const AnimatedSection = ({ children, className, id, delay = 0, ...props }: { 
    children: React.ReactNode; 
    className?: string; 
    id?: string;
    delay?: number;
    [key: string]: any;
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    
    return (
        <motion.section
            ref={ref}
            className={className}
            id={id}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
            {...props}
        >
            {children}
        </motion.section>
    );
};

export default function ZennovaLanding() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<PlanType>('none');
    const [waitlistCount, setWaitlistCount] = useState(1247);
    const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
    const [expandedPrivacy, setExpandedPrivacy] = useState<number | null>(null);
    const [lang, setLang] = useState<Language>('en');
    const [showDemo, setShowDemo] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [showStoryModal, setShowStoryModal] = useState(false);
    const [storyFormState, setStoryFormState] = useState<'idle' | 'loading' | 'success'>('idle');
    const { toast } = useToast();
    
    const t = translations[lang];

    // Countdown timer to August 1, 2026
    useEffect(() => {
        const targetDate = new Date('2026-08-01T00:00:00').getTime();
        
        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            if (distance > 0) {
                setCountdown({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((distance % (1000 * 60)) / 1000)
                });
            }
        };
        
        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, []);

    const planNamesI18n: Record<string, Record<PlanType, string>> = {
        en: { none: 'Waitlist Only', basic: 'Basic', standard: 'Standard', premium: 'Premium' },
        de: { none: 'Nur Warteliste', basic: 'Basic', standard: 'Standard', premium: 'Premium' },
        fr: { none: 'Liste d\'attente', basic: 'Basic', standard: 'Standard', premium: 'Premium' },
        ru: { none: 'Только лист ожидания', basic: 'Basic', standard: 'Standard', premium: 'Premium' }
    };
    const planNames = planNamesI18n[lang] || planNamesI18n.en;

    const planDetailsI18n: Record<string, Record<PlanType, string>> = {
        en: { none: 'Free — no commitment', basic: 'Free', standard: '€5/month for first year', premium: '€17.50/month for first 6 months (50% off)' },
        de: { none: 'Kostenlos — ohne Verpflichtung', basic: 'Kostenlos', standard: '€5/Monat für das erste Jahr', premium: '€17.50/Monat für die ersten 6 Monate (50% Rabatt)' },
        fr: { none: 'Gratuit — sans engagement', basic: 'Gratuit', standard: '€5/mois la première année', premium: '€17.50/mois les 6 premiers mois (50% de réduction)' },
        ru: { none: 'Бесплатно — без обязательств', basic: 'Бесплатно', standard: '€5/мес первый год', premium: '€17.50/мес первые 6 месяцев (скидка 50%)' }
    };
    const planDetails = planDetailsI18n[lang] || planDetailsI18n.en;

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
                    title: t.modal.successTitle,
                    description: t.modal.successText,
                });
            } else {
                throw new Error(data.error || 'Failed to signup');
            }
        } catch (error: any) {
            const errorMsgs: Record<string, { title: string; desc: string }> = {
                en: { title: "Oops!", desc: "Something went wrong. Please try again." },
                de: { title: "Ups!", desc: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut." },
                fr: { title: "Oups!", desc: "Une erreur s'est produite. Veuillez réessayer." },
                ru: { title: "Ой!", desc: "Что-то пошло не так. Попробуйте ещё раз." }
            };
            toast({
                title: errorMsgs[lang]?.title || errorMsgs.en.title,
                description: error.message || errorMsgs[lang]?.desc || errorMsgs.en.desc,
                variant: "destructive",
            });
            setFormState('idle');
        }
    };

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="zn-body">
            {/* HEADER */}
            <header className="zn-header" data-testid="header">
                <nav className="zn-nav">
                    <a href="#" className="zn-logo" data-testid="logo">
                        <img src="/logo.webp" alt="ZenNova.App" className="zn-logo-img" />
                    </a>
                    <button 
                        className="zn-mobile-menu-btn" 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        data-testid="mobile-menu-btn"
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                    <div className={`zn-nav-links ${mobileMenuOpen ? 'zn-nav-open' : ''}`}>
                        <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works'); setMobileMenuOpen(false); }} data-testid="link-how-it-works">{t.nav.howItWorks}</a>
                        <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); setMobileMenuOpen(false); }} data-testid="link-features">{t.nav.features}</a>
                        <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); setMobileMenuOpen(false); }} data-testid="link-pricing">{t.nav.pricing}</a>
                        <a href="#community" onClick={(e) => { e.preventDefault(); scrollToSection('community'); setMobileMenuOpen(false); }} data-testid="link-community">{t.nav.community}</a>
                        <div className="zn-lang-toggle" data-testid="lang-toggle">
                            <button 
                                className={`zn-lang-btn ${lang === 'en' ? 'active' : ''}`}
                                onClick={() => setLang('en')}
                                data-testid="lang-en"
                            >EN</button>
                            <button 
                                className={`zn-lang-btn ${lang === 'de' ? 'active' : ''}`}
                                onClick={() => setLang('de')}
                                data-testid="lang-de"
                            >DE</button>
                            <button 
                                className={`zn-lang-btn ${lang === 'fr' ? 'active' : ''}`}
                                onClick={() => setLang('fr')}
                                data-testid="lang-fr"
                            >FR</button>
                            <button 
                                className={`zn-lang-btn ${lang === 'ru' ? 'active' : ''}`}
                                onClick={() => setLang('ru')}
                                data-testid="lang-ru"
                            >RU</button>
                        </div>
                        <button className="zn-nav-cta" onClick={() => { openSignup('none'); setMobileMenuOpen(false); }} data-testid="button-nav-cta">{t.nav.joinWaitlist}</button>
                    </div>
                </nav>
            </header>

            {/* DISCLAIMER BANNER */}
            <div className="zn-disclaimer-banner" data-testid="disclaimer-banner">
                <div className="zn-container">
                    <div className="zn-disclaimer-content">
                        <div className="zn-disclaimer-icon">ℹ️</div>
                        <div>
                            <strong>{t.disclaimer.title}:</strong> {t.disclaimer.text}
                            <br />
                            <span style={{ color: 'var(--zn-primary)' }}>{t.disclaimer.earlyBird}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* COUNTDOWN TIMER */}
            <div className="zn-countdown-section" data-testid="countdown-section">
                <div className="zn-container">
                    <h3 className="zn-countdown-label">{t.countdown.label}</h3>
                    <div className="zn-countdown-timer">
                        <div className="zn-countdown-item">
                            <span className="zn-countdown-value">{countdown.days}</span>
                            <span className="zn-countdown-unit">{t.countdown.days}</span>
                        </div>
                        <div className="zn-countdown-separator">:</div>
                        <div className="zn-countdown-item">
                            <span className="zn-countdown-value">{countdown.hours.toString().padStart(2, '0')}</span>
                            <span className="zn-countdown-unit">{t.countdown.hours}</span>
                        </div>
                        <div className="zn-countdown-separator">:</div>
                        <div className="zn-countdown-item">
                            <span className="zn-countdown-value">{countdown.minutes.toString().padStart(2, '0')}</span>
                            <span className="zn-countdown-unit">{t.countdown.minutes}</span>
                        </div>
                        <div className="zn-countdown-separator">:</div>
                        <div className="zn-countdown-item">
                            <span className="zn-countdown-value">{countdown.seconds.toString().padStart(2, '0')}</span>
                            <span className="zn-countdown-unit">{t.countdown.seconds}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 1: HERO */}
            <section 
                className="zn-hero" 
                id="hero" 
                data-testid="section-hero"
                style={{
                    height: '70vh',
                    maxHeight: '70vh',
                    minHeight: '500px',
                    flexGrow: 0,
                    flexShrink: 0
                }}
            >
                <div className="zn-hero-content">
                    <div className="zn-hero-badge" data-testid="hero-badge">
                        <span className="zn-pulse"></span>
                        {t.hero.badge}
                    </div>
                    <h1 className="zn-hero-title" data-testid="hero-title">
                        {t.hero.title1}<br />
                        <span className="zn-gradient-text">{t.hero.title2}</span><br />
                        {t.hero.title3}
                    </h1>
                    <p className="zn-hero-meta" data-testid="hero-meta">
                        {t.hero.metaExplainer}
                    </p>
                    <p className="zn-hero-subtitle" data-testid="hero-subtitle">
                        {t.hero.subtitle}
                    </p>
                    <div className="zn-hero-ctas">
                        <button className="zn-btn-secondary" onClick={() => setShowDemo(true)} data-testid="button-hero-demo">
                            {t.hero.demo}
                        </button>
                        <button className="zn-btn-primary" onClick={() => scrollToSection('pricing')} data-testid="button-hero-cta">
                            {t.hero.cta}
                        </button>
                    </div>
                    <div className="zn-trust-bar" data-testid="trust-bar">
                        <div className="zn-trust-item">
                            <span className="zn-trust-icon">🌍</span>
                            <span>{t.hero.countries}</span>
                        </div>
                        <div className="zn-trust-item">
                            <span className="zn-trust-icon">✨</span>
                            <span>{waitlistCount.toLocaleString()} {t.hero.earlyAdopters}</span>
                        </div>
                        <div className="zn-trust-item">
                            <span className="zn-trust-icon">🔒</span>
                            <span>{t.hero.privacy}</span>
                        </div>
                    </div>
                </div>
                <div className="zn-hero-visual">
                    <div className="zn-phone-mockup zn-phone-interactive" onClick={() => setShowDemo(true)} data-testid="phone-mockup">
                        <div className="zn-phone-screen">
                            <div className="zn-demo-preview">
                                <div className="zn-demo-preview-icon">📱</div>
                                <div className="zn-demo-preview-title">{t.demo.tryDemo}</div>
                                <div className="zn-demo-preview-subtitle">{t.demo.tapToStart}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="zn-scroll-indicator" onClick={() => scrollToSection('problem')} data-testid="scroll-indicator">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M19 12l-7 7-7-7" />
                    </svg>
                </div>
            </section>

            {/* SECTION 2: THE PROBLEM */}
            <AnimatedSection className="zn-section zn-problem" id="problem" data-testid="section-problem">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.problem.label}</span>
                        <h2 className="zn-section-title">{t.problem.title}</h2>
                        <p className="zn-section-subtitle">{t.problem.subtitle}</p>
                    </div>
                    <div className="zn-problem-grid">
                        {t.problem.cards.map((card, i) => (
                            <div className="zn-problem-card" key={i}>
                                <div className="zn-problem-icon">{card.icon}</div>
                                <h3>{card.title}</h3>
                                <p>{card.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION 3: THE SOLUTION (AI) */}
            <AnimatedSection className="zn-section zn-solution" id="how-it-works" data-testid="section-solution">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.solution.label}</span>
                        <h2 className="zn-section-title">{t.solution.title}</h2>
                        <p className="zn-section-subtitle">{t.solution.subtitle}</p>
                    </div>
                    <div className="zn-steps-timeline">
                        {t.solution.steps.map((step, i) => (
                            <div className="zn-step" key={i} data-testid={`step-${i + 1}`}>
                                <div className="zn-step-number">{i + 1}</div>
                                <div className="zn-step-content">
                                    <h3>{step.title}</h3>
                                    <p>{step.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION 4: CUSTOMER JOURNEY STORY */}
            <AnimatedSection className="zn-section zn-story" id="story" data-testid="section-story">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.story.label}</span>
                        <h2 className="zn-section-title">{t.story.title}</h2>
                        <p className="zn-section-subtitle">{t.story.subtitle}</p>
                    </div>
                    <div className="zn-story-card">
                        <div className="zn-story-avatar">
                            <span>M</span>
                        </div>
                        <div className="zn-story-content">
                            <div className="zn-story-header">
                                <h3>{t.story.name}</h3>
                                <span className="zn-story-tag">{t.story.tag}</span>
                            </div>
                            <div className="zn-story-quote">
                                "{t.story.quote}"
                            </div>
                            <div className="zn-story-divider">
                                <span>{t.story.after}</span>
                            </div>
                            <div className="zn-story-result">
                                <p>"{t.story.result}"</p>
                                <div className="zn-story-stats">
                                    {t.story.stats.map((stat, i) => (
                                        <div className="zn-story-stat" key={i}>
                                            <span className="zn-stat-number">{stat.number}</span>
                                            <span className="zn-stat-label">{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION 5: KEY FEATURES */}
            <AnimatedSection className="zn-section zn-features" id="features" data-testid="section-features">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.features.label}</span>
                        <h2 className="zn-section-title">{t.features.title}</h2>
                        <p className="zn-section-subtitle">{t.features.subtitle}</p>
                    </div>
                    <div className="zn-features-grid">
                        {t.features.cards.map((card, i) => (
                            <div className={`zn-feature-card ${i === 0 ? 'zn-feature-main' : ''}`} key={i} data-testid={`feature-${i + 1}`}>
                                <div className="zn-feature-icon">{card.icon}</div>
                                <h3>{card.title}</h3>
                                <p>{card.text}</p>
                                <ul className="zn-feature-list">
                                    {card.list.map((item, j) => <li key={j}>{item}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION 6: SOCIAL PROOF & TRUST */}
            <AnimatedSection className="zn-section zn-trust" id="trust" data-testid="section-trust">
                <div className="zn-container">
                    <div className="zn-stats-grid">
                        <div className="zn-stat-card" data-testid="stat-1">
                            <div className="zn-stat-value">{waitlistCount.toLocaleString()}+</div>
                            <div className="zn-stat-desc">{t.trust.earlyAdopters}</div>
                        </div>
                        <div className="zn-stat-card" data-testid="stat-2">
                            <div className="zn-stat-value">47</div>
                            <div className="zn-stat-desc">{t.trust.countries}</div>
                        </div>
                        <div className="zn-stat-card" data-testid="stat-3">
                            <div className="zn-stat-value">50+</div>
                            <div className="zn-stat-desc">{t.trust.integrations}</div>
                        </div>
                        <div className="zn-stat-card" data-testid="stat-4">
                            <div className="zn-stat-value">100%</div>
                            <div className="zn-stat-desc">{t.trust.privacyFocused}</div>
                        </div>
                    </div>
                    <div className="zn-integrations">
                        <p className="zn-integrations-title">{t.trust.connectsWith}</p>
                        <div className="zn-integrations-grid">
                            <div className="zn-integration-badge">Apple Health</div>
                            <div className="zn-integration-badge">Garmin</div>
                            <div className="zn-integration-badge">Fitbit</div>
                            <div className="zn-integration-badge">Whoop</div>
                            <div className="zn-integration-badge">Oura</div>
                            <div className="zn-integration-badge">Google Fit</div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION: PRIVACY & SECURITY */}
            <AnimatedSection className="zn-section zn-privacy-section" id="privacy" data-testid="section-privacy">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.privacy.label}</span>
                        <h2 className="zn-section-title">{t.privacy.title}</h2>
                        <p className="zn-section-subtitle">{t.privacy.subtitle}</p>
                    </div>
                    <div className="zn-privacy-grid">
                        {t.privacy.items.map((item, i) => (
                            <div 
                                className={`zn-privacy-item ${expandedPrivacy === i ? 'zn-privacy-expanded' : ''}`} 
                                key={i} 
                                data-testid={`privacy-item-${i}`}
                                onClick={() => setExpandedPrivacy(expandedPrivacy === i ? null : i)}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="zn-privacy-icon">{item.icon}</div>
                                <div>
                                    <h4 style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        {item.title}
                                        <span style={{ marginLeft: '8px', fontSize: '0.9rem', color: 'var(--zn-primary)' }}>
                                            {expandedPrivacy === i ? '−' : '+'}
                                        </span>
                                    </h4>
                                    <p>{item.text}</p>
                                    {expandedPrivacy === i && (
                                        <p style={{ marginTop: '12px', fontSize: '0.9rem', color: 'var(--zn-text-gray)', lineHeight: '1.6', borderTop: '1px solid var(--zn-border)', paddingTop: '12px' }}>
                                            {item.detail}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    <a href="/privacy" className="zn-privacy-link" data-testid="privacy-policy-link">
                        {t.privacy.policyLink} →
                    </a>
                </div>
            </AnimatedSection>

            {/* SECTION: TESTIMONIALS */}
            <AnimatedSection className="zn-section zn-testimonials" id="testimonials" data-testid="section-testimonials">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.testimonials.label}</span>
                        <h2 className="zn-section-title">{t.testimonials.title}</h2>
                    </div>
                    <div className="zn-testimonials-grid">
                        {t.testimonials.items.map((item, i) => (
                            <div className="zn-testimonial-card" key={i} data-testid={`testimonial-${i}`}>
                                <div className="zn-testimonial-quote">"{item.quote}"</div>
                                <div className="zn-testimonial-author">
                                    <div className="zn-testimonial-avatar">{item.name.charAt(0)}</div>
                                    <div>
                                        <div className="zn-testimonial-name">{item.name}</div>
                                        <div className="zn-testimonial-role">{item.role}</div>
                                    </div>
                                </div>
                                <div className="zn-testimonial-result">
                                    📊 {item.result}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION: AMBASSADOR PROGRAM */}
            <AnimatedSection className="zn-section zn-ambassador" id="ambassador" data-testid="section-ambassador">
                <div className="zn-container">
                    <div className="zn-ambassador-content">
                        <h2>{t.ambassador.title}</h2>
                        <p className="zn-ambassador-subtitle">{t.ambassador.subtitle}</p>
                        <ul className="zn-ambassador-benefits">
                            {t.ambassador.benefits.map((benefit, i) => (
                                <li key={i}>✓ {benefit}</li>
                            ))}
                        </ul>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            <button className="zn-btn-primary" onClick={() => openSignup('premium')} data-testid="button-ambassador-cta">
                                {lang === 'en' ? 'Apply with Premium (50% off)' : 'Подать заявку с Premium (скидка 50%)'}
                            </button>
                            <button className="zn-btn-secondary" onClick={() => openSignup('none')} data-testid="button-ambassador-free">
                                {lang === 'en' ? 'Apply for Free' : 'Подать бесплатную заявку'}
                            </button>
                        </div>
                        <p className="zn-ambassador-note">{t.ambassador.note}</p>
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION 6.5: COMMUNITY */}
            <AnimatedSection className="zn-section zn-community" id="community" data-testid="section-community">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.community.label}</span>
                        <h2 className="zn-section-title">{t.community.title}</h2>
                        <p className="zn-section-subtitle">{t.community.subtitle}</p>
                    </div>
                    <div className="zn-community-stats">
                        {t.community.stats.map((stat, i) => (
                            <div className="zn-community-stat" key={i}>
                                <span className="zn-community-stat-icon">{stat.icon}</span>
                                <span className="zn-community-stat-value">{stat.value}</span>
                                <span className="zn-community-stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                    <div className="zn-community-features">
                        {t.community.features.map((feature, i) => (
                            <div className="zn-community-feature" key={i}>
                                <div className="zn-community-feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.text}</p>
                            </div>
                        ))}
                    </div>
                    <button className="zn-btn-primary" onClick={() => openSignup('none')} data-testid="button-community-cta">
                        {t.community.cta}
                    </button>
                </div>
            </AnimatedSection>

            {/* SECTION 6.6: FEED */}
            <AnimatedSection className="zn-section zn-feed" id="feed" data-testid="section-feed">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.feed.label}</span>
                        <h2 className="zn-section-title">{t.feed.title}</h2>
                        <p className="zn-section-subtitle">{t.feed.subtitle}</p>
                    </div>
                    <div className="zn-feed-grid">
                        {t.feed.posts.map((post, i) => (
                            <div className="zn-feed-post" key={i} data-testid={`feed-post-${i}`}>
                                <div className="zn-feed-post-header">
                                    <div className="zn-feed-avatar">{post.name.charAt(0)}</div>
                                    <div className="zn-feed-user-info">
                                        <div className="zn-feed-user-name">{post.name}</div>
                                        <div className="zn-feed-user-location">📍 {post.location} • {post.time}</div>
                                    </div>
                                </div>
                                <div className="zn-feed-post-content">{post.text}</div>
                                <div className="zn-feed-post-actions">
                                    <span>❤️ {post.likes}</span>
                                    <span>💬 {post.comments}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button 
                        className="zn-btn-secondary" 
                        data-testid="button-feed-more"
                        onClick={() => setShowStoryModal(true)}
                    >
                        {t.feed.viewMore}
                    </button>
                </div>
            </AnimatedSection>

            {/* SECTION 7: PRICING */}
            <AnimatedSection className="zn-section zn-pricing" id="pricing" data-testid="section-pricing">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.pricing.label}</span>
                        <h2 className="zn-section-title">{t.pricing.title}</h2>
                        <p className="zn-section-subtitle">{t.pricing.subtitle}</p>
                    </div>
                    <div className="zn-pricing-grid">
                        <div className="zn-pricing-card" data-testid="pricing-basic">
                            <h3 className="zn-pricing-name">{t.pricing.basic.name}</h3>
                            <p className="zn-pricing-desc">{t.pricing.basic.desc}</p>
                            <div className="zn-pricing-amount">
                                <span className="zn-price">{t.pricing.basic.price}</span>
                                <span className="zn-price-period">{t.pricing.basic.period}</span>
                            </div>
                            <ul className="zn-pricing-features">
                                {t.pricing.basic.features.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                            <button className="zn-pricing-btn" onClick={() => openSignup('basic')} data-testid="button-basic">
                                {t.pricing.basic.cta}
                            </button>
                        </div>

                        <div className="zn-pricing-card zn-pricing-featured" data-testid="pricing-standard">
                            <div className="zn-pricing-badge">{t.pricing.standard.badge}</div>
                            <h3 className="zn-pricing-name">{t.pricing.standard.name}</h3>
                            <p className="zn-pricing-desc">{t.pricing.standard.desc}</p>
                            <div className="zn-pricing-amount">
                                <span className="zn-price zn-price-green">{t.pricing.standard.price}</span>
                                <span className="zn-price-period">{t.pricing.standard.period}</span>
                            </div>
                            <div className="zn-early-bird">{t.pricing.standard.earlyBird}</div>
                            <ul className="zn-pricing-features">
                                {t.pricing.standard.features.map((f, i) => <li key={i}>{i === 0 ? <strong>{f}</strong> : f}</li>)}
                            </ul>
                            <button className="zn-pricing-btn zn-pricing-btn-primary" onClick={() => openSignup('standard')} data-testid="button-standard">
                                {t.pricing.standard.cta}
                            </button>
                            <p className="zn-pricing-note">{t.pricing.standard.note}</p>
                        </div>

                        <div className="zn-pricing-card" data-testid="pricing-premium">
                            <h3 className="zn-pricing-name">{t.pricing.premium.name}</h3>
                            <p className="zn-pricing-desc">{t.pricing.premium.desc}</p>
                            <div className="zn-pricing-amount">
                                <span className="zn-price">{t.pricing.premium.price}</span>
                                <span className="zn-price-period">{t.pricing.premium.period}</span>
                            </div>
                            <div className="zn-early-bird">{t.pricing.premium.earlyBird}</div>
                            <ul className="zn-pricing-features">
                                {t.pricing.premium.features.map((f, i) => <li key={i}>{i === 0 ? <strong>{f}</strong> : f}</li>)}
                            </ul>
                            <button className="zn-pricing-btn" onClick={() => openSignup('premium')} data-testid="button-premium">
                                {t.pricing.premium.cta}
                            </button>
                            <p className="zn-pricing-note">{t.pricing.premium.note}</p>
                        </div>
                    </div>
                    <p className="zn-launch-info">{t.pricing.launch}</p>
                </div>
            </AnimatedSection>

            {/* SECTION 8: FAQ */}
            <AnimatedSection className="zn-section zn-faq" id="faq" data-testid="section-faq">
                <div className="zn-container">
                    <div className="zn-section-header">
                        <span className="zn-section-label">{t.faq.label}</span>
                        <h2 className="zn-section-title">{t.faq.title}</h2>
                    </div>
                    <div className="zn-faq-list">
                        {t.faq.items.map((faq, index) => (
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
            </AnimatedSection>

            {/* SECTION 9: FINAL CTA */}
            <AnimatedSection className="zn-section zn-final-cta" id="final-cta" data-testid="section-final-cta">
                <div className="zn-container">
                    <div className="zn-cta-content">
                        <h2>{t.finalCta.title}</h2>
                        <p>{lang === 'en' ? 'Join' : 'Присоединяйтесь к'} {waitlistCount.toLocaleString()}+ {t.finalCta.subtitle}</p>
                        <button className="zn-cta-button" onClick={() => openSignup('none')} data-testid="button-final-cta">
                            {t.finalCta.cta}
                        </button>
                        <p className="zn-cta-note">
                            {t.finalCta.note1}
                        </p>
                    </div>
                </div>
            </AnimatedSection>

            {/* SECTION 10: FOOTER */}
            <footer className="zn-footer" data-testid="footer">
                <div className="zn-container">
                    <div className="zn-footer-content">
                        <div className="zn-footer-brand">
                            <span className="zn-footer-logo">ZenNova.App</span>
                            <p>{t.footer.tagline}</p>
                            <p style={{ marginTop: '12px', fontSize: '14px' }}>
                                <a href="mailto:hello@zennova.app" style={{ color: 'var(--zn-primary)' }}>hello@zennova.app</a>
                            </p>
                        </div>
                        <div className="zn-footer-links">
                            <div className="zn-footer-col">
                                <h4>{t.footer.product}</h4>
                                <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>{t.nav.features}</a>
                                <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>{t.nav.pricing}</a>
                                <a href="#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a>
                            </div>
                            <div className="zn-footer-col">
                                <h4>{t.footer.company}</h4>
                                <a href="mailto:hello@zennova.app">{t.footer.contact}</a>
                                <a href="/privacy">{t.footer.privacy}</a>
                                <a href="/terms">{t.footer.terms}</a>
                                <a href="/compliance">{t.footer.compliance}</a>
                            </div>
                            <div className="zn-footer-col">
                                <h4>{t.footer.connect}</h4>
                                <a href="#">Instagram</a>
                                <a href="#">Twitter</a>
                                <a href="#">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                    <div className="zn-footer-bottom">
                        <p>{t.footer.madeWith}</p>
                        <p>{t.footer.copyright}</p>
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
                                <h2 className="zn-modal-title">{t.modal.title}</h2>
                                <p className="zn-modal-subtitle">{t.modal.subtitle} • <strong>{waitlistCount.toLocaleString()}</strong> {t.modal.peopleWaiting}</p>
                                
                                <form onSubmit={handleSignup} className="zn-modal-form" data-testid="signup-form">
                                    <div className="zn-form-group">
                                        <label>{t.modal.email}</label>
                                        <input 
                                            type="email" 
                                            name="email" 
                                            required 
                                            placeholder={t.modal.emailPlaceholder}
                                            data-testid="input-email"
                                        />
                                    </div>
                                    <div className="zn-form-group">
                                        <label>{t.modal.name}</label>
                                        <input 
                                            type="text" 
                                            name="name" 
                                            required 
                                            placeholder={t.modal.namePlaceholder}
                                            data-testid="input-name"
                                        />
                                    </div>
                                    
                                    <div className="zn-plan-selector">
                                        <p style={{ fontSize: '14px', color: '#5A6C7D', marginBottom: '12px' }}>
                                            {{ en: 'Optional: Lock in an Early Bird plan', de: 'Optional: Early Bird Plan sichern', fr: 'Optionnel: Réserver un plan Early Bird', ru: 'Опционально: Зафиксировать Early Bird план' }[lang]}
                                        </p>
                                        <div className="zn-plan-options">
                                            <label className={`zn-plan-option ${selectedPlan === 'none' ? 'selected' : ''}`}>
                                                <input type="radio" name="plan" checked={selectedPlan === 'none'} onChange={() => setSelectedPlan('none')} />
                                                <span className="zn-plan-option-name">{planNames.none}</span>
                                                <span className="zn-plan-option-price">{planDetails.none.split(' — ')[0]}</span>
                                            </label>
                                            <label className={`zn-plan-option ${selectedPlan === 'standard' ? 'selected' : ''}`}>
                                                <input type="radio" name="plan" checked={selectedPlan === 'standard'} onChange={() => setSelectedPlan('standard')} />
                                                <span className="zn-plan-option-name">Standard</span>
                                                <span className="zn-plan-option-price">{planDetails.standard}</span>
                                            </label>
                                            <label className={`zn-plan-option ${selectedPlan === 'premium' ? 'selected' : ''}`}>
                                                <input type="radio" name="plan" checked={selectedPlan === 'premium'} onChange={() => setSelectedPlan('premium')} />
                                                <span className="zn-plan-option-name">Premium</span>
                                                <span className="zn-plan-option-price">{planDetails.premium}</span>
                                            </label>
                                        </div>
                                    </div>
                                    
                                    <button 
                                        type="submit" 
                                        className="zn-btn-primary zn-btn-full"
                                        disabled={formState === 'loading'}
                                        data-testid="button-submit"
                                    >
                                        {formState === 'loading' ? t.modal.submitting : t.modal.submit}
                                    </button>
                                    
                                    <p className="zn-modal-note">
                                        {t.modal.noCard}<br />
                                        {t.modal.priceLocked}
                                    </p>
                                </form>
                            </>
                        ) : (
                            <div className="zn-success-message" data-testid="success-message">
                                <div className="zn-success-icon">🎉</div>
                                <h3>{t.modal.successTitle}</h3>
                                <p>{t.modal.successText}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* DEMO MODAL */}
            {showDemo && (
                <div className="zn-demo-overlay" onClick={() => setShowDemo(false)} data-testid="demo-overlay">
                    <div className="zn-demo-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="zn-demo-close" onClick={() => setShowDemo(false)} data-testid="button-close-demo">×</button>
                        <div className="zn-demo-phone">
                            <iframe 
                                src="/demo.html" 
                                className="zn-demo-iframe"
                                title="ZenNova.App Interactive Demo"
                                data-testid="demo-iframe"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* STORY MODAL */}
            {showStoryModal && (
                <div className="zn-modal-overlay" onClick={() => { setShowStoryModal(false); setStoryFormState('idle'); }} data-testid="story-modal-overlay">
                    <div className="zn-modal zn-story-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="zn-modal-close" onClick={() => { setShowStoryModal(false); setStoryFormState('idle'); }} data-testid="button-close-story">×</button>
                        {storyFormState !== 'success' ? (
                            <div className="zn-story-content">
                                <div className="zn-story-icon">📝</div>
                                <h2>{t.feed.storyModal.title}</h2>
                                <p className="zn-story-subtitle">{t.feed.storyModal.subtitle}</p>
                                <form onSubmit={async (e) => {
                                    e.preventDefault();
                                    setStoryFormState('loading');
                                    const formData = new FormData(e.currentTarget);
                                    try {
                                        const res = await fetch('/api/story', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({
                                                name: formData.get('name'),
                                                email: formData.get('email'),
                                                message: formData.get('message')
                                            })
                                        });
                                        const data = await res.json();
                                        if (res.ok) {
                                            setStoryFormState('success');
                                        } else {
                                            toast({ title: lang === 'en' ? 'Error' : 'Ошибка', description: data.error, variant: 'destructive' });
                                            setStoryFormState('idle');
                                        }
                                    } catch (err) {
                                        toast({ title: lang === 'en' ? 'Error' : 'Ошибка', description: lang === 'en' ? 'Failed to send' : 'Ошибка отправки', variant: 'destructive' });
                                        setStoryFormState('idle');
                                    }
                                }} className="zn-story-form">
                                    <input 
                                        type="text" 
                                        name="name" 
                                        placeholder={t.feed.storyModal.namePlaceholder}
                                        className="zn-input"
                                        required
                                        data-testid="input-story-name"
                                    />
                                    <input 
                                        type="email" 
                                        name="email" 
                                        placeholder={t.feed.storyModal.emailPlaceholder}
                                        className="zn-input"
                                        required
                                        data-testid="input-story-email"
                                    />
                                    <textarea 
                                        name="message" 
                                        placeholder={t.feed.storyModal.messagePlaceholder}
                                        className="zn-textarea"
                                        rows={5}
                                        required
                                        data-testid="input-story-message"
                                    />
                                    <button 
                                        type="submit" 
                                        className="zn-btn-primary zn-story-submit"
                                        disabled={storyFormState === 'loading'}
                                        data-testid="button-story-submit"
                                    >
                                        {storyFormState === 'loading' ? t.feed.storyModal.sending : t.feed.storyModal.cta}
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="zn-story-content zn-story-success">
                                <div className="zn-story-icon">🎉</div>
                                <h2>{t.feed.storyModal.successTitle}</h2>
                                <p>{t.feed.storyModal.successText}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <Toaster />
        </div>
    );
}
