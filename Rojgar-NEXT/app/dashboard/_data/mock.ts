// app/dashboard/_data/mock.ts
// Static placeholder data for the dashboard UI screens. Swap these out for
// real API calls once /jobs, /applications, /saved and /profile endpoints
// exist on the backend — the page components already isolate the data
// shape so only this file (or a fetch call replacing it) needs to change.

export type RecommendedJob = {
    id: string;
    title: string;
    company: string;
    location: string;
    pay: string;
    type: string;
    postedAgo: string;
    initials: string;
    accent: string;
};

export const recommendedJobs: RecommendedJob[] = [
    {
        id: "1",
        title: "Senior Product Designer",
        company: "Nexus Systems",
        location: "San Francisco, CA",
        pay: "$140k - $180k",
        type: "Full-time",
        postedAgo: "2 days ago",
        initials: "NX",
        accent: "bg-brand text-white",
    },
    {
        id: "2",
        title: "Lead UX Architect",
        company: "Orbit Digital",
        location: "London, UK",
        pay: "$120k - $160k",
        type: "Remote",
        postedAgo: "5 hours ago",
        initials: "OD",
        accent: "bg-ink text-white",
    },
    {
        id: "3",
        title: "Visual Designer",
        company: "Studio Arise",
        location: "New York, NY",
        pay: "$80 - $110/hr",
        type: "Contract",
        postedAgo: "1 day ago",
        initials: "SA",
        accent: "bg-canvas-strong text-brand",
    },
    {
        id: "4",
        title: "Product Lead",
        company: "GrowthLabs",
        location: "Austin, TX",
        pay: "$160k - $210k",
        type: "Full-time",
        postedAgo: "3 days ago",
        initials: "GL",
        accent: "bg-brand-soft text-white",
    },
];

export type JobListing = {
    id: string;
    title: string;
    company: string;
    team: string;
    location: string;
    pay: string;
    type: string;
    initials: string;
    accent: string;
    skills?: string[];
    urgent?: boolean;
    postedAgo?: string;
};

export const jobListings: JobListing[] = [
    {
        id: "1",
        title: "Senior Product Designer",
        company: "Google",
        team: "Design Team",
        location: "Mountain View, CA (Remote Friendly)",
        pay: "$140k – $190k",
        type: "Full-time",
        initials: "G",
        accent: "bg-canvas-strong text-brand",
    },
    {
        id: "2",
        title: "Lead Frontend Architect",
        company: "Airbnb",
        team: "Engineering",
        location: "San Francisco, CA",
        pay: "$160k – $220k",
        type: "Remote",
        initials: "A",
        accent: "bg-danger/10 text-danger",
        skills: ["React", "TypeScript"],
    },
    {
        id: "3",
        title: "Product Marketing Manager",
        company: "Spotify",
        team: "Growth",
        location: "New York, NY",
        pay: "$110k – $150k",
        type: "Full-time",
        initials: "S",
        accent: "bg-success/10 text-success",
        postedAgo: "Posted 2 days ago",
    },
    {
        id: "4",
        title: "User Experience Researcher",
        company: "Notion",
        team: "Core Product",
        location: "London, UK",
        pay: "£80k – £110k",
        type: "Full-time",
        initials: "N",
        accent: "bg-ink text-white",
        urgent: true,
    },
];

export type ActivityItem = {
    id: string;
    title: string;
    description: string;
    time: string;
    kind: "viewed" | "interview" | "status" | "message";
};

export const recentActivity: ActivityItem[] = [
    {
        id: "1",
        title: "Application Viewed",
        description: 'Adobe Inc. reviewed your "Senior Designer" application.',
        time: "2 hours ago",
        kind: "viewed",
    },
    {
        id: "2",
        title: "Interview Invitation",
        description: "Spotify invited you for a Technical Interview next week.",
        time: "5 hours ago",
        kind: "interview",
    },
    {
        id: "3",
        title: "Status Update",
        description: 'Apple updated your application status to "Under Review".',
        time: "Yesterday",
        kind: "status",
    },
    {
        id: "4",
        title: "New Message",
        description: "Recruiter from Figma sent you a direct message.",
        time: "2 days ago",
        kind: "message",
    },
];

export type Application = {
    id: string;
    role: string;
    company: string;
    location: string;
    dateApplied: string;
    status: "Pending" | "Interviewing" | "Rejected" | "Offer Received";
    nextStep: string;
    nextStepDate?: string;
    initials: string;
    accent: string;
};

export const applications: Application[] = [
    {
        id: "1",
        role: "Senior Product Designer",
        company: "Stripe",
        location: "Remote",
        dateApplied: "Oct 24, 2023",
        status: "Pending",
        nextStep: "Reviewing portfolio",
        initials: "ST",
        accent: "bg-brand text-white",
    },
    {
        id: "2",
        role: "UX Lead",
        company: "Airbnb",
        location: "San Francisco",
        dateApplied: "Oct 21, 2023",
        status: "Interviewing",
        nextStep: "Oct 28 · 10:30 AM",
        initials: "AB",
        accent: "bg-danger/80 text-white",
    },
    {
        id: "3",
        role: "Visual Designer III",
        company: "Google",
        location: "Mountain View",
        dateApplied: "Oct 15, 2023",
        status: "Rejected",
        nextStep: "Position closed",
        initials: "GO",
        accent: "bg-ink text-white",
    },
    {
        id: "4",
        role: "Product Designer, Growth",
        company: "Figma",
        location: "New York",
        dateApplied: "Oct 12, 2023",
        status: "Offer Received",
        nextStep: "Decision due in 3 days",
        initials: "FG",
        accent: "bg-brand-soft text-white",
    },
];

export type SavedJob = {
    id: string;
    title: string;
    company: string;
    location: string;
    pay: string;
    tags: string[];
    savedAgo: string;
    accent: string;
};

export const savedJobs: SavedJob[] = [
    {
        id: "1",
        title: "Senior Product Designer",
        company: "Luminary Labs",
        location: "San Francisco, CA (Remote)",
        pay: "$140k - $180k",
        tags: ["Full-time", "Design"],
        savedAgo: "Saved 2 days ago",
        accent: "bg-canvas-strong text-brand",
    },
    {
        id: "2",
        title: "Lead UX Researcher",
        company: "GreenPillar Tech",
        location: "Austin, TX",
        pay: "$125k - $160k",
        tags: ["On-site", "Research"],
        savedAgo: "Saved 5 hours ago",
        accent: "bg-brand text-white",
    },
    {
        id: "3",
        title: "Visual Interaction Designer",
        company: "Global Portals",
        location: "New York, NY",
        pay: "$110k - $145k",
        tags: ["Hybrid", "Art & UI"],
        savedAgo: "Saved 1 week ago",
        accent: "bg-brand-soft text-white",
    },
    {
        id: "4",
        title: "Staff Product Architect",
        company: "Nebula Finance",
        location: "Remote",
        pay: "$190k - $230k",
        tags: ["Full-time", "Engineering"],
        savedAgo: "Saved 3 days ago",
        accent: "bg-ink text-white",
    },
];

export type ResumeData = {
    summary: string;
    skillGroups: { label: string; skills: string[] }[];
    tools: string[];
    experience: {
        title: string;
        company: string;
        period: string;
        bullets: string[];
    }[];
    education: { degree: string; school: string; period: string }[];
    languages: { name: string; level: string; strength: number }[];
    certifications: { name: string; issuer: string }[];
    awards: string[];
};

export const resumeData: ResumeData = {
    summary:
        "Dynamic and detail-oriented Product Designer with over 8 years of experience crafting high-impact digital experiences for fintech and SaaS platforms. Proven track record of bridging complex user needs with elegant, scalable business solutions.",
    skillGroups: [
        {
            label: "Design",
            skills: [
                "Product Strategy",
                "User Research",
                "Design Systems",
                "Prototyping",
                "Interaction Design",
                "Visual UI",
            ],
        },
    ],
    tools: ["Figma", "Adobe CC", "Webflow", "Principle", "Storybook", "Tailwind CSS"],
    experience: [
        {
            title: "Lead Product Designer",
            company: "Nexus Digital Solutions",
            period: "Jan 2021 — Present",
            bullets: [
                "Directed the end-to-end design of a flagship mobile banking application, resulting in a 35% increase in daily active users within six months.",
                'Established and maintained the corporate design system "Arbor," reducing frontend development time by 25% across three major product lines.',
                "Led a cross-functional team of 5 designers and collaborated directly with the VP of Product on the design roadmap.",
                "Mentored junior designers and conducted bi-weekly design critiques.",
            ],
        },
        {
            title: "Senior UI/UX Designer",
            company: "CloudStream Tech",
            period: "Mar 2017 — Dec 2020",
            bullets: [
                "Redesigned the core SaaS dashboard interface, focusing on data visualization and accessibility, leading to a 20% reduction in support tickets.",
                "Conducted extensive user research and usability testing with over 50 enterprise clients.",
                "Integrated motion design and micro-interactions to enhance perceived performance.",
            ],
        },
        {
            title: "Interaction Designer",
            company: "Vertex Creative Agency",
            period: "Jun 2015 — Feb 2017",
            bullets: [
                "Collaborated with diverse clients, from Fortune 500 to startups, to deliver responsive web experiences.",
                "Spearheaded the agency's shift from Photoshop to Figma.",
            ],
        },
    ],
    education: [
        {
            degree: "Master of Science in Human-Computer Interaction",
            school: "Carnegie Mellon University",
            period: "2013 — 2015",
        },
        {
            degree: "Bachelor of Fine Arts in Graphic Design",
            school: "Rhode Island School of Design (RISD)",
            period: "2009 — 2013",
        },
    ],
    languages: [
        { name: "English", level: "Native", strength: 100 },
        { name: "Spanish", level: "Fluent", strength: 80 },
        { name: "German", level: "Conversational", strength: 45 },
    ],
    certifications: [
        { name: "Google UX Design Certificate", issuer: "Coursera / 2021" },
        { name: "Certified Scrum Product Owner", issuer: "Scrum Alliance / 2019" },
        { name: "Accessibility for Digital Design", issuer: "Section508.gov / 2022" },
    ],
    awards: ["Webby Award Winner (2022)", "Red Dot Design Award (2019)", "10 Designers to Watch - ID Mag"],
};

export type JobDetail = {
    id: string;
    title: string;
    company: string;
    location: string;
    category: string;
    tags: string[];
    salaryLabel: string;
    initials: string;
    accent: string;
    about: string[];
    requirements: string[];
    benefits: { title: string; description: string }[];
    datePosted: string;
    expirationDate: string;
    openPositions: string;
    jobType: string;
    address: string;
};

export const jobDetails: Record<string, JobDetail> = {
    "1": {
        id: "1",
        title: "Senior Product Designer",
        company: "Google",
        location: "Mountain View, CA (Hybrid)",
        category: "Product Design",
        tags: ["Full-time", "Senior Level", "Design System"],
        salaryLabel: "$180k – $245k /yr",
        initials: "G",
        accent: "bg-canvas-strong text-brand",
        about: [
            "As a Senior Product Designer at Google, you will be at the forefront of crafting intuitive and impactful experiences that touch the lives of billions. You'll work closely with product managers, engineers, and researchers to translate complex user needs and business requirements into elegant, simple-to-use digital products.",
            "In this role, you will be responsible for end-to-end design processes, from high-level strategic brainstorming to the granular details of interface interaction. You will advocate for user-centric design principles while navigating the technical constraints of a global-scale platform.",
        ],
        requirements: [
            "6+ years of experience in product design, specifically in complex SaaS or consumer-facing mobile/web apps.",
            "A strong portfolio demonstrating mastery in visual design, interaction design, and strategic UX thinking.",
            "Proficiency in Figma, prototyping tools, and working within established design systems (like Material Design).",
            "Excellent communication and storytelling skills to articulate design decisions to various stakeholders.",
            "Bachelor's or Master's degree in Design, Human-Computer Interaction, or a related field.",
        ],
        benefits: [
            { title: "Premium Health Care", description: "Full medical, dental, and vision." },
            { title: "Unlimited PTO", description: "Take the time you need to recharge." },
            { title: "401k Matching", description: "We match up to 5% of your base." },
            { title: "Learning Stipend", description: "$2,500 annual budget for growth." },
        ],
        datePosted: "Nov 24, 2023",
        expirationDate: "Dec 24, 2023",
        openPositions: "02 Seats",
        jobType: "Permanent / Full-time",
        address: "1600 Amphitheatre Parkway, Mountain View, CA",
    },
};

export type SimilarRole = {
    id: string;
    title: string;
    company: string;
    payRange: string;
    accent: string;
};

export const similarRoles: SimilarRole[] = [
    { id: "2", title: "Visual Designer", company: "Figma", payRange: "$140k - $190k", accent: "bg-brand text-white" },
    { id: "3", title: "UX Researcher", company: "Adobe", payRange: "$130k - $175k", accent: "bg-ink text-white" },
];
