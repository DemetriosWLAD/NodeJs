export type Language = 'en' | 'ru';

export const translations = {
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
            metaExplainer: "Not another tracker. Not another booking site. ZenNova.App is your wellness OS — one platform that reads your body, decides what you need, and books it for you.",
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
            subtitle: "See how ZenNova.App transforms wellness journeys",
            name: "Maria, 34",
            tag: "Wellness Warrior",
            quote: "I was using 8 different apps. Sleep tracker, nutrition app, fitness tracker, meditation timer... Nothing connected. I spent hours researching retreats, reading reviews, comparing prices.",
            after: "After ZenNova.App",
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
                { quote: "I tried 8 wellness apps. ZenNova.App is the first that told me WHAT to do, not just what's wrong.", name: "Marcus T.", role: "Founder @ TechCo", result: "Reduced stress by 40% in 3 weeks" },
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
                price: "€10",
                period: "per month",
                earlyBird: "🎁 €5/month for the first 12 months with Early Bird Plan",
                features: ["All Basic Package features", "Personal route planning", "One-click booking", "Live journey support", "Share stories & photos", "Support 24/7"],
                cta: "Get Early Bird Plan",
                note: "Early Bird Plan available for the first 1,000 users only"
            },
            premium: {
                name: "Premium",
                desc: "For wellness warriors",
                price: "€35",
                period: "per month",
                earlyBird: "🎁 €17.50/month for the first 6 months (50% off)",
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
                { name: "Anna K.", location: "Bali, Indonesia", time: "2h ago", text: "Just finished a 7-day silent retreat. My mind has never been clearer! 🧘‍♀️ ZenNova.App found the perfect place for me.", likes: 234, comments: 45 },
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
                { q: "What makes ZenNova.App different from fitness and wellness apps I already use?", a: "Most fitness and wellness apps collect data or offer content: workouts, meditations, tips, charts. ZenNova.App takes the next step — it turns all of this into a personal action roadmap. Instead of fragmented apps, ZenNova.App unifies data from your trackers, understands your current state and goals, and shows you exactly what to do next. It's not a tracker or content library — it's a navigator that guides you from 'something feels off' to concrete actions." },
                { q: "Do I need to connect wearable devices for ZenNova.App to work?", a: "No. ZenNova.App works even without wearables. Without trackers, it builds routes based on basic info you provide: lifestyle, activity level, goals, and how you feel. This is standard mode — perfect for a gentle start. With wearables connected, you get personalized mode with real-time updates based on sleep, load, recovery, and stress. You choose your level of personalization." },
                { q: "What data does ZenNova.App use and who has access to it?", a: "ZenNova.App only uses data you explicitly allow: profile basics, wearable data (sleep, activity, recovery), and manual inputs (how you feel, preferences). All data is used exclusively for your personal Z-Map™ and recommendations. Only you have access. We never sell, share, or use data for advertising. You can disconnect integrations, change personalization level, or delete your data anytime." },
                { q: "Does ZenNova.App give advice or actually help me take action?", a: "ZenNova.App is built not just to give advice, but to help you act. Most wellness apps stop at recommendations. ZenNova.App goes further: it shows the concrete next step, offers ready options, and helps you execute them immediately when needed." },
                { q: "What is Z-Map™ and how does it help in real life?", a: "Z-Map™ is your personal action map that shows exactly what to do next, based on your state, goals, and available time. It collects data from trackers and inputs, turning them into a route: what to do now, how to plan your day or week, when to slow down or recharge. It can suggest a quick 5-10 minute reset or a full retreat with one-click booking." },
                { q: "How does booking retreats, classes, and trips work inside the app?", a: "ZenNova.App is integrated with leading booking platforms, travel systems, and wellness providers. When ZenNova.App recommends a retreat, class, or trip, you see why it's suggested, how it fits your route, and pricing/availability. Then simply select, confirm, and pay — all without switching services." },
                { q: "Is ZenNova.App right for me if I don't have time for long programs?", a: "Yes. ZenNova.App was built for people with limited time. The app adapts to your reality. Have just a few minutes? Get quick actions that actually help: tension release, focus recovery, micro-pause for your nervous system. Have more time? Build a plan for a day, week, or longer — but only when you're ready. ZenNova.App works at your pace." }
            ]
        },
        finalCta: {
            title: "Ready to Navigate Your Wellness?",
            subtitle: "early adopters. Get exclusive beta access and Early Bird pricing.",
            cta: "Start Your Journey",
            note1: "🎁 First 1,000 users: €5/month for the first 12 months (instead of €10)"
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
            successTitle: "Welcome to ZenNova.App!",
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
            metaExplainer: "Не очередной трекер. Не очередной сайт бронирования. ZenNova.App — ваша wellness OS: одна платформа, которая читает тело, решает, что вам нужно, и бронирует за вас.",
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
                text: "Банковский уровень шифрования. Соответствие GDPR. Мы никогда не продаём вашу информацию."
            }
        },
        story: {
            label: "Реальные истории",
            title: "От выгорания к балансу",
            subtitle: "Посмотрите, как ZenNova.App трансформирует wellness-путешествия",
            name: "Мария, 34",
            tag: "Wellness воин",
            quote: "Я использовала 8 разных приложений. Трекер сна, приложение питания, фитнес-трекер, таймер медитации... Ничего не было связано. Я тратила часы на поиск ретритов, чтение отзывов, сравнение цен.",
            after: "После ZenNova.App",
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
                { icon: "🔐", title: "Сквозное шифрование", text: "AES-256 шифрование защищает ваши данные при передаче и хранении", detail: "Все ваши wellness данные зашифрованы с помощью AES-256 — того же стандарта, который используют банки и правительства. Данные шифруются как при передаче (TLS 1.3), так и при хранении на серверах." },
                { icon: "🇪🇺", title: "Соответствие GDPR и CCPA", text: "Полное соответствие европейским и калифорнийским нормам приватности", detail: "Мы соблюдаем самые строгие правила конфиденциальности в мире, включая GDPR (ЕС) и CCPA (Калифорния). У вас есть полные права на доступ, исправление, удаление и экспорт ваших данных." },
                { icon: "🚫", title: "Никогда не продаём", text: "Ваши данные — ваши. Мы никогда не продаём, не делимся и не монетизируем их", detail: "В отличие от многих бесплатных приложений, мы не продаём ваши данные о здоровье рекламодателям или брокерам данных. Ваш wellness путь конфиденциален." },
                { icon: "🗑️", title: "Удаление в любой момент", text: "Удаление всех данных в один клик. Без вопросов", detail: "Запросите полное удаление данных в настройках аккаунта. Мы навсегда удалим все ваши данные в течение 30 дней." },
                { icon: "👁️", title: "Вы контролируете доступ", text: "Выбирайте, какими именно данными делиться с каждым сервисом", detail: "Детальные настройки разрешений позволяют вам решать, какие данные может получить каждый подключённый сервис." },
                { icon: "🏢", title: "Серверы в ЕС", text: "Все данные хранятся на защищённых европейских серверах", detail: "Ваши данные никогда не покидают Европейский Союз. Мы используем сертифицированные по ISO 27001 дата-центры в Австрии и Германии." }
            ],
            policyLink: "Читать Политику конфиденциальности"
        },
        testimonials: {
            label: "Реальные результаты",
            title: "Что говорят пользователи",
            items: [
                { quote: "Я попробовал 8 wellness-приложений. ZenNova.App — первое, которое сказало ЧТО делать, а не просто что не так.", name: "Маркус Т.", role: "Основатель TechCo", result: "Снизил стресс на 40% за 3 недели" },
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
                price: "€10",
                period: "в месяц",
                earlyBird: "🎁 €5 в месяц первые 12 месяцев с Early Bird планом",
                features: ["Все функции Базового", "Персональное планирование", "Бронирование в 1 клик", "Поддержка во время путешествия", "Делитесь историями и фото", "Поддержка 24/7"],
                cta: "Получить Early Bird план",
                note: "Early Bird план доступен только для первых 1 000 пользователей"
            },
            premium: {
                name: "Премиум",
                desc: "Для wellness воинов",
                price: "€35",
                period: "в месяц",
                earlyBird: "🎁 €17,50 в месяц первые 6 месяцев (скидка 50%)",
                features: ["Все функции Стандартного", "AI консьерж 24/7", "VIP доступ к партнерам", "Персональный wellness менеджер", "Эксклюзивные ретриты", "Индивидуальные wellness программы"],
                cta: "Получить Early Bird план",
                note: "Early Bird план доступен только для первых 1 000 пользователей"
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
                { name: "Анна К.", location: "Бали, Индонезия", time: "2ч назад", text: "Только что закончила 7-дневный silent ретрит. Мой ум никогда не был так чист! 🧘‍♀️ ZenNova.App нашла идеальное место для меня.", likes: 234, comments: 45 },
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
                { q: "Чем ZenNova.App отличается от фитнес- и wellness-приложений, которые я уже использую?", a: "Большинство фитнес- и wellness-приложений собирают данные или предлагают контент: тренировки, медитации, советы, графики. ZenNova.App делает следующий шаг — превращает всё это в персональный маршрут действий. Вместо разрозненных приложений ZenNova.App объединяет данные из ваших трекеров, понимает ваше текущее состояние и цели, и показывает что именно делать дальше." },
                { q: "Нужно ли мне подключать носимые устройства, чтобы ZenNova.App работала?", a: "Нет. ZenNova.App работает даже без носимых устройств. Без трекеров она строит маршруты на основе базовой информации: образ жизни, уровень активности, цели и самочувствие. Это стандартный режим. С подключенными устройствами вы получаете персонализированный режим с обновлениями в реальном времени." },
                { q: "Какие данные ZenNova.App использует и кто имеет к ним доступ?", a: "ZenNova.App использует только те данные, которые вы разрешаете: базовая информация профиля, данные с устройств и ручной ввод. Все данные используются исключительно для построения вашей персональной Z-Map™. Доступ к данным есть только у вас. Мы никогда не продаём, не передаём и не используем данные для рекламы." },
                { q: "ZenNova.App даёт советы или реально помогает действовать?", a: "ZenNova.App создана не для того, чтобы просто давать советы. Она помогает реально действовать. Большинство wellness-приложений останавливаются на рекомендациях. ZenNova.App идёт дальше: показывает конкретный следующий шаг, предлагает готовые варианты действий и помогает сразу реализовать их." },
                { q: "Что такое Z-Map™ и как она помогает мне в реальной жизни?", a: "Z-Map™ — это ваша персональная карта действий, которая показывает, что именно делать дальше, исходя из вашего состояния, целей и доступного времени. Она собирает данные и превращает их в маршрут: что сделать сейчас, как выстроить день или неделю, когда стоит отдохнуть." },
                { q: "Как работает бронирование ретритов, классов и путешествий внутри приложения?", a: "ZenNova.App интегрирована с ведущими платформами бронирования, travel-системами и wellness-провайдерами. Когда ZenNova.App рекомендует ретрит, класс или поездку, вы сразу видите зачем это предлагается, как это вписывается в ваш маршрут, стоимость и доступность. Затем просто выберите, подтвердите и оплатите — без переходов между сервисами." },
                { q: "Подходит ли ZenNova.App, если у меня нет времени на долгие программы?", a: "Да. ZenNova.App изначально создавалась для людей, у которых мало времени. Приложение подстраивается под вашу реальность. Есть всего несколько минут? Получите короткие действия, которые помогают. Есть больше времени? Постройте план на день, неделю или дольше. ZenNova.App работает в вашем ритме." }
            ]
        },
        finalCta: {
            title: "Готовы управлять своим здоровьем?",
            subtitle: "ранних пользователей. Получите эксклюзивный бета-доступ и Early Bird цены.",
            cta: "Начать путешествие",
            note1: "🎁 Первые 1 000 пользователей: €5/месяц первые 12 месяцев (вместо €10)"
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
            successTitle: "Добро пожаловать в ZenNova.App!",
            successText: "Проверьте вашу почту — мы отправили приветственное сообщение."
        },
        demo: {
            tryDemo: "Попробуйте интерактивное демо",
            tapToStart: "Нажмите для начала"
        },
        disclaimer: {
            title: "Демо-модель",
            text: "Это демонстрационная модель для показа возможностей будущего приложения и изучения предпочтений пользователей. Никакие реальные данные пользователей не собираются и не передаются.",
            earlyBird: "Подписки Early Bird действительны и будут предоставлены зарегистрированным пользователям, как только приложение будет полностью работоспособно (ожидаемый срок — 1 августа 2026 г.). Мы будем информировать наших подписчиков о ходе проекта."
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
