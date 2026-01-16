export const QA_MEMBERS = [
    {
        id: 1,
        name: "Aarav Sharma",
        role: "Senior QA Engineer",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav&backgroundColor=b6e3f4",
        kpis: {
            bugScore: 92,
            bugCount: 145,
            courses: 8,
            activities: [
                { type: "mentor", icon: "fa-solid fa-chalkboard-user", title: "Mentored Junior" },
                { type: "hackathon", icon: "fa-solid fa-code", title: "Hackathon Winner" }
            ],
            history: [88, 89, 90, 91, 93, 92] // Last 6 months scores
        }
    },
    {
        id: 2,
        name: "Priya Patel",
        role: "Automation Lead",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=c0aede",
        kpis: {
            bugScore: 95,
            bugCount: 89,
            courses: 12,
            activities: [
                { type: "speaker", icon: "fa-solid fa-microphone", title: "Tech Talk Speaker" }
            ],
            history: [92, 93, 94, 94, 95, 95]
        }
    },
    {
        id: 3,
        name: "Rohan Gupta",
        role: "QA Analyst",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan&backgroundColor=ffdfbf",
        kpis: {
            bugScore: 85,
            bugCount: 203,
            courses: 5,
            activities: [
                { type: "blog", icon: "fa-solid fa-pen-nib", title: "Blog Contributor" },
                { type: "bugbash", icon: "fa-solid fa-trophy", title: "Bug Bash Champ" }
            ],
            history: [75, 78, 80, 82, 84, 85]
        }
    },
    {
        id: 4,
        name: "Sneha Reddy",
        role: "Test Engineer",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha&backgroundColor=ffd5dc",
        kpis: {
            bugScore: 88,
            bugCount: 112,
            courses: 6,
            activities: [],
            history: [82, 84, 85, 87, 87, 88]
        }
    },
    {
        id: 5,
        name: "Vikram Singh",
        role: "Performance QA",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram&backgroundColor=d1d4f9",
        kpis: {
            bugScore: 78,
            bugCount: 95,
            courses: 9,
            activities: [
                { type: "tool", icon: "fa-solid fa-screwdriver-wrench", title: "Tool Creator" }
            ],
            history: [70, 72, 74, 75, 76, 78]
        }
    },
    {
        id: 6,
        name: "Ananya Iyer",
        role: "Mobile QA",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya&backgroundColor=feebc8",
        kpis: {
            bugScore: 98,
            bugCount: 67,
            courses: 15,
            activities: [
                { type: "certification", icon: "fa-solid fa-certificate", title: "ISTQB Certified" },
                { type: "workshop", icon: "fa-solid fa-people-group", title: "Workshop Host" }
            ],
            history: [95, 96, 96, 97, 98, 98]
        }
    }
];

export const PROJECTS = [
    {
        id: 1,
        name: "MPs Corner",
        status: "Active",
        members: [1, 3, 4], // IDs of members
        description: "Full rewrite of the checkout flow and catalog pages."
    },
    {
        id: 2,
        name: "NaMo AI",
        status: "Testing",
        members: [2, 6],
        description: "Regression testing for the upcoming iOS/Android release."
    },
    {
        id: 3,
        name: "App Revamp",
        status: "Active",
        members: [2, 5],
        description: "Scaling the API test coverage to 90% for core services."
    },
    {
        id: 4,
        name: "NaMo AI",
        status: "Done",
        members: [1, 5],
        description: "Successfully migrated user data to the new schema."
    }
];
