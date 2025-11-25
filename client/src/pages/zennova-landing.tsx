import { useState } from 'react';
import '@/styles/zennova.css';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

type PlanType = 'basic' | 'standard' | 'premium';

export default function ZennovaLanding() {
    const [lang, setLang] = useState<'en' | 'ru'>('en');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<PlanType>('standard');
    const [waitlistCount, setWaitlistCount] = useState(1247);
    const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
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
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    name,
                    plan: selectedPlan
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setFormState('success');
                setWaitlistCount(prev => prev + 1);
                toast({
                    title: "Welcome aboard! 🎉",
                    description: "Check your email — we've sent you a welcome message.",
                });
            } else {
                throw new Error(data.error || 'Failed to signup');
            }
        } catch (error) {
            console.error(error);
            toast({
                title: "Server Connection Issue",
                description: "We are connecting the backend. Please try again in a moment.",
                variant: "destructive",
            });
            setFormState('idle');
        }
    };

    return (
        <div className="zennova-body min-h-screen">
            <div className="z-container">
                <div className="z-header">
                    <div className="z-logo">Z.App</div>
                    
                    <div className="z-lang-toggle">
                        <button 
                            className={`z-lang-btn ${lang === 'en' ? 'active' : ''}`} 
                            onClick={() => setLang('en')}
                        >
                            English
                        </button>
                        <button 
                            className={`z-lang-btn ${lang === 'ru' ? 'active' : ''}`} 
                            onClick={() => setLang('ru')}
                        >
                            Русский
                        </button>
                    </div>
                </div>

                {/* ENGLISH VERSION */}
                <div className={lang === 'en' ? '' : 'z-hidden'}>
                    <h1 className="z-comic-title">The Real Journey: Nepal Spiritual Trek</h1>
                    <p className="z-comic-subtitle">One goal. Two paths. The difference is Zennova.App</p>

                    <div className="z-hero-scenario">
                        <h2>🏔️ The Dream</h2>
                        <p><strong>Alex, 48,</strong> senior manager, feels burned out. Dreams of a spiritual retreat in Nepal — mountains, monasteries, meditation.</p>
                        <p><strong>The challenge:</strong> Find the right trek (not too hard physically), book monasteries, arrange guides, get permits, prepare properly...</p>
                        <p><strong>Let's see two different paths to this goal:</strong></p>
                    </div>

                    <div className="z-character-card">
                        <div className="z-character-avatar">A</div>
                        <div className="z-character-info">
                            <h3>Alex's Journey</h3>
                            <p>Senior Manager, 48 years old</p>
                            <p><em>"I want Nepal + spirituality + manageable physically"</em></p>
                        </div>
                    </div>

                    <p style={{textAlign: 'center', margin: '64px 0', fontSize: '1.3rem', color: '#1A2332'}}>
                        <strong>Journey story continues...</strong><br/>
                        <span style={{color: '#6B7280', fontSize: '1rem'}}>(Full journey with 5 detailed steps would be here)</span>
                    </p>

                    {/* PRICING SECTION */}
                    <div style={{margin: '80px 0'}}>
                        <h2 style={{textAlign: 'center', marginBottom: '24px', fontSize: '2.5rem', color: '#1A2332'}}>Choose Your Plan</h2>
                        <p style={{textAlign: 'center', color: '#6B7280', fontSize: '1.2rem', marginBottom: '64px'}}>Start free. Upgrade anytime. Cancel anytime.</p>
                        
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', maxWidth: '1200px', margin: '0 auto'}}>
                            {/* FREE PLAN */}
                            <div style={{background: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', border: '2px solid #e5e7eb'}}>
                                <h3 style={{fontSize: '1.8rem', marginBottom: '8px', color: '#1A2332'}}>Basic</h3>
                                <p style={{color: '#6B7280', marginBottom: '24px'}}>For curious explorers</p>
                                
                                <div style={{marginBottom: '32px'}}>
                                    <div style={{fontSize: '3rem', fontWeight: 800, color: '#1A2332'}}>€0</div>
                                    <div style={{color: '#6B7280', fontSize: '1rem'}}>forever free</div>
                                </div>
                                
                                <ul style={{listStyle: 'none', marginBottom: '32px'}}>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Connect fitness trackers
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        5 AI questions/month
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Basic wellness tips
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Community access
                                    </li>
                                </ul>
                                
                                <button onClick={() => openSignup('basic')} style={{width: '100%', padding: '16px', background: 'transparent', border: '2px solid #00C896', color: '#00C896', borderRadius: '50px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.3s'}}>
                                    Start Free
                                </button>
                            </div>
                            
                            {/* STANDARD PLAN */}
                            <div style={{background: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 8px 32px rgba(0, 200, 150, 0.2)', border: '3px solid #00C896', position: 'relative', transform: 'scale(1.05)'}}>
                                <div style={{position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', background: '#00C896', color: 'white', padding: '8px 24px', borderRadius: '50px', fontWeight: 700, fontSize: '0.9rem'}}>
                                    ⭐ MOST POPULAR
                                </div>
                                
                                <h3 style={{fontSize: '1.8rem', marginBottom: '8px', color: '#1A2332', marginTop: '16px'}}>Standard</h3>
                                <p style={{color: '#6B7280', marginBottom: '24px'}}>For serious explorers</p>
                                
                                <div style={{marginBottom: '32px'}}>
                                    <div style={{display: 'flex', alignItems: 'baseline', gap: '12px'}}>
                                        <span style={{fontSize: '2rem', fontWeight: 700, color: '#dc2626', textDecoration: 'line-through'}}>€10</span>
                                        <span style={{fontSize: '3rem', fontWeight: 800, color: '#00C896'}}>€5</span>
                                    </div>
                                    <div style={{color: '#00C896', fontSize: '1rem', fontWeight: 600}}>per month • Early Bird price forever! 🎁</div>
                                    <div style={{color: '#6B7280', fontSize: '0.85rem', marginTop: '4px'}}>First 1,000 users only</div>
                                </div>
                                
                                <ul style={{listStyle: 'none', marginBottom: '32px'}}>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px', fontWeight: 600}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Everything in Basic
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Unlimited AI consultations
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Personal route planning
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        One-click booking
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Live journey support
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Share stories & photos
                                    </li>
                                    <li style={{padding: '12px 0', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Priority support 24/7
                                    </li>
                                </ul>
                                
                                <button onClick={() => openSignup('standard')} style={{width: '100%', padding: '18px', background: '#00C896', border: 'none', color: 'white', borderRadius: '50px', fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(0, 200, 150, 0.3)'}}>
                                    Get 50% OFF Forever
                                </button>
                            </div>
                            
                            {/* PREMIUM PLAN */}
                            <div style={{background: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', border: '2px solid #e5e7eb'}}>
                                <h3 style={{fontSize: '1.8rem', marginBottom: '8px', color: '#1A2332'}}>Premium</h3>
                                <p style={{color: '#6B7280', marginBottom: '24px'}}>For wellness enthusiasts</p>
                                
                                <div style={{marginBottom: '32px'}}>
                                    <div style={{fontSize: '3rem', fontWeight: 800, color: '#1A2332'}}>€35</div>
                                    <div style={{color: '#6B7280', fontSize: '1rem'}}>per month</div>
                                </div>
                                
                                <ul style={{listStyle: 'none', marginBottom: '32px'}}>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px', fontWeight: 600}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Everything in Standard
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        AI concierge 24/7
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        VIP partner access
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Personal wellness manager
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Exclusive retreats
                                    </li>
                                    <li style={{padding: '12px 0', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Custom wellness programs
                                    </li>
                                </ul>
                                
                                <button onClick={() => openSignup('premium')} style={{width: '100%', padding: '16px', background: 'transparent', border: '2px solid #1A2332', color: '#1A2332', borderRadius: '50px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.3s'}}>
                                    Choose Premium
                                </button>
                            </div>
                        </div>
                        
                        <p style={{textAlign: 'center', color: '#6B7280', marginTop: '48px', fontSize: '1rem'}}>
                            🚀 Launch: Spring 2026 • 🎁 Early Access: Winter 2025
                        </p>
                    </div>

                    {/* FINAL CTA */}
                    <div className="z-final-cta">
                        <h2>Your Journey Starts Here</h2>
                        <p>Stop planning. Start experiencing.<br/>Zennova.App handles everything.</p>
                        <button onClick={() => openSignup('standard')} className="z-cta-button">Get Early Access</button>
                        <p style={{marginTop: '32px', fontSize: '1rem', opacity: 0.9}}>
                            🎁 First 1,000 users: Premium at €5/month forever (instead of €10)
                        </p>
                    </div>
                </div>

                {/* RUSSIAN VERSION */}
                <div className={lang === 'ru' ? '' : 'z-hidden'}>
                    <h1 className="z-comic-title">Реальная история: Духовный трек в Непале</h1>
                    <p className="z-comic-subtitle">Одна цель. Два пути. Разница — Zennova.App</p>

                    <div className="z-hero-scenario">
                        <h2>🏔️ Мечта</h2>
                        <p><strong>Алекс, 48 лет,</strong> топ-менеджер, чувствует выгорание. Мечтает о духовном ретрите в Непале — горы, монастыри, медитация.</p>
                        <p><strong>Задача:</strong> Найти правильный трек (не слишком тяжёлый физически), забронировать монастыри, найти гида, получить разрешения, правильно подготовиться...</p>
                        <p><strong>Давайте посмотрим два разных пути к этой цели:</strong></p>
                    </div>

                    <div className="z-character-card">
                        <div className="z-character-avatar">А</div>
                        <div className="z-character-info">
                            <h3>Путь Алекса</h3>
                            <p>Топ-менеджер, 48 лет</p>
                            <p><em>"Хочу Непал + духовность + посильно физически"</em></p>
                        </div>
                    </div>

                    <p style={{textAlign: 'center', margin: '64px 0', fontSize: '1.3rem', color: '#1A2332'}}>
                        <strong>История путешествия продолжается...</strong><br/>
                        <span style={{color: '#6B7280', fontSize: '1rem'}}>(Полная история с 5 детальными этапами будет здесь)</span>
                    </p>

                    {/* ТАРИФНЫЕ ПЛАНЫ */}
                    <div style={{margin: '80px 0'}}>
                        <h2 style={{textAlign: 'center', marginBottom: '24px', fontSize: '2.5rem', color: '#1A2332'}}>Выберите свой план</h2>
                        <p style={{textAlign: 'center', color: '#6B7280', fontSize: '1.2rem', marginBottom: '64px'}}>Начните бесплатно. Обновите в любое время. Отмените в любое время.</p>
                        
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', maxWidth: '1200px', margin: '0 auto'}}>
                            {/* БАЗОВЫЙ ПЛАН */}
                            <div style={{background: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', border: '2px solid #e5e7eb'}}>
                                <h3 style={{fontSize: '1.8rem', marginBottom: '8px', color: '#1A2332'}}>Базовый</h3>
                                <p style={{color: '#6B7280', marginBottom: '24px'}}>Для любознательных</p>
                                
                                <div style={{marginBottom: '32px'}}>
                                    <div style={{fontSize: '3rem', fontWeight: 800, color: '#1A2332'}}>€0</div>
                                    <div style={{color: '#6B7280', fontSize: '1rem'}}>навсегда бесплатно</div>
                                </div>
                                
                                <ul style={{listStyle: 'none', marginBottom: '32px'}}>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Подключение фитнес-трекеров
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        5 вопросов AI/месяц
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Базовые wellness-советы
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Доступ к сообществу
                                    </li>
                                </ul>
                                
                                <button onClick={() => openSignup('basic')} style={{width: '100%', padding: '16px', background: 'transparent', border: '2px solid #00C896', color: '#00C896', borderRadius: '50px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.3s'}}>
                                    Начать бесплатно
                                </button>
                            </div>
                            
                            {/* СТАНДАРТНЫЙ ПЛАН */}
                            <div style={{background: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 8px 32px rgba(0, 200, 150, 0.2)', border: '3px solid #00C896', position: 'relative', transform: 'scale(1.05)'}}>
                                <div style={{position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', background: '#00C896', color: 'white', padding: '8px 24px', borderRadius: '50px', fontWeight: 700, fontSize: '0.9rem'}}>
                                    ⭐ САМЫЙ ПОПУЛЯРНЫЙ
                                </div>
                                
                                <h3 style={{fontSize: '1.8rem', marginBottom: '8px', color: '#1A2332', marginTop: '16px'}}>Стандарт</h3>
                                <p style={{color: '#6B7280', marginBottom: '24px'}}>Для серьёзных искателей</p>
                                
                                <div style={{marginBottom: '32px'}}>
                                    <div style={{display: 'flex', alignItems: 'baseline', gap: '12px'}}>
                                        <span style={{fontSize: '2rem', fontWeight: 700, color: '#dc2626', textDecoration: 'line-through'}}>€10</span>
                                        <span style={{fontSize: '3rem', fontWeight: 800, color: '#00C896'}}>€5</span>
                                    </div>
                                    <div style={{color: '#00C896', fontSize: '1rem', fontWeight: 600}}>в месяц • Цена раннего доступа навсегда! 🎁</div>
                                    <div style={{color: '#6B7280', fontSize: '0.85rem', marginTop: '4px'}}>Только для первых 1,000 пользователей</div>
                                </div>
                                
                                <ul style={{listStyle: 'none', marginBottom: '32px'}}>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px', fontWeight: 600}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Всё из Базового
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Безлимитные консультации AI
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Персональные маршруты
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Бронирование в 1 клик
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Поддержка в путешествии
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Истории и фото в сообществе
                                    </li>
                                    <li style={{padding: '12px 0', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Приоритетная поддержка 24/7
                                    </li>
                                </ul>
                                
                                <button onClick={() => openSignup('standard')} style={{width: '100%', padding: '18px', background: '#00C896', border: 'none', color: 'white', borderRadius: '50px', fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(0, 200, 150, 0.3)'}}>
                                    Получить 50% скидку навсегда
                                </button>
                            </div>
                            
                            {/* ПРЕМИУМ ПЛАН */}
                            <div style={{background: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', border: '2px solid #e5e7eb'}}>
                                <h3 style={{fontSize: '1.8rem', marginBottom: '8px', color: '#1A2332'}}>Премиум</h3>
                                <p style={{color: '#6B7280', marginBottom: '24px'}}>Для wellness-энтузиастов</p>
                                
                                <div style={{marginBottom: '32px'}}>
                                    <div style={{fontSize: '3rem', fontWeight: 800, color: '#1A2332'}}>€35</div>
                                    <div style={{color: '#6B7280', fontSize: '1rem'}}>в месяц</div>
                                </div>
                                
                                <ul style={{listStyle: 'none', marginBottom: '32px'}}>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px', fontWeight: 600}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Всё из Стандарта
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        AI-консьерж 24/7
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Доступ к VIP-партнёрам
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Персональный wellness-менеджер
                                    </li>
                                    <li style={{padding: '12px 0', borderBottom: '1px solid #f3f4f6', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Эксклюзивные ретриты
                                    </li>
                                    <li style={{padding: '12px 0', position: 'relative', paddingLeft: '28px'}}>
                                        <span style={{position: 'absolute', left: 0, color: '#00C896', fontWeight: 700}}>✓</span>
                                        Индивидуальные wellness-программы
                                    </li>
                                </ul>
                                
                                <button onClick={() => openSignup('premium')} style={{width: '100%', padding: '16px', background: 'transparent', border: '2px solid #1A2332', color: '#1A2332', borderRadius: '50px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.3s'}}>
                                    Выбрать Премиум
                                </button>
                            </div>
                        </div>
                        
                        <p style={{textAlign: 'center', color: '#6B7280', marginTop: '48px', fontSize: '1rem'}}>
                            🚀 Запуск: Весна 2026 • 🎁 Ранний доступ: Зима 2025
                        </p>
                    </div>

                    {/* ФИНАЛЬНЫЙ CTA */}
                    <div className="z-final-cta">
                        <h2>Ваше путешествие начинается здесь</h2>
                        <p>Хватит планировать. Начните переживать опыт.<br/>Zennova.App берёт всё на себя.</p>
                        <button onClick={() => openSignup('standard')} className="z-cta-button">Получить ранний доступ</button>
                        <p style={{marginTop: '32px', fontSize: '1rem', opacity: 0.9}}>
                            🎁 Первым 1,000 пользователям: Premium за €5/мес навсегда (вместо €10)
                        </p>
                    </div>
                </div>
            </div>

            {/* SIGNUP MODAL */}
            {isModalOpen && (
                <div style={{display: 'flex', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.7)', zIndex: 9999, alignItems: 'center', justifyContent: 'center'}} onClick={() => setIsModalOpen(false)}>
                    <div style={{background: 'white', borderRadius: '32px', padding: '48px', maxWidth: '500px', width: '90%', position: 'relative'}} onClick={e => e.stopPropagation()}>
                        <button onClick={() => setIsModalOpen(false)} style={{position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', fontSize: '2rem', cursor: 'pointer', color: '#6B7280'}}>×</button>
                        
                        {formState !== 'success' ? (
                            <>
                                <h2 style={{textAlign: 'center', marginBottom: '16px', color: '#1A2332'}}>Get Early Access</h2>
                                <p style={{textAlign: 'center', color: '#6B7280', marginBottom: '32px'}}>Join <strong>{waitlistCount.toLocaleString()}</strong> people already waiting</p>
                                
                                <form onSubmit={handleSignup}>
                                    <div style={{marginBottom: '20px'}}>
                                        <label style={{display: 'block', marginBottom: '8px', fontWeight: 600, color: '#1A2332'}}>Email</label>
                                        <input name="email" type="email" required style={{width: '100%', padding: '16px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '1rem'}} />
                                    </div>
                                    
                                    <div style={{marginBottom: '20px'}}>
                                        <label style={{display: 'block', marginBottom: '8px', fontWeight: 600, color: '#1A2332'}}>Name (optional)</label>
                                        <input name="name" type="text" style={{width: '100%', padding: '16px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '1rem'}} />
                                    </div>
                                    
                                    <div style={{background: '#f0fdf4', border: '2px solid #00C896', borderRadius: '12px', padding: '16px', marginBottom: '24px'}}>
                                        <div style={{fontWeight: 600, color: '#1A2332', marginBottom: '8px'}}>Selected Plan: <span>{planNames[selectedPlan]}</span></div>
                                        <div style={{color: '#6B7280', fontSize: '0.9rem'}}>{planDetails[selectedPlan]}</div>
                                    </div>
                                    
                                    <button 
                                        type="submit" 
                                        disabled={formState === 'loading'}
                                        style={{width: '100%', padding: '18px', background: '#00C896', border: 'none', color: 'white', borderRadius: '50px', fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer', transition: 'all 0.3s', opacity: formState === 'loading' ? 0.7 : 1}}
                                    >
                                        {formState === 'loading' ? 'Sending...' : 'Join Waitlist'}
                                    </button>
                                    
                                    <p style={{textAlign: 'center', color: '#6B7280', fontSize: '0.85rem', marginTop: '16px'}}>
                                        ✓ No credit card required<br/>
                                        ✓ Cancel anytime<br/>
                                        ✓ Early Bird price locked forever
                                    </p>
                                </form>
                            </>
                        ) : (
                            <div style={{textAlign: 'center', padding: '32px'}}>
                                <div style={{fontSize: '4rem', marginBottom: '16px'}}>🎉</div>
                                <h3 style={{color: '#00C896', marginBottom: '16px'}}>Welcome aboard!</h3>
                                <p style={{color: '#6B7280'}}>Check your email — we've sent you a welcome message with next steps.</p>
                                <button 
                                    onClick={() => setIsModalOpen(false)} 
                                    style={{marginTop: '24px', padding: '12px 32px', background: 'transparent', border: '2px solid #00C896', color: '#00C896', borderRadius: '50px', fontWeight: 600, cursor: 'pointer'}}
                                >
                                    Close
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}