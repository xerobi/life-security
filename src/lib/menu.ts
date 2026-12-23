export type MenuItem = {
    title: string;
    slug: string;
    icon: string;
    description?: string;
    children?: MenuItem[];
};
export const menu: MenuItem[] = [
    {
        title: "Digital",
        slug: "digital",
        icon: "shield-check",
        description: "Digital security, privacy, and technology",
        children: [
            {
                title: "Privacy & Anonymity",
                slug: "privacy-anonymity",
                icon: "eye-off",
                children: [
                    {
                        title: "Browsers & Search Engines",
                        slug: "browsers-search-engines",
                        icon: "search",
                    },
                    {
                        title: "VPNs & Tor",
                        slug: "vpns-tor",
                        icon: "network",
                    },
                    {
                        title: "Trackers & Cookies",
                        slug: "trackers-cookies",
                        icon: "cookie",
                    },
                    {
                        title: "Data Brokers",
                        slug: "data-brokers",
                        icon: "database",
                    },
                ],
            },
            {
                title: "Account Security",
                slug: "account-security",
                icon: "key-round",
                children: [
                    {
                        title: "Password Managers",
                        slug: "password-managers",
                        icon: "key-round",
                    },
                    {
                        title: "Passkeys",
                        slug: "passkeys",
                        icon: "fingerprint",
                    },
                    {
                        title: "Two-Factor Authentication",
                        slug: "two-factor-authentication",
                        icon: "shield-check",
                    },
                ],
            },
            {
                title: "Device Security",
                slug: "device-security",
                icon: "laptop",
                children: [
                    {
                        title: "Android & iOS",
                        slug: "android-ios",
                        icon: "smartphone",
                    },
                    {
                        title: "Windows & macOS",
                        slug: "windows-macos",
                        icon: "monitor",
                    },
                    {
                        title: "Encryption",
                        slug: "encryption",
                        icon: "lock-keyhole",
                    },
                    {
                        title: "Backups",
                        slug: "backups",
                        icon: "hard-drive",
                    },
                ],
            },
        ],
    },
    {
        title: "AI Safety",
        slug: "ai-safety",
        icon: "shield-check",
    },
    {
        title: "Personal Safety",
        slug: "personal-safety",
        icon: "shield",
        children: [
            {
                title: "Home & Property",
                slug: "home-property",
                icon: "house",
                children: [
                    {
                        title: "Locks & Doors",
                        slug: "locks-doors",
                        icon: "key-round",
                    },
                    {
                        title: "Alarms & Cameras",
                        slug: "alarms-cameras",
                        icon: "camera",
                    },
                    {
                        title: "Burglary Prevention",
                        slug: "burglary-prevention",
                        icon: "shield-check",
                    },
                ],
            },
            {
                title: "Travel & Transportation",
                slug: "travel-transportation",
                icon: "car-front",
                children: [
                    {
                        title: "Road Safety",
                        slug: "road-safety",
                        icon: "traffic-cone",
                    },
                    {
                        title: "Public Transport",
                        slug: "public-transport",
                        icon: "bus",
                    },
                    {
                        title: "Travel Scams",
                        slug: "travel-scams",
                        icon: "badge-alert",
                    },
                ],
            },
        ],
    },
    {
        title: "Health & Environment",
        slug: "health-environment",
        icon: "heart-pulse",
        children: [
            {
                title: "Health & First Aid",
                slug: "health-first-aid",
                icon: "heart-pulse",
            },
            {
                title: "Food & Water Safety",
                slug: "food-water-safety",
                icon: "droplets",
            },
            {
                title: "Environmental Safety",
                slug: "environmental-safety",
                icon: "leaf",
            },
            {
                title: "Consumer Product Safety",
                slug: "consumer-product-safety",
                icon: "package-check",
            },
        ],
    },
    {
        title: "Money & Identity",
        slug: "money-identity",
        icon: "wallet",
        children: [
            {
                title: "Banking & Payments",
                slug: "banking-payments",
                icon: "credit-card",
            },
            {
                title: "Fraud & Scams",
                slug: "fraud-scams",
                icon: "badge-alert",
            },
            {
                title: "Identity Protection",
                slug: "identity-protection",
                icon: "fingerprint",
            },
            {
                title: "Fraud Recovery",
                slug: "fraud-recovery",
                icon: "life-buoy",
            },
        ],
    },
    {
        title: "Emergency & Survival",
        slug: "emergency-survival",
        icon: "life-buoy",
        children: [
            {
                title: "Emergency Preparedness",
                slug: "emergency-preparedness",
                icon: "package",
            },
            {
                title: "Disaster Safety",
                slug: "disaster-safety",
                icon: "cloud-lightning",
            },
            {
                title: "Fire & Building Emergencies",
                slug: "fire-building-emergencies",
                icon: "flame",
            },
            {
                title: "Outdoor & Survival Safety",
                slug: "outdoor-survival-safety",
                icon: "compass",
            },
        ],
    },
    {
        title: "Resources",
        slug: "resources",
        icon: "book-open",
        children: [
            {
                title: "Recommendations",
                slug: "recommendations",
                icon: "badge-check",
            },
            {
                title: "Reviews",
                slug: "reviews",
                icon: "star",
            },
            {
                title: "Comparisons",
                slug: "comparisons",
                icon: "scale",
            },
            {
                title: "Guides & Tutorials",
                slug: "guides-tutorials",
                icon: "book-open",
            },
            {
                title: "Checklists & Assessments",
                slug: "checklists-assessments",
                icon: "list-check",
            },
            {
                title: "Research & Fact Checks",
                slug: "research-fact-checks",
                icon: "file-search",
            },
            {
                title: "Tools & Calculators",
                slug: "tools-calculators",
                icon: "calculator",
            },
        ],
    },
];