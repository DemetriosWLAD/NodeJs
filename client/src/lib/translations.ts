export type Language = 'en' | 'de' | 'fr' | 'ru';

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
    de: {
        nav: {
            howItWorks: "So funktioniert's",
            features: "Funktionen",
            pricing: "Preise",
            community: "Community",
            joinWaitlist: "Warteliste beitreten"
        },
        hero: {
            badge: "Das Betriebssystem für Wellness",
            title1: "Vom Signal zur",
            title2: "Buchung",
            title3: "mit einem Klick.",
            metaExplainer: "Kein weiterer Tracker. Keine weitere Buchungsseite. ZenNova.App ist Ihr Wellness-OS — eine Plattform, die Ihren Körper liest, entscheidet was Sie brauchen und für Sie bucht.",
            subtitle: "Körpersignale → Persönliche Route → Hotel, Retreat, Flug — in 30 Sekunden gebucht. Ersetzen Sie 10+ Apps durch einen intelligenten Hub.",
            cta: "Ihre Reise starten",
            demo: "Demo ansehen",
            countries: "47 Länder",
            earlyAdopters: "Early Adopters",
            privacy: "Datenschutz zuerst"
        },
        problem: {
            label: "Das Problem",
            title: "Kommt Ihnen das bekannt vor?",
            subtitle: "Sie tracken alles. Aber nichts fühlt sich verbunden an.",
            cards: [
                { icon: "📱", title: "App-Überflutung", text: "10+ Apps für Fitness, Schlaf, Ernährung, Meditation... aber nichts kommuniziert miteinander." },
                { icon: "🔍", title: "Stunden der Recherche", text: "Das richtige Retreat, die richtige Klasse oder Wellness-Erfahrung zu finden dauert ewig. Zu viele Optionen, keine Orientierung." },
                { icon: "📊", title: "Daten ohne Aktion", text: "Sie haben alle Zahlen — HRV, Schritte, Kalorien — aber was sollten Sie tatsächlich TUN?" },
                { icon: "😤", title: "Verstreute Gewohnheiten", text: "Ihre Wellness-Routine fühlt sich fragmentiert an. Tracking wird zur Last, nicht zum Lebensstil." }
            ]
        },
        solution: {
            label: "Die Lösung",
            title: "Ein Fenster für alles",
            subtitle: "Wellness-Apps + Soziales Netzwerk + Buchungsplattform — alles an einem Ort",
            steps: [
                { title: "Verbinden", text: "Verknüpfen Sie alle Ihre Geräte und Apps. Apple Health, Garmin, Whoop, Oura — vereint in einem Fenster." },
                { title: "Erkennen", text: "KI liest Ihre Körpersignale: Schlaf, HRV, Aktivität, Erholung. Sie versteht, was Sie brauchen." },
                { title: "Route", text: "Erhalten Sie optimale Erholungsrouten: Spa-Tag heute, Wochenend-Retreat oder eine Wellness-Reise." },
                { title: "Buchen", text: "Hotel, Retreat, Programm + Flüge und Züge — alles mit einem Klick gebucht. Keine separaten Apps mehr." },
                { title: "Teilen", text: "Verbinden Sie sich mit der Community, teilen Sie Ihre Reise, finden Sie Gleichgesinnte." }
            ],
            privacy: {
                title: "Ihre Daten bleiben Ihre.",
                text: "Banklevel-Verschlüsselung. DSGVO-konform. Wir verkaufen Ihre Informationen niemals."
            }
        },
        story: {
            label: "Echte Geschichten",
            title: "Von Burnout zu Balance",
            subtitle: "Sehen Sie, wie ZenNova.App Wellness-Reisen transformiert",
            name: "Maria, 34",
            tag: "Wellness Kriegerin",
            quote: "Ich nutzte 8 verschiedene Apps. Schlaftracker, Ernährungs-App, Fitness-Tracker, Meditations-Timer... Nichts war verbunden. Ich verbrachte Stunden mit Retreat-Recherche.",
            after: "Nach ZenNova.App",
            result: "Eine App. Ein Dashboard. KI, die meine Ziele wirklich versteht. Letzte Woche schlug sie ein Yoga-Retreat in Portugal vor, das zu meinem Zeitplan, Budget UND Fitnesslevel passte. In 30 Sekunden gebucht.",
            stats: [
                { number: "8→1", label: "Apps ersetzt" },
                { number: "5h", label: "Wöchentlich gespart" },
                { number: "30s", label: "Retreat buchen" }
            ]
        },
        features: {
            label: "Ihre Ergebnisse",
            title: "Endlich! Eine universelle Lösung",
            subtitle: "Hören Sie auf zu tracken. Beginnen Sie zu navigieren. Das erreichen Sie:",
            cards: [
                { icon: "🗺️", title: "Wissen Sie genau, was Sie brauchen", text: "KI analysiert Ihre Körpersignale und sagt Ihnen was zu tun ist — nicht nur was falsch ist. Wachen Sie auf und wissen Sie, ob Sie einen Spa-Tag, eine Yoga-Session oder ein Wochenend-Retreat brauchen.", list: ["Stress um 40% reduzieren", "2h+ länger schlafen", "Kein Rätselraten mehr"] },
                { icon: "⚡", title: "Alles in 30 Sekunden buchen", text: "Das perfekte Retreat gefunden? Ein Tipp und Sie haben Zimmer, Flüge und Wellness-Programm gebucht. In 30 Sekunden erledigt.", list: ["5+ Stunden wöchentlich gespart", "Kein App-Wechsel", "Sofortige Bestätigung"] },
                { icon: "💚", title: "8 Apps durch 1 ersetzen", text: "Schluss mit dem Jonglieren von Wellness-Trackern, Buchungsseiten und Fitness-Communities. Ein Fenster macht alles. Endlich Einfachheit.", list: ["8 Apps → 1", "€50+/Monat gespart", "Alle Daten an einem Ort"] }
            ]
        },
        trust: {
            earlyAdopters: "Early Adopters",
            countries: "Länder",
            integrations: "Geräte-Integrationen",
            privacyFocused: "Datenschutz-fokussiert",
            connectsWith: "Verbindet sich mit Ihren Lieblingsgeräten",
            bankLevel: "Banklevel-Verschlüsselung",
            gdpr: "DSGVO-konform",
            neverSell: "Verkaufen niemals Daten"
        },
        privacy: {
            label: "Ihre Daten, Ihre Kontrolle",
            title: "Datenschutz & Sicherheit",
            subtitle: "Wir nehmen Ihre Gesundheitsdaten ernst",
            items: [
                { icon: "🔐", title: "Ende-zu-Ende-Verschlüsselung", text: "AES-256-Verschlüsselung schützt Ihre Daten bei Übertragung und Speicherung", detail: "Alle Ihre Wellness-Daten sind mit AES-256 verschlüsselt — dem gleichen Standard wie bei Banken. Daten sind sowohl bei der Übertragung (TLS 1.3) als auch bei der Speicherung verschlüsselt." },
                { icon: "🇪🇺", title: "DSGVO & CCPA konform", text: "Volle Konformität mit EU- und kalifornischen Datenschutzbestimmungen", detail: "Wir halten uns an die strengsten Datenschutzbestimmungen weltweit, einschließlich DSGVO und CCPA. Sie haben volle Rechte auf Zugang, Korrektur, Löschung und Export Ihrer Daten." },
                { icon: "🚫", title: "Niemals an Dritte verkauft", text: "Ihre Daten gehören Ihnen. Wir verkaufen, teilen oder monetarisieren sie niemals", detail: "Im Gegensatz zu vielen kostenlosen Apps verkaufen wir Ihre Gesundheitsdaten nicht an Werbetreibende oder Datenmakler. Ihr Wellness-Weg ist privat." },
                { icon: "🗑️", title: "Jederzeit löschen", text: "Datenlöschung mit einem Klick. Keine Fragen gestellt", detail: "Fordern Sie die vollständige Datenlöschung in Ihren Kontoeinstellungen an. Wir löschen alle Ihre Daten innerhalb von 30 Tagen dauerhaft." },
                { icon: "👁️", title: "Sie kontrollieren den Zugang", text: "Wählen Sie genau, welche Daten Sie mit jedem Dienst teilen", detail: "Granulare Berechtigungskontrollen lassen Sie entscheiden, auf welche Daten jeder verbundene Dienst zugreifen kann." },
                { icon: "🏢", title: "EU-basierte Server", text: "Alle Daten sicher in europäischen Rechenzentren gespeichert", detail: "Ihre Daten verlassen niemals die Europäische Union. Wir verwenden ISO 27001 zertifizierte Rechenzentren in Österreich und Deutschland." }
            ],
            policyLink: "Datenschutzrichtlinie lesen"
        },
        testimonials: {
            label: "Echte Ergebnisse",
            title: "Was Early User sagen",
            items: [
                { quote: "Ich habe 8 Wellness-Apps ausprobiert. ZenNova.App ist die erste, die mir sagt WAS ich tun soll, nicht nur was falsch ist.", name: "Marcus T.", role: "Gründer @ TechCo", result: "Stress in 3 Wochen um 40% reduziert" },
                { quote: "Endlich! Eine App statt zehn. Mein erstes Retreat in 30 Sekunden gebucht.", name: "Sarah L.", role: "Produktmanagerin", result: "Schlaf verbessert von 5,5h → 7,5h" },
                { quote: "Die KI versteht tatsächlich meinen Zeitplan und mein Budget. Ein Gamechanger.", name: "Anna K.", role: "Wellness-Enthusiastin", result: "5+ Stunden wöchentlich bei Recherche gespart" }
            ]
        },
        ambassador: {
            title: "Werden Sie Botschafter",
            subtitle: "Teilen Sie Wellness, verdienen Sie Belohnungen",
            benefits: [
                "20% Provision für Empfehlungen",
                "Früher Zugang zu neuen Funktionen",
                "Exklusive Community-Events",
                "Kostenlose Premium-Mitgliedschaft"
            ],
            cta: "Jetzt bewerben",
            note: "Perfekt für Wellness-Coaches, Fitness-Influencer und Gesundheits-Enthusiasten"
        },
        pricing: {
            label: "Preise",
            title: "Wählen Sie Ihre Reise",
            subtitle: "Starten Sie kostenlos. Upgraden Sie jederzeit. Kündigen Sie jederzeit.",
            basic: {
                name: "Basic",
                desc: "Für neugierige Entdecker",
                price: "Kostenlos",
                period: "",
                features: ["Fitness-Tracker verbinden", "5 KI-Fragen/Monat", "Basis Wellness-Tipps", "Community-Zugang"],
                cta: "Kostenlos starten"
            },
            standard: {
                name: "Standard",
                badge: "⭐ AM BELIEBTESTEN",
                desc: "Für ernsthafte Enthusiasten",
                price: "€10",
                period: "pro Monat",
                earlyBird: "🎁 €5/Monat für die ersten 12 Monate mit Early Bird Plan",
                features: ["Alle Basic-Funktionen", "Persönliche Routenplanung", "Ein-Klick-Buchung", "Live-Reiseunterstützung", "Geschichten & Fotos teilen", "Support 24/7"],
                cta: "Early Bird Plan holen",
                note: "Early Bird Plan nur für die ersten 1.000 Nutzer verfügbar"
            },
            premium: {
                name: "Premium",
                desc: "Für Wellness-Krieger",
                price: "€35",
                period: "pro Monat",
                earlyBird: "🎁 €17,50/Monat für die ersten 6 Monate (50% Rabatt)",
                features: ["Alle Standard-Funktionen", "KI-Concierge 24/7", "VIP-Partnerzugang", "Persönlicher Wellness-Manager", "Exklusive Retreats", "Individuelle Wellness-Programme"],
                cta: "Early Bird Plan holen",
                note: "Early Bird Plan nur für die ersten 1.000 Nutzer verfügbar"
            },
            launch: "🚀 Launch: 1. August 2026"
        },
        community: {
            label: "Community",
            title: "Treten Sie der ZenNovation bei",
            subtitle: "Verbinden Sie sich mit Wellness-Kriegern weltweit",
            stats: [
                { icon: "🌍", value: "47+", label: "Länder" },
                { icon: "👥", value: "1.2K+", label: "Mitglieder" },
                { icon: "💬", value: "5K+", label: "Geteilte Posts" }
            ],
            features: [
                { icon: "🏆", title: "Challenges", text: "Nehmen Sie an monatlichen Wellness-Challenges teil und treten Sie gegen Freunde an" },
                { icon: "📸", title: "Reisen teilen", text: "Posten Sie Ihre Retreat-Fotos, Workouts und Wellness-Erfolge" },
                { icon: "🤝", title: "Partner finden", text: "Verbinden Sie sich mit Gleichgesinnten für Gruppenaktivitäten" },
                { icon: "💡", title: "Inspiration finden", text: "Entdecken Sie Tipps, Routinen und Empfehlungen aus der Community" }
            ],
            cta: "Community beitreten"
        },
        feed: {
            label: "Feed",
            title: "Was passiert",
            subtitle: "Echte Geschichten aus unserer Wellness-Community",
            posts: [
                { name: "Anna K.", location: "Tirol, Österreich", time: "vor 2h", text: "Gerade ein 7-tägiges Silence-Retreat beendet. Mein Geist war nie klarer! 🧘‍♀️ ZenNova.App hat den perfekten Ort für mich gefunden.", likes: 234, comments: 45 },
                { name: "Marco D.", location: "Wien, Österreich", time: "vor 5h", text: "HRV um 23% gestiegen nach 3 Wochen KI-Empfehlungen. Diese App funktioniert wirklich! 💪", likes: 189, comments: 32 },
                { name: "Sarah L.", location: "München, Deutschland", time: "vor 1T", text: "Yoga-Retreat in 30 Sekunden gebucht. Keine endlose Recherche mehr. Das ist die Zukunft! 🌟", likes: 312, comments: 67 }
            ],
            viewMore: "Erzählen Sie Ihre Geschichte",
            storyModal: {
                title: "Teilen Sie Ihre Geschichte",
                subtitle: "Teilen Sie Ihre Geschichte und wir erklären, wie ZenNova.App helfen kann!",
                namePlaceholder: "Ihr Name",
                emailPlaceholder: "ihre@email.com",
                messagePlaceholder: "Erzählen Sie von Ihrer Wellness-Reise, Herausforderungen oder Zielen...",
                cta: "Geschichte senden",
                sending: "Wird gesendet...",
                successTitle: "Danke!",
                successText: "Wir haben Ihre Geschichte erhalten und melden uns bald."
            }
        },
        faq: {
            label: "FAQ",
            title: "Fragen & Antworten",
            items: [
                { q: "Was unterscheidet ZenNova.App von Fitness- und Wellness-Apps, die ich bereits nutze?", a: "Die meisten Fitness- und Wellness-Apps sammeln Daten oder bieten Inhalte: Workouts, Meditationen, Tipps, Diagramme. ZenNova.App geht den nächsten Schritt — es verwandelt all das in einen persönlichen Aktionsplan. Statt fragmentierter Apps vereint ZenNova.App Daten aus Ihren Trackern, versteht Ihren aktuellen Zustand und Ihre Ziele und zeigt Ihnen genau, was als nächstes zu tun ist." },
                { q: "Muss ich Wearables verbinden, damit ZenNova.App funktioniert?", a: "Nein. ZenNova.App funktioniert auch ohne Wearables. Ohne Tracker erstellt es Routen basierend auf Basisinformationen: Lebensstil, Aktivitätslevel, Ziele und wie Sie sich fühlen. Das ist der Standardmodus. Mit verbundenen Wearables erhalten Sie den personalisierten Modus mit Echtzeit-Updates." },
                { q: "Welche Daten nutzt ZenNova.App und wer hat Zugang?", a: "ZenNova.App nutzt nur Daten, die Sie explizit erlauben: Profil-Basics, Wearable-Daten und manuelle Eingaben. Alle Daten werden ausschließlich für Ihre persönliche Z-Map™ verwendet. Nur Sie haben Zugang. Wir verkaufen, teilen oder nutzen Daten niemals für Werbung." },
                { q: "Gibt ZenNova.App Ratschläge oder hilft es mir wirklich zu handeln?", a: "ZenNova.App wurde entwickelt, um nicht nur Ratschläge zu geben, sondern Ihnen beim Handeln zu helfen. Die meisten Wellness-Apps hören bei Empfehlungen auf. ZenNova.App geht weiter: Es zeigt den konkreten nächsten Schritt, bietet fertige Optionen und hilft bei der sofortigen Umsetzung." },
                { q: "Was ist Z-Map™ und wie hilft es im echten Leben?", a: "Z-Map™ ist Ihre persönliche Aktionskarte, die genau zeigt, was als nächstes zu tun ist, basierend auf Ihrem Zustand, Zielen und verfügbarer Zeit. Sie sammelt Daten und verwandelt sie in eine Route: was jetzt zu tun ist, wie der Tag oder die Woche zu planen ist, wann Sie sich ausruhen sollten." },
                { q: "Wie funktioniert die Buchung von Retreats, Kursen und Reisen in der App?", a: "ZenNova.App ist mit führenden Buchungsplattformen, Reisesystemen und Wellness-Anbietern integriert. Wenn ZenNova.App ein Retreat, einen Kurs oder eine Reise empfiehlt, sehen Sie warum, wie es zu Ihrer Route passt und Preise/Verfügbarkeit. Dann einfach auswählen, bestätigen und bezahlen — alles ohne Dienste zu wechseln." },
                { q: "Ist ZenNova.App das Richtige für mich, wenn ich keine Zeit für lange Programme habe?", a: "Ja. ZenNova.App wurde für Menschen mit wenig Zeit entwickelt. Die App passt sich Ihrer Realität an. Nur wenige Minuten? Erhalten Sie schnelle Aktionen, die wirklich helfen. Mehr Zeit? Erstellen Sie einen Plan für einen Tag, eine Woche oder länger. ZenNova.App arbeitet in Ihrem Tempo." }
            ]
        },
        finalCta: {
            title: "Bereit, Ihr Wellness zu navigieren?",
            subtitle: "Early Adopters. Erhalten Sie exklusiven Beta-Zugang und Early Bird Preise.",
            cta: "Ihre Reise starten",
            note1: "🎁 Erste 1.000 Nutzer: €5/Monat für die ersten 12 Monate (statt €10)"
        },
        footer: {
            tagline: "Leben nicht tracken — navigieren.",
            product: "Produkt",
            company: "Unternehmen",
            connect: "Verbinden",
            contact: "Kontakt",
            privacy: "Datenschutzrichtlinie",
            terms: "Nutzungsbedingungen",
            compliance: "DSGVO & EU KI-Gesetz",
            madeWith: "Gemacht mit 💚 in Wien",
            copyright: "© 2025 ZenNova.App • Alle Rechte vorbehalten"
        },
        modal: {
            title: "Der Warteliste beitreten",
            subtitle: "Frühen Zugang erhalten",
            peopleWaiting: "Personen warten",
            email: "E-Mail *",
            emailPlaceholder: "ihre@email.com",
            name: "Name *",
            namePlaceholder: "Ihr Name",
            selectedPlan: "Ausgewählter Plan:",
            submit: "Beitreten",
            submitting: "Wird beigetreten...",
            noCard: "✓ Keine Kreditkarte erforderlich",
            priceLocked: "✓ Early Bird Preise verfügbar",
            successTitle: "Willkommen bei ZenNova.App!",
            successText: "Prüfen Sie Ihre E-Mail — wir haben Ihnen eine Willkommensnachricht gesendet."
        },
        demo: {
            tryDemo: "Interaktive Demo testen",
            tapToStart: "Zum Starten tippen"
        },
        disclaimer: {
            title: "Demo-Modell",
            text: "Dies ist ein Demonstrationsmodell zur Präsentation der zukünftigen App-Funktionen und zur Untersuchung von Nutzer-Präferenzen. Es werden keine echten Nutzerdaten erhoben oder übertragen.",
            earlyBird: "Early Bird Abonnements sind gültig und werden registrierten Nutzern zur Verfügung gestellt, sobald die App voll funktionsfähig ist (geplant: 1. August 2026). Wir halten unsere Abonnenten über den Projektfortschritt auf dem Laufenden."
        },
        countdown: {
            label: "Tage bis zum ZenNovation-Launch",
            days: "Tage",
            hours: "Stunden",
            minutes: "Minuten",
            seconds: "Sekunden"
        }
    },
    fr: {
        nav: {
            howItWorks: "Comment ça marche",
            features: "Fonctionnalités",
            pricing: "Tarifs",
            community: "Communauté",
            joinWaitlist: "Rejoindre la liste"
        },
        hero: {
            badge: "Le système d'exploitation pour le Wellness",
            title1: "Du signal à la",
            title2: "réservation",
            title3: "en un clic.",
            metaExplainer: "Pas un autre tracker. Pas un autre site de réservation. ZenNova.App est votre OS wellness — une plateforme qui lit votre corps, décide ce dont vous avez besoin et réserve pour vous.",
            subtitle: "Signaux corporels → Route personnelle → Hôtel, retraite, vol — réservé en 30 secondes. Remplacez 10+ apps par un hub intelligent.",
            cta: "Commencer votre voyage",
            demo: "Voir la démo",
            countries: "47 pays",
            earlyAdopters: "early adopters",
            privacy: "Confidentialité d'abord"
        },
        problem: {
            label: "Le Problème",
            title: "Ça vous parle ?",
            subtitle: "Vous suivez tout. Mais rien ne semble connecté.",
            cards: [
                { icon: "📱", title: "Surcharge d'apps", text: "10+ apps pour le fitness, le sommeil, la nutrition, la méditation... mais rien ne communique." },
                { icon: "🔍", title: "Des heures de recherche", text: "Trouver la bonne retraite, le bon cours ou la bonne expérience wellness prend une éternité. Trop d'options, pas de guidance." },
                { icon: "📊", title: "Données sans action", text: "Vous avez tous les chiffres — HRV, pas, calories — mais que devriez-vous FAIRE avec ?" },
                { icon: "😤", title: "Habitudes dispersées", text: "Votre routine wellness semble fragmentée. Le suivi devient une corvée, pas un mode de vie." }
            ]
        },
        solution: {
            label: "La Solution",
            title: "Une fenêtre pour tout",
            subtitle: "Apps wellness + Réseau social + Plateforme de réservation — tout au même endroit",
            steps: [
                { title: "Connecter", text: "Liez tous vos appareils et apps. Apple Health, Garmin, Whoop, Oura — unifiés dans une fenêtre." },
                { title: "Détecter", text: "L'IA lit vos signaux corporels : sommeil, HRV, activité, récupération. Elle comprend ce dont vous avez besoin." },
                { title: "Route", text: "Obtenez des routes de récupération optimales : spa aujourd'hui, retraite weekend ou voyage wellness." },
                { title: "Réserver", text: "Hôtel, retraite, programme + vols et trains — tout réservé en un clic. Plus d'apps séparées." },
                { title: "Partager", text: "Connectez-vous à la communauté, partagez votre voyage, trouvez des personnes partageant les mêmes idées." }
            ],
            privacy: {
                title: "Vos données restent les vôtres.",
                text: "Chiffrement niveau bancaire. Conforme RGPD. Nous ne vendons jamais vos informations."
            }
        },
        story: {
            label: "Histoires réelles",
            title: "Du burnout à l'équilibre",
            subtitle: "Découvrez comment ZenNova.App transforme les voyages wellness",
            name: "Maria, 34 ans",
            tag: "Guerrière Wellness",
            quote: "J'utilisais 8 apps différentes. Tracker de sommeil, app nutrition, tracker fitness, minuteur méditation... Rien n'était connecté. Je passais des heures à rechercher des retraites.",
            after: "Après ZenNova.App",
            result: "Une app. Un tableau de bord. Une IA qui comprend vraiment mes objectifs. La semaine dernière, elle a suggéré une retraite yoga au Portugal qui correspondait à mon emploi du temps, budget ET niveau de forme. Réservé en 30 secondes.",
            stats: [
                { number: "8→1", label: "Apps remplacées" },
                { number: "5h", label: "Économisées par semaine" },
                { number: "30s", label: "Pour réserver" }
            ]
        },
        features: {
            label: "Vos résultats",
            title: "Enfin ! Une solution universelle",
            subtitle: "Arrêtez de tracker. Commencez à naviguer. Voici ce que vous atteindrez :",
            cards: [
                { icon: "🗺️", title: "Sachez exactement ce dont vous avez besoin", text: "L'IA analyse vos signaux corporels et vous dit quoi faire — pas seulement ce qui ne va pas. Réveillez-vous en sachant si vous avez besoin d'un spa, d'une session yoga ou d'une retraite weekend.", list: ["Réduire le stress de 40%", "Dormir 2h+ de plus", "Plus de devinettes"] },
                { icon: "⚡", title: "Tout réserver en 30 secondes", text: "Trouvé la retraite parfaite ? Un tap et vous avez réservé la chambre, les vols et le programme wellness. Fait en 30 secondes.", list: ["5+ heures économisées par semaine", "Zéro changement d'app", "Confirmation instantanée"] },
                { icon: "💚", title: "Remplacer 8 apps par 1", text: "Arrêtez de jongler entre trackers wellness, sites de réservation et communautés fitness. Une fenêtre fait tout. Enfin la simplicité.", list: ["8 apps → 1", "€50+/mois économisés", "Toutes les données au même endroit"] }
            ]
        },
        trust: {
            earlyAdopters: "Early Adopters",
            countries: "Pays",
            integrations: "Intégrations d'appareils",
            privacyFocused: "Axé sur la confidentialité",
            connectsWith: "Se connecte à vos appareils préférés",
            bankLevel: "Chiffrement niveau bancaire",
            gdpr: "Conforme RGPD",
            neverSell: "Ne vendons jamais les données"
        },
        privacy: {
            label: "Vos données, votre contrôle",
            title: "Confidentialité & Sécurité",
            subtitle: "Nous prenons vos données de santé au sérieux",
            items: [
                { icon: "🔐", title: "Chiffrement de bout en bout", text: "Le chiffrement AES-256 protège vos données en transit et au repos", detail: "Toutes vos données wellness sont chiffrées avec AES-256 — le même standard utilisé par les banques. Les données sont chiffrées tant lors de la transmission (TLS 1.3) que lors du stockage." },
                { icon: "🇪🇺", title: "Conforme RGPD & CCPA", text: "Conformité totale avec les réglementations européennes et californiennes", detail: "Nous respectons les réglementations de confidentialité les plus strictes au monde, y compris le RGPD et le CCPA. Vous avez tous les droits d'accès, correction, suppression et export de vos données." },
                { icon: "🚫", title: "Jamais vendu à des tiers", text: "Vos données sont les vôtres. Nous ne les vendons, partageons ou monétisons jamais", detail: "Contrairement à beaucoup d'apps gratuites, nous ne vendons pas vos données de santé aux annonceurs ou aux courtiers de données. Votre parcours wellness est privé." },
                { icon: "🗑️", title: "Supprimer à tout moment", text: "Suppression des données en un clic. Sans questions", detail: "Demandez la suppression complète des données depuis les paramètres de votre compte. Nous supprimerons définitivement toutes vos données sous 30 jours." },
                { icon: "👁️", title: "Vous contrôlez l'accès", text: "Choisissez exactement quelles données partager avec chaque service", detail: "Les contrôles de permissions granulaires vous permettent de décider quelles données chaque service connecté peut accéder." },
                { icon: "🏢", title: "Serveurs basés en UE", text: "Toutes les données stockées en sécurité dans des centres de données européens", detail: "Vos données ne quittent jamais l'Union Européenne. Nous utilisons des centres de données certifiés ISO 27001 en Autriche et en Allemagne." }
            ],
            policyLink: "Lire notre politique de confidentialité"
        },
        testimonials: {
            label: "Résultats réels",
            title: "Ce que disent les early users",
            items: [
                { quote: "J'ai essayé 8 apps wellness. ZenNova.App est la première qui m'a dit QUOI faire, pas juste ce qui ne va pas.", name: "Marcus T.", role: "Fondateur @ TechCo", result: "Stress réduit de 40% en 3 semaines" },
                { quote: "Enfin ! Une app au lieu de dix. Réservé ma première retraite en 30 secondes.", name: "Sarah L.", role: "Chef de produit", result: "Sommeil amélioré de 5,5h → 7,5h" },
                { quote: "L'IA comprend vraiment mon emploi du temps et mon budget. Un game changer.", name: "Anna K.", role: "Enthousiaste wellness", result: "5+ heures économisées par semaine en recherche" }
            ]
        },
        ambassador: {
            title: "Devenez ambassadeur",
            subtitle: "Partagez le wellness, gagnez des récompenses",
            benefits: [
                "20% de commission sur les recommandations",
                "Accès anticipé aux nouvelles fonctionnalités",
                "Événements communautaires exclusifs",
                "Abonnement Premium gratuit"
            ],
            cta: "Postuler maintenant",
            note: "Parfait pour les coachs wellness, influenceurs fitness et enthousiastes de la santé"
        },
        pricing: {
            label: "Tarifs",
            title: "Choisissez votre voyage",
            subtitle: "Commencez gratuitement. Évoluez quand vous voulez. Annulez quand vous voulez.",
            basic: {
                name: "Basic",
                desc: "Pour les explorateurs curieux",
                price: "Gratuit",
                period: "",
                features: ["Connecter trackers fitness", "5 questions IA/mois", "Conseils wellness de base", "Accès communauté"],
                cta: "Commencer gratuit"
            },
            standard: {
                name: "Standard",
                badge: "⭐ LE PLUS POPULAIRE",
                desc: "Pour les enthousiastes sérieux",
                price: "€10",
                period: "par mois",
                earlyBird: "🎁 €5/mois pour les 12 premiers mois avec Early Bird Plan",
                features: ["Toutes les fonctionnalités Basic", "Planification de route personnelle", "Réservation en un clic", "Support voyage en direct", "Partager histoires & photos", "Support 24/7"],
                cta: "Obtenir Early Bird Plan",
                note: "Early Bird Plan disponible uniquement pour les 1 000 premiers utilisateurs"
            },
            premium: {
                name: "Premium",
                desc: "Pour les guerriers wellness",
                price: "€35",
                period: "par mois",
                earlyBird: "🎁 €17,50/mois pour les 6 premiers mois (50% de réduction)",
                features: ["Toutes les fonctionnalités Standard", "Concierge IA 24/7", "Accès partenaires VIP", "Manager wellness personnel", "Retraites exclusives", "Programmes wellness personnalisés"],
                cta: "Obtenir Early Bird Plan",
                note: "Early Bird Plan disponible uniquement pour les 1 000 premiers utilisateurs"
            },
            launch: "🚀 Lancement : 1er août 2026"
        },
        community: {
            label: "Communauté",
            title: "Rejoignez la ZenNovation",
            subtitle: "Connectez-vous avec des guerriers wellness du monde entier",
            stats: [
                { icon: "🌍", value: "47+", label: "Pays" },
                { icon: "👥", value: "1.2K+", label: "Membres" },
                { icon: "💬", value: "5K+", label: "Posts partagés" }
            ],
            features: [
                { icon: "🏆", title: "Défis", text: "Participez aux défis wellness mensuels et affrontez vos amis" },
                { icon: "📸", title: "Partager les voyages", text: "Postez vos photos de retraites, entraînements et victoires wellness" },
                { icon: "🤝", title: "Trouver des partenaires", text: "Connectez-vous avec des personnes partageant les mêmes idées pour des activités de groupe" },
                { icon: "💡", title: "S'inspirer", text: "Découvrez conseils, routines et recommandations de la communauté" }
            ],
            cta: "Rejoindre la communauté"
        },
        feed: {
            label: "Fil d'actualité",
            title: "Ce qui se passe",
            subtitle: "Histoires réelles de notre communauté wellness",
            posts: [
                { name: "Anna K.", location: "Alpes suisses", time: "il y a 2h", text: "Je viens de terminer une retraite silencieuse de 7 jours. Mon esprit n'a jamais été aussi clair ! 🧘‍♀️ ZenNova.App a trouvé l'endroit parfait pour moi.", likes: 234, comments: 45 },
                { name: "Marco D.", location: "Vienne, Autriche", time: "il y a 5h", text: "HRV augmenté de 23% après 3 semaines de recommandations IA. Cette app fonctionne vraiment ! 💪", likes: 189, comments: 32 },
                { name: "Sarah L.", location: "Zurich, Suisse", time: "il y a 1j", text: "Réservé une retraite yoga en 30 secondes. Plus de recherche sans fin. C'est le futur ! 🌟", likes: 312, comments: 67 }
            ],
            viewMore: "Racontez votre histoire",
            storyModal: {
                title: "Partagez votre histoire",
                subtitle: "Partagez votre histoire et nous expliquerons comment ZenNova.App peut vous aider !",
                namePlaceholder: "Votre nom",
                emailPlaceholder: "votre@email.com",
                messagePlaceholder: "Parlez-nous de votre parcours wellness, défis ou objectifs...",
                cta: "Envoyer l'histoire",
                sending: "Envoi en cours...",
                successTitle: "Merci !",
                successText: "Nous avons reçu votre histoire et reviendrons vers vous bientôt."
            }
        },
        faq: {
            label: "FAQ",
            title: "Questions & Réponses",
            items: [
                { q: "Qu'est-ce qui différencie ZenNova.App des apps fitness et wellness que j'utilise déjà ?", a: "La plupart des apps fitness et wellness collectent des données ou offrent du contenu : entraînements, méditations, conseils, graphiques. ZenNova.App va plus loin — elle transforme tout cela en une feuille de route d'actions personnelle. Au lieu d'apps fragmentées, ZenNova.App unifie les données de vos trackers, comprend votre état actuel et vos objectifs, et vous montre exactement quoi faire ensuite." },
                { q: "Dois-je connecter des wearables pour que ZenNova.App fonctionne ?", a: "Non. ZenNova.App fonctionne même sans wearables. Sans trackers, elle crée des routes basées sur les informations de base : style de vie, niveau d'activité, objectifs et comment vous vous sentez. C'est le mode standard. Avec des wearables connectés, vous obtenez le mode personnalisé avec des mises à jour en temps réel." },
                { q: "Quelles données ZenNova.App utilise-t-elle et qui y a accès ?", a: "ZenNova.App n'utilise que les données que vous autorisez explicitement : bases du profil, données wearable et entrées manuelles. Toutes les données sont utilisées exclusivement pour votre Z-Map™ personnelle. Seul vous avez accès. Nous ne vendons, partageons ou utilisons jamais les données pour la publicité." },
                { q: "ZenNova.App donne-t-elle des conseils ou m'aide-t-elle vraiment à agir ?", a: "ZenNova.App a été conçue non seulement pour donner des conseils, mais pour vous aider à agir. La plupart des apps wellness s'arrêtent aux recommandations. ZenNova.App va plus loin : elle montre la prochaine étape concrète, propose des options prêtes et aide à l'exécution immédiate si nécessaire." },
                { q: "Qu'est-ce que Z-Map™ et comment aide-t-elle dans la vraie vie ?", a: "Z-Map™ est votre carte d'actions personnelle qui montre exactement quoi faire ensuite, basée sur votre état, objectifs et temps disponible. Elle collecte les données et les transforme en une route : quoi faire maintenant, comment planifier votre journée ou semaine, quand vous reposer." },
                { q: "Comment fonctionne la réservation de retraites, cours et voyages dans l'app ?", a: "ZenNova.App est intégrée aux principales plateformes de réservation, systèmes de voyage et fournisseurs wellness. Quand ZenNova.App recommande une retraite, un cours ou un voyage, vous voyez pourquoi, comment cela correspond à votre route et les prix/disponibilités. Puis simplement sélectionner, confirmer et payer — le tout sans changer de service." },
                { q: "ZenNova.App me convient-elle si je n'ai pas le temps pour de longs programmes ?", a: "Oui. ZenNova.App a été conçue pour les personnes avec peu de temps. L'app s'adapte à votre réalité. Seulement quelques minutes ? Obtenez des actions rapides qui aident vraiment. Plus de temps ? Créez un plan pour une journée, une semaine ou plus. ZenNova.App travaille à votre rythme." }
            ]
        },
        finalCta: {
            title: "Prêt à naviguer votre wellness ?",
            subtitle: "early adopters. Obtenez un accès bêta exclusif et les tarifs Early Bird.",
            cta: "Commencer votre voyage",
            note1: "🎁 Les 1 000 premiers utilisateurs : €5/mois pour les 12 premiers mois (au lieu de €10)"
        },
        footer: {
            tagline: "Ne trackez pas la vie — naviguez-la.",
            product: "Produit",
            company: "Entreprise",
            connect: "Connecter",
            contact: "Contact",
            privacy: "Politique de confidentialité",
            terms: "Conditions d'utilisation",
            compliance: "RGPD & EU AI Act",
            madeWith: "Fait avec 💚 à Vienne",
            copyright: "© 2025 ZenNova.App • Tous droits réservés"
        },
        modal: {
            title: "Rejoindre la liste d'attente",
            subtitle: "Obtenir un accès anticipé",
            peopleWaiting: "personnes en attente",
            email: "Email *",
            emailPlaceholder: "votre@email.com",
            name: "Nom *",
            namePlaceholder: "Votre nom",
            selectedPlan: "Plan sélectionné :",
            submit: "Rejoindre",
            submitting: "Inscription...",
            noCard: "✓ Pas de carte de crédit requise",
            priceLocked: "✓ Tarifs Early Bird disponibles",
            successTitle: "Bienvenue chez ZenNova.App !",
            successText: "Vérifiez votre email — nous vous avons envoyé un message de bienvenue."
        },
        demo: {
            tryDemo: "Essayer la démo interactive",
            tapToStart: "Tapez pour commencer"
        },
        disclaimer: {
            title: "Modèle de démonstration",
            text: "Ceci est un modèle de démonstration pour présenter les futures capacités de l'app et étudier les préférences des utilisateurs. Aucune donnée utilisateur réelle n'est collectée ou transmise.",
            earlyBird: "Les abonnements Early Bird sont valides et seront fournis aux utilisateurs enregistrés une fois l'app pleinement opérationnelle (prévu : 1er août 2026). Nous tiendrons nos abonnés informés de l'avancement du projet."
        },
        countdown: {
            label: "Jours jusqu'au lancement ZenNovation",
            days: "jours",
            hours: "heures",
            minutes: "minutes",
            seconds: "secondes"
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
