import { useState, useEffect, useRef } from 'react';
import '@/styles/zennova.css';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { motion, useInView } from 'framer-motion';

type PlanType = 'none' | 'basic' | 'standard' | 'premium';
type Language = 'en' | 'ru';

const translations = {
    en: {
        nav: {
            howItWorks: "How It Works",
            features: "Features",
            pricing: "Pricing",
            community: "Community",
            joinWaitlist: "Join Waitlist"
        },
        hero: {
            badge: "The Operating System for Wellness",
            title1: "From signal to",
            title2: "booking",
            title3: "in one click.",
            metaExplainer: "Not another tracker. Not another booking site. ZenNova is your wellness OS — one platform that reads your body, decides what you need, and books it for you.",
            subtitle: "Body signals → Personal route → Hotel, retreat, flight — booked in 30 seconds. Replace 10+ apps with one intelligent hub.",
            cta: "Start Your Journey",
            demo: "See How It Works",
            countries: "47 countries",
            earlyAdopters: "early adopters",
            privacy: "Privacy-first"
        },
        problem: {
            label: "The Problem",
            title: "Sound Familiar?",
            subtitle: "You're tracking everything. But nothing feels connected.",
            cards: [
                { icon: "📱", title: "App Overload", text: "10+ apps for fitness, sleep, nutrition, meditation... yet nothing talks to each other." },
                { icon: "🔍", title: "Hours of Research", text: "Finding the right retreat, class, or wellness experience takes forever. Too many options, no guidance." },
                { icon: "📊", title: "Data Without Action", text: "You have all the numbers — HRV, steps, calories — but what should you actually DO with them?" },
                { icon: "😤", title: "Scattered Habits", text: "Your wellness routine feels fragmented. Tracking becomes a chore, not a lifestyle." }
            ]
        },
        solution: {
            label: "The Solution",
            title: "One Window for Everything",
            subtitle: "Wellness apps + Social network + Booking platform — all in one place",
            steps: [
                { title: "Connect", text: "Link all your devices and apps. Apple Health, Garmin, Whoop, Oura — unified in one window." },
                { title: "Detect", text: "AI reads your body signals: sleep, HRV, activity, recovery. It understands what you need." },
                { title: "Route", text: "Get optimal recovery routes: spa day today, weekend retreat, or a wellness journey abroad." },
                { title: "Book", text: "Hotel, retreat, program + flights and trains — all booked in one click. No more separate apps." },
                { title: "Share", text: "Connect with the community, share your journey, find like-minded wellness enthusiasts." }
            ],
            privacy: {
                title: "Your data stays yours.",
                text: "Bank-level encryption. GDPR compliant. We never sell your information."
            }
        },
        story: {
            label: "Real Stories",
            title: "From Burnout to Balance",
            subtitle: "See how ZenNova transforms wellness journeys",
            name: "Maria, 34",
            tag: "Wellness Warrior",
            quote: "I was using 8 different apps. Sleep tracker, nutrition app, fitness tracker, meditation timer... Nothing connected. I spent hours researching retreats, reading reviews, comparing prices.",
            after: "After ZenNova",
            result: "One app. One dashboard. AI that actually understands my goals. Last week, it suggested a yoga retreat in Portugal that matched my schedule, budget, AND fitness level. Booked it in 30 seconds.",
            stats: [
                { number: "8→1", label: "Apps replaced" },
                { number: "5h", label: "Saved weekly" },
                { number: "30s", label: "To book retreat" }
            ]
        },
        features: {
            label: "Your Outcomes",
            title: "Finally! A Universal Solution",
            subtitle: "Stop tracking. Start navigating. Here's what you'll achieve:",
            cards: [
                { icon: "🗺️", title: "Know Exactly What You Need", text: "AI analyzes your body signals and tells you what to do — not just what's wrong. Wake up knowing if you need a spa day, a yoga session, or a weekend retreat.", list: ["Reduce stress by 40%", "Sleep 2h+ longer", "No more guessing"] },
                { icon: "⚡", title: "Book Everything in 30 Seconds", text: "See the perfect retreat? One tap and you've booked the room, the flights, and the wellness program. Done in 30 seconds.", list: ["5+ hours saved weekly", "Zero app switching", "Instant confirmation"] },
                { icon: "💚", title: "Replace 8 Apps with 1", text: "Stop juggling wellness trackers, booking sites, and fitness communities. One window does it all. Finally, simplicity.", list: ["8 apps → 1", "€50+/month saved", "All data in one place"] }
            ]
        },
        trust: {
            earlyAdopters: "Early Adopters",
            countries: "Countries",
            integrations: "Device Integrations",
            privacyFocused: "Privacy Focused",
            connectsWith: "Connects with your favorite devices",
            bankLevel: "Bank-Level Encryption",
            gdpr: "GDPR Compliant",
            neverSell: "Never Sell Data"
        },
        privacy: {
            label: "Your Data, Your Control",
            title: "Privacy & Security",
            subtitle: "We take your health data seriously",
            items: [
                { icon: "🔐", title: "End-to-End Encryption", text: "AES-256 encryption protects your data in transit and at rest", detail: "All your wellness data is encrypted using AES-256, the same standard used by banks and governments. Data is encrypted both during transmission (TLS 1.3) and when stored on our servers. Even our own team cannot access your unencrypted data." },
                { icon: "🇪🇺", title: "GDPR & CCPA Compliant", text: "Full compliance with EU and California privacy regulations", detail: "We adhere to the strictest privacy regulations worldwide. This includes the EU General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA). You have full rights to access, correct, delete, and export your data." },
                { icon: "🚫", title: "Never Sold to Third Parties", text: "Your data is yours. We never sell, share, or monetize it", detail: "Unlike many free apps, we don't sell your health data to advertisers, insurance companies, or data brokers. Your wellness journey is private. Our business model is based on subscriptions, not data exploitation." },
                { icon: "🗑️", title: "Delete Anytime", text: "One-click data deletion. No questions asked", detail: "Request complete data deletion from your account settings. We'll permanently erase all your data within 30 days, including backups. No retention, no hidden copies, no questions asked." },
                { icon: "👁️", title: "You Control Access", text: "Choose exactly what data to share with each service", detail: "Granular permission controls let you decide what data each connected service can access. Share your sleep data with one integration but not another. Revoke access anytime with a single tap." },
                { icon: "🏢", title: "EU-Based Servers", text: "All data stored securely in European data centers", detail: "Your data never leaves the European Union. We use ISO 27001 certified data centers in Austria and Germany, ensuring the highest security standards and full GDPR compliance." }
            ],
            policyLink: "Read our Privacy Policy"
        },
        testimonials: {
            label: "Real Results",
            title: "What Early Users Say",
            items: [
                { quote: "I tried 8 wellness apps. ZenNova is the first that told me WHAT to do, not just what's wrong.", name: "Marcus T.", role: "Founder @ TechCo", result: "Reduced stress by 40% in 3 weeks" },
                { quote: "Finally! One app instead of ten. Booked my first retreat in 30 seconds.", name: "Sarah L.", role: "Product Manager", result: "Sleep improved from 5.5h → 7.5h" },
                { quote: "The AI actually understands my schedule and budget. Game changer.", name: "Anna K.", role: "Wellness Enthusiast", result: "Saved 5+ hours weekly on research" }
            ]
        },
        ambassador: {
            title: "Become an Ambassador",
            subtitle: "Share wellness, earn rewards",
            benefits: [
                "Earn 20% commission on referrals",
                "Early access to new features",
                "Exclusive community events",
                "Free Premium membership"
            ],
            cta: "Apply Now",
            note: "Perfect for wellness coaches, fitness influencers, and health enthusiasts"
        },
        pricing: {
            label: "Pricing",
            title: "Choose Your Journey",
            subtitle: "Start free. Upgrade anytime. Cancel anytime.",
            basic: {
                name: "Basic",
                desc: "For curious explorers",
                price: "Free",
                period: "",
                features: ["Connect fitness trackers", "5 AI questions/month", "Basic wellness tips", "Community access"],
                cta: "Start Free"
            },
            standard: {
                name: "Standard",
                badge: "⭐ MOST POPULAR",
                desc: "For serious enthusiasts",
                price: "$10",
                period: "per month",
                earlyBird: "🎁 $5 a month for the first 12 months with Early Bird Plan",
                features: ["All Basic Package features", "Personal route planning", "One-click booking", "Live journey support", "Share stories & photos", "Support 24/7"],
                cta: "Get Early Bird Plan",
                note: "Early Bird Plan available for the first 1,000 users only"
            },
            premium: {
                name: "Premium",
                desc: "For wellness warriors",
                price: "$20",
                period: "per month",
                earlyBird: "🎁 $10 per month with Early Bird Plan",
                features: ["All Standard Package features", "AI concierge 24/7", "VIP partner access", "Personal wellness manager", "Exclusive retreats", "Custom wellness programs"],
                cta: "Get Early Bird Plan",
                note: "Early Bird Plan available for the first 1,000 users only"
            },
            launch: "🚀 Launch: August 1, 2026"
        },
        community: {
            label: "Community",
            title: "Join the ZenNovation",
            subtitle: "Connect with wellness warriors worldwide",
            stats: [
                { icon: "🌍", value: "47+", label: "Countries" },
                { icon: "👥", value: "1.2K+", label: "Members" },
                { icon: "💬", value: "5K+", label: "Posts shared" }
            ],
            features: [
                { icon: "🏆", title: "Challenges", text: "Join monthly wellness challenges and compete with friends" },
                { icon: "📸", title: "Share Journeys", text: "Post your retreat photos, workouts, and wellness wins" },
                { icon: "🤝", title: "Find Partners", text: "Connect with like-minded people for group activities" },
                { icon: "💡", title: "Get Inspired", text: "Discover tips, routines, and recommendations from the community" }
            ],
            cta: "Join Community"
        },
        feed: {
            label: "Feed",
            title: "What's Happening",
            subtitle: "Real stories from our wellness community",
            posts: [
                { name: "Anna K.", location: "Bali, Indonesia", time: "2h ago", text: "Just finished a 7-day silent retreat. My mind has never been clearer! 🧘‍♀️ ZenNova found the perfect place for me.", likes: 234, comments: 45 },
                { name: "Marco D.", location: "Vienna, Austria", time: "5h ago", text: "HRV up 23% after following AI recommendations for 3 weeks. This app actually works! 💪", likes: 189, comments: 32 },
                { name: "Sarah L.", location: "Barcelona, Spain", time: "1d ago", text: "Booked a yoga retreat in 30 seconds. No more endless research. This is the future! 🌟", likes: 312, comments: 67 }
            ],
            viewMore: "Tell Us Your Story",
            storyModal: {
                title: "Share Your Story",
                subtitle: "Share your story and we'll explain how ZenNova.App can help!",
                namePlaceholder: "Your name",
                emailPlaceholder: "your@email.com",
                messagePlaceholder: "Tell us about your wellness journey, challenges, or goals...",
                cta: "Send Story",
                sending: "Sending...",
                successTitle: "Thank you!",
                successText: "We've received your story and will get back to you soon."
            }
        },
        faq: {
            label: "FAQ",
            title: "Questions & Answers",
            items: [
                { q: "When will ZenNova launch?", a: "Beta access starts Winter 2025 for waitlist members. Full launch is planned for Spring 2026. Early adopters get lifetime pricing lock." },
                { q: "Which fitness trackers do you support?", a: "We integrate with Apple Health, Google Fit, Garmin, Fitbit, Whoop, Oura, and 50+ other devices. Your data stays unified in one place." },
                { q: "How does AI personalization work?", a: "Our AI analyzes your health data, goals, and preferences to provide tailored recommendations — from daily routines to retreat bookings. The more you use it, the smarter it gets." },
                { q: "Is my health data secure?", a: "Absolutely. We use bank-level encryption, never sell your data, and are GDPR compliant. Your wellness data is yours alone." },
                { q: "Can I cancel anytime?", a: "Yes! No contracts, no commitments. Cancel with one click whenever you want. Early Bird pricing stays locked even if you pause and return." },
                { q: "What makes ZenNova different from other wellness apps?", a: "We don't just track — we navigate. One unified hub replaces 10+ apps. AI turns your data into actionable steps. One-click booking for retreats, classes, and experiences." }
            ]
        },
        finalCta: {
            title: "Ready to Navigate Your Wellness?",
            subtitle: "early adopters. Get exclusive beta access and Early Bird pricing.",
            cta: "Start Your Journey",
            note1: "🎁 First 1,000 users: $5/month for the first 12 months (instead of $10)"
        },
        footer: {
            tagline: "Don't track life — navigate it.",
            product: "Product",
            company: "Company",
            connect: "Connect",
            contact: "Contact",
            privacy: "Privacy Policy",
            terms: "Terms of Service",
            compliance: "GDPR & EU AI Act",
            madeWith: "Made with 💚 in Vienna",
            copyright: "© 2025 ZenNova.App • All rights reserved"
        },
        modal: {
            title: "Join the Waitlist",
            subtitle: "Get early access",
            peopleWaiting: "people waiting",
            email: "Email *",
            emailPlaceholder: "your@email.com",
            name: "Name *",
            namePlaceholder: "Your name",
            selectedPlan: "Selected Plan:",
            submit: "Join Waitlist",
            submitting: "Joining...",
            noCard: "✓ No credit card required",
            priceLocked: "✓ Early Bird pricing available",
            successTitle: "Welcome to ZenNova!",
            successText: "Check your email — we've sent you a welcome message."
        },
        demo: {
            tryDemo: "Try Interactive Demo",
            tapToStart: "Tap to start"
        },
        disclaimer: {
            title: "Demo Model",
            text: "This is a demonstration model to showcase the future app capabilities and study user preferences. No real user data is collected or transmitted.",
            earlyBird: "Early Bird subscriptions are valid and will be provided to registered users once the app is fully operational (expected: August 1, 2026). We will keep our subscribers informed about project progress."
        },
        countdown: {
            label: "Days Until ZenNovation Launch",
            days: "days",
            hours: "hours",
            minutes: "minutes",
            seconds: "seconds"
        }
    },
    ru: {
        nav: {
            howItWorks: "Как это работает",
            features: "Функции",
            pricing: "Цены",
            community: "Сообщество",
            joinWaitlist: "Присоединиться"
        },
        hero: {
            badge: "Операционная система для Wellness",
            title1: "От сигнала до",
            title2: "бронирования",
            title3: "в один клик.",
            metaExplainer: "Не очередной трекер. Не очередной сайт бронирования. ZenNova — ваша wellness OS: одна платформа, которая читает тело, решает, что вам нужно, и бронирует за вас.",
            subtitle: "Сигналы тела → Персональный маршрут → Отель, ретрит, билеты — за 30 секунд. Замените 10+ приложений одним умным хабом.",
            cta: "Начать путешествие",
            demo: "Посмотреть демо",
            countries: "47 стран",
            earlyAdopters: "ранних пользователей",
            privacy: "Приватность прежде всего"
        },
        problem: {
            label: "Проблема",
            title: "Знакомо?",
            subtitle: "Вы отслеживаете все. Но ничего не связано между собой.",
            cards: [
                { icon: "📱", title: "Перегрузка приложениями", text: "10+ приложений для фитнеса, сна, питания, медитации... но ничего не связано друг с другом." },
                { icon: "🔍", title: "Часы исследований", text: "Поиск подходящего ретрита, класса или wellness-опыта занимает вечность. Слишком много вариантов, никакого руководства." },
                { icon: "📊", title: "Данные без действий", text: "У вас есть все цифры — HRV, шаги, калории — но что с ними ДЕЛАТЬ?" },
                { icon: "😤", title: "Разрозненные привычки", text: "Ваша wellness-рутина фрагментирована. Отслеживание становится рутиной, а не образом жизни." }
            ]
        },
        solution: {
            label: "Решение",
            title: "Одно окно для всего",
            subtitle: "Wellness-приложения + Соцсеть + Платформа бронирования — всё в одном месте",
            steps: [
                { title: "Подключение", text: "Объедините все устройства и приложения. Apple Health, Garmin, Whoop, Oura — всё в одном окне." },
                { title: "Распознавание", text: "AI читает сигналы тела: сон, HRV, активность, восстановление. Он понимает, что вам нужно." },
                { title: "Маршрут", text: "Получите оптимальный маршрут восстановления: спа сегодня, ретрит на выходные или wellness-путешествие." },
                { title: "Бронирование", text: "Отель, ретрит, программа + авиа и ж/д билеты — всё за один клик. Больше никаких отдельных приложений." },
                { title: "Сообщество", text: "Общайтесь с единомышленниками, делитесь путешествиями, находите wellness-партнёров." }
            ],
            privacy: {
                title: "Ваши данные остаются вашими.",
                text: "Банковский уровень шифрования. Соответствие GDPR. Мы никогда не продаем вашу информацию."
            }
        },
        story: {
            label: "Реальные истории",
            title: "От выгорания к балансу",
            subtitle: "Посмотрите, как ZenNova трансформирует wellness-путешествия",
            name: "Мария, 34",
            tag: "Wellness воин",
            quote: "Я использовала 8 разных приложений. Трекер сна, приложение питания, фитнес-трекер, таймер медитации... Ничего не было связано. Я тратила часы на поиск ретритов, чтение отзывов, сравнение цен.",
            after: "После ZenNova",
            result: "Одно приложение. Одна панель. AI, который действительно понимает мои цели. На прошлой неделе он предложил йога-ретрит в Португалии, который соответствовал моему расписанию, бюджету И уровню подготовки. Забронировала за 30 секунд.",
            stats: [
                { number: "8→1", label: "Приложений заменено" },
                { number: "5ч", label: "Экономия в неделю" },
                { number: "30с", label: "На бронь ретрита" }
            ]
        },
        features: {
            label: "Ваши результаты",
            title: "Наконец-то! Универсальное решение",
            subtitle: "Перестаньте отслеживать. Начните действовать. Вот что вы получите:",
            cards: [
                { icon: "🗺️", title: "Знайте, что вам нужно", text: "AI анализирует сигналы вашего тела и говорит, что делать — не просто что не так. Просыпайтесь с пониманием: нужен ли вам спа-день, йога или ретрит на выходные.", list: ["Стресс ↓ на 40%", "Сон +2ч", "Без догадок"] },
                { icon: "⚡", title: "Бронируйте за 30 секунд", text: "Нашли идеальный ретрит? Один тап — и забронированы номер, билеты и wellness-программа. Готово за 30 секунд.", list: ["5+ часов экономии в неделю", "Без переключений между apps", "Мгновенное подтверждение"] },
                { icon: "💚", title: "Замените 8 приложений одним", text: "Перестаньте жонглировать трекерами, сайтами бронирования и фитнес-сообществами. Одно окно делает всё. Наконец-то, простота.", list: ["8 apps → 1", "€50+/мес экономия", "Все данные в одном месте"] }
            ]
        },
        trust: {
            earlyAdopters: "Ранних пользователей",
            countries: "Стран",
            integrations: "Интеграций устройств",
            privacyFocused: "Фокус на приватность",
            connectsWith: "Подключается к вашим любимым устройствам",
            bankLevel: "Банковское шифрование",
            gdpr: "Соответствие GDPR",
            neverSell: "Не продаем данные"
        },
        privacy: {
            label: "Ваши данные под контролем",
            title: "Приватность и безопасность",
            subtitle: "Мы серьезно относимся к вашим данным о здоровье",
            items: [
                { icon: "🔐", title: "Сквозное шифрование", text: "AES-256 шифрование защищает ваши данные при передаче и хранении", detail: "Все ваши wellness данные зашифрованы с помощью AES-256 — того же стандарта, который используют банки и правительства. Данные шифруются как при передаче (TLS 1.3), так и при хранении на серверах. Даже наша команда не может получить доступ к вашим расшифрованным данным." },
                { icon: "🇪🇺", title: "Соответствие GDPR и CCPA", text: "Полное соответствие европейским и калифорнийским нормам приватности", detail: "Мы соблюдаем самые строгие правила конфиденциальности в мире, включая GDPR (ЕС) и CCPA (Калифорния). У вас есть полные права на доступ, исправление, удаление и экспорт ваших данных." },
                { icon: "🚫", title: "Никогда не продаём", text: "Ваши данные — ваши. Мы никогда не продаём, не делимся и не монетизируем их", detail: "В отличие от многих бесплатных приложений, мы не продаём ваши данные о здоровье рекламодателям, страховым компаниям или брокерам данных. Ваш wellness путь конфиденциален. Наша бизнес-модель основана на подписках, а не на эксплуатации данных." },
                { icon: "🗑️", title: "Удаление в любой момент", text: "Удаление всех данных в один клик. Без вопросов", detail: "Запросите полное удаление данных в настройках аккаунта. Мы навсегда удалим все ваши данные в течение 30 дней, включая резервные копии. Никакого хранения, никаких скрытых копий, никаких вопросов." },
                { icon: "👁️", title: "Вы контролируете доступ", text: "Выбирайте, какими именно данными делиться с каждым сервисом", detail: "Детальные настройки разрешений позволяют вам решать, какие данные может получить каждый подключённый сервис. Делитесь данными сна с одной интеграцией, но не с другой. Отзывайте доступ в любой момент одним нажатием." },
                { icon: "🏢", title: "Серверы в ЕС", text: "Все данные хранятся на защищённых европейских серверах", detail: "Ваши данные никогда не покидают Европейский Союз. Мы используем сертифицированные по ISO 27001 дата-центры в Австрии и Германии, обеспечивая высочайшие стандарты безопасности и полное соответствие GDPR." }
            ],
            policyLink: "Читать Политику конфиденциальности"
        },
        testimonials: {
            label: "Реальные результаты",
            title: "Что говорят пользователи",
            items: [
                { quote: "Я попробовал 8 wellness-приложений. ZenNova — первое, которое сказало ЧТО делать, а не просто что не так.", name: "Маркус Т.", role: "Основатель TechCo", result: "Снизил стресс на 40% за 3 недели" },
                { quote: "Наконец-то! Одно приложение вместо десяти. Забронировала первый ретрит за 30 секунд.", name: "Сара Л.", role: "Продакт-менеджер", result: "Сон улучшился с 5.5ч → 7.5ч" },
                { quote: "AI действительно понимает моё расписание и бюджет. Это меняет всё.", name: "Анна К.", role: "Wellness энтузиаст", result: "Экономия 5+ часов в неделю" }
            ]
        },
        ambassador: {
            title: "Станьте амбассадором",
            subtitle: "Делитесь wellness, получайте награды",
            benefits: [
                "20% комиссия за рефералов",
                "Ранний доступ к новым функциям",
                "Эксклюзивные мероприятия сообщества",
                "Бесплатное Premium членство"
            ],
            cta: "Подать заявку",
            note: "Идеально для wellness коучей, фитнес блогеров и энтузиастов здоровья"
        },
        pricing: {
            label: "Цены",
            title: "Выберите свой путь",
            subtitle: "Начните бесплатно. Обновляйтесь когда угодно. Отменяйте когда угодно.",
            basic: {
                name: "Базовый",
                desc: "Для любопытных исследователей",
                price: "Бесплатно",
                period: "",
                features: ["Подключение фитнес-трекеров", "5 AI вопросов/месяц", "Базовые wellness советы", "Доступ к сообществу"],
                cta: "Начать бесплатно"
            },
            standard: {
                name: "Стандартный",
                badge: "⭐ САМЫЙ ПОПУЛЯРНЫЙ",
                desc: "Для серьезных энтузиастов",
                price: "$10",
                period: "в месяц",
                earlyBird: "🎁 $5 в месяц первые 12 месяцев с Early Bird планом",
                features: ["Все функции Базового", "Персональное планирование", "Бронирование в 1 клик", "Поддержка во время путешествия", "Делитесь историями и фото", "Поддержка 24/7"],
                cta: "Получить Early Bird план",
                note: "Early Bird план доступен только для первых 1,000 пользователей"
            },
            premium: {
                name: "Премиум",
                desc: "Для wellness воинов",
                price: "$20",
                period: "в месяц",
                earlyBird: "🎁 $10 в месяц с Early Bird планом",
                features: ["Все функции Стандартного", "AI консьерж 24/7", "VIP доступ к партнерам", "Персональный wellness менеджер", "Эксклюзивные ретриты", "Индивидуальные wellness программы"],
                cta: "Получить Early Bird план",
                note: "Early Bird план доступен только для первых 1,000 пользователей"
            },
            launch: "🚀 Запуск: 1 августа 2026"
        },
        community: {
            label: "Сообщество",
            title: "Присоединяйтесь к ZenNovation",
            subtitle: "Общайтесь с wellness энтузиастами по всему миру",
            stats: [
                { icon: "🌍", value: "47+", label: "Стран" },
                { icon: "👥", value: "1.2K+", label: "Участников" },
                { icon: "💬", value: "5K+", label: "Постов" }
            ],
            features: [
                { icon: "🏆", title: "Челленджи", text: "Участвуйте в ежемесячных wellness челленджах и соревнуйтесь с друзьями" },
                { icon: "📸", title: "Делитесь путешествиями", text: "Публикуйте фото ретритов, тренировок и wellness побед" },
                { icon: "🤝", title: "Находите партнеров", text: "Общайтесь с единомышленниками для групповых активностей" },
                { icon: "💡", title: "Вдохновляйтесь", text: "Открывайте советы, рутины и рекомендации от сообщества" }
            ],
            cta: "Присоединиться к сообществу"
        },
        feed: {
            label: "Лента",
            title: "Что происходит",
            subtitle: "Реальные истории из нашего wellness сообщества",
            posts: [
                { name: "Анна К.", location: "Бали, Индонезия", time: "2ч назад", text: "Только что закончила 7-дневный silent ретрит. Мой ум никогда не был так чист! 🧘‍♀️ ZenNova нашел идеальное место для меня.", likes: 234, comments: 45 },
                { name: "Марко Д.", location: "Вена, Австрия", time: "5ч назад", text: "HRV вырос на 23% после 3 недель следования AI рекомендациям. Это приложение реально работает! 💪", likes: 189, comments: 32 },
                { name: "Сара Л.", location: "Барселона, Испания", time: "1д назад", text: "Забронировала йога ретрит за 30 секунд. Больше никаких бесконечных исследований. Это будущее! 🌟", likes: 312, comments: 67 }
            ],
            viewMore: "Расскажите свою историю",
            storyModal: {
                title: "Поделитесь своей историей",
                subtitle: "Расскажите свою историю и мы объясним, как ZenNova.App может помочь!",
                namePlaceholder: "Ваше имя",
                emailPlaceholder: "ваш@email.com",
                messagePlaceholder: "Расскажите о вашем пути к здоровью, задачах или целях...",
                cta: "Отправить историю",
                sending: "Отправляем...",
                successTitle: "Спасибо!",
                successText: "Мы получили вашу историю и скоро свяжемся с вами."
            }
        },
        faq: {
            label: "Вопросы",
            title: "Вопросы и ответы",
            items: [
                { q: "Когда запустится ZenNova?", a: "Бета-доступ начнется зимой 2025 для участников списка ожидания. Полный запуск запланирован на весну 2026. Ранние пользователи получают пожизненную фиксацию цены." },
                { q: "Какие фитнес-трекеры поддерживаются?", a: "Мы интегрируемся с Apple Health, Google Fit, Garmin, Fitbit, Whoop, Oura и 50+ другими устройствами. Ваши данные объединены в одном месте." },
                { q: "Как работает AI персонализация?", a: "Наш AI анализирует ваши данные о здоровье, цели и предпочтения для предоставления индивидуальных рекомендаций — от ежедневных рутин до бронирования ретритов. Чем больше вы используете, тем умнее он становится." },
                { q: "Мои данные о здоровье в безопасности?", a: "Абсолютно. Мы используем банковский уровень шифрования, никогда не продаем ваши данные и соответствуем GDPR. Ваши wellness данные принадлежат только вам." },
                { q: "Можно отменить в любое время?", a: "Да! Никаких контрактов, никаких обязательств. Отмените одним кликом когда захотите. Early Bird цена остается даже если вы приостановите и вернетесь." },
                { q: "Что отличает ZenNova от других wellness приложений?", a: "Мы не просто отслеживаем — мы навигируем. Один единый хаб заменяет 10+ приложений. AI превращает ваши данные в действия. Бронирование в один клик для ретритов, классов и опытов." }
            ]
        },
        finalCta: {
            title: "Готовы управлять своим здоровьем?",
            subtitle: "ранних пользователей. Получите эксклюзивный бета-доступ и Early Bird цены.",
            cta: "Начать путешествие",
            note1: "🎁 Первые 1,000 пользователей: $5/месяц первые 12 месяцев (вместо $10)"
        },
        footer: {
            tagline: "Не отслеживай жизнь — управляй ей.",
            product: "Продукт",
            company: "Компания",
            connect: "Связаться",
            contact: "Контакты",
            privacy: "Политика конфиденциальности",
            terms: "Условия использования",
            compliance: "GDPR и EU AI Act",
            madeWith: "Сделано с 💚 в Вене",
            copyright: "© 2025 ZenNova.App • Все права защищены"
        },
        modal: {
            title: "Присоединиться к списку ожидания",
            subtitle: "Получите ранний доступ",
            peopleWaiting: "человек ожидают",
            email: "Email *",
            emailPlaceholder: "ваш@email.com",
            name: "Имя *",
            namePlaceholder: "Ваше имя",
            selectedPlan: "Выбранный план:",
            submit: "Присоединиться",
            submitting: "Присоединяемся...",
            noCard: "✓ Карта не требуется",
            priceLocked: "✓ Early Bird цены доступны",
            successTitle: "Добро пожаловать в ZenNova!",
            successText: "Проверьте вашу почту — мы отправили приветственное сообщение."
        },
        demo: {
            tryDemo: "Попробуйте интерактивное демо",
            tapToStart: "Нажмите для начала"
        },
        disclaimer: {
            title: "Демо-модель",
            text: "Это демонстрационная модель для показа возможностей будущего приложения и изучения предпочтений пользователей. Никакие реальные данные пользователей не собираются и никуда не передаются.",
            earlyBird: "Подписки Early Bird действительны и будут предоставлены зарегистрированным пользователям, как только приложение будет введено в полную операционную эксплуатацию (ожидаемый срок — 1 августа 2026 г.). Мы будем информировать наших подписчиков о ходе проекта."
        },
        countdown: {
            label: "До запуска ZenNovation",
            days: "дней",
            hours: "часов",
            minutes: "минут",
            seconds: "секунд"
        }
    }
};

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

    const planNames = {
        'none': lang === 'en' ? 'Waitlist Only' : 'Только лист ожидания',
        'basic': 'Basic',
        'standard': 'Standard',
        'premium': 'Premium'
    };

    const planDetails = {
        'none': lang === 'en' ? 'Free — no commitment' : 'Бесплатно — без обязательств',
        'basic': lang === 'en' ? 'Free' : 'Бесплатно',
        'standard': lang === 'en' ? '€5/month for first year' : '€5/мес первый год',
        'premium': lang === 'en' ? '€17.50/month for first 6 months (50% off)' : '€17.50/мес первые 6 месяцев (скидка 50%)'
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

    return (
        <div className="zn-body">
            {/* HEADER */}
            <header className="zn-header" data-testid="header">
                <nav className="zn-nav">
                    <a href="#" className="zn-logo" data-testid="logo">ZenNova</a>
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
            <section className="zn-hero" id="hero" data-testid="section-hero">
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
                    <div className="zn-privacy-badge" data-testid="privacy-badge">
                        <span className="zn-privacy-icon">🔒</span>
                        <div>
                            <strong>{t.solution.privacy.title}</strong>
                            <p>{t.solution.privacy.text}</p>
                        </div>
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
                    <div className="zn-security-badges">
                        <div className="zn-security-badge">
                            <span>🔐</span>
                            <span>{t.trust.bankLevel}</span>
                        </div>
                        <div className="zn-security-badge">
                            <span>🇪🇺</span>
                            <span>{t.trust.gdpr}</span>
                        </div>
                        <div className="zn-security-badge">
                            <span>🚫</span>
                            <span>{t.trust.neverSell}</span>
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
                            <span className="zn-footer-logo">ZenNova</span>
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
                                            {lang === 'en' ? 'Optional: Lock in an Early Bird plan' : 'Опционально: Зафиксировать Early Bird план'}
                                        </p>
                                        <div className="zn-plan-options">
                                            <label className={`zn-plan-option ${selectedPlan === 'none' ? 'selected' : ''}`}>
                                                <input type="radio" name="plan" checked={selectedPlan === 'none'} onChange={() => setSelectedPlan('none')} />
                                                <span className="zn-plan-option-name">{lang === 'en' ? 'Just Waitlist' : 'Только лист ожидания'}</span>
                                                <span className="zn-plan-option-price">{lang === 'en' ? 'Free' : 'Бесплатно'}</span>
                                            </label>
                                            <label className={`zn-plan-option ${selectedPlan === 'standard' ? 'selected' : ''}`}>
                                                <input type="radio" name="plan" checked={selectedPlan === 'standard'} onChange={() => setSelectedPlan('standard')} />
                                                <span className="zn-plan-option-name">Standard</span>
                                                <span className="zn-plan-option-price">€5/{lang === 'en' ? 'mo' : 'мес'} <span style={{ color: '#00C896' }}>{lang === 'en' ? 'first year' : 'первый год'}</span></span>
                                            </label>
                                            <label className={`zn-plan-option ${selectedPlan === 'premium' ? 'selected' : ''}`}>
                                                <input type="radio" name="plan" checked={selectedPlan === 'premium'} onChange={() => setSelectedPlan('premium')} />
                                                <span className="zn-plan-option-name">Premium</span>
                                                <span className="zn-plan-option-price">€17.50/{lang === 'en' ? 'mo' : 'мес'} <span style={{ color: '#8B5CF6' }}>{lang === 'en' ? '50% off 6 mo' : 'скидка 50% 6 мес'}</span></span>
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
                                title="ZenNova Interactive Demo"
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
