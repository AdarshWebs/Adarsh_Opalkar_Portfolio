
export const PROFILE = {
    name: "Adarsh Opalkar",
    role: "Software Developer",
    subRole: "Full Stack Developer",
    summary: "Enthusiastic and detail-oriented Software Developer with hands-on experience in full-stack development using React, Next.js, Node.js, Supabase, and PostgreSQL. Strong problem-solving abilities demonstrated by solving 700+ LeetCode problems and securing 2nd place in a college-level DSA competition. Passionate about delivering clean, maintainable code and continuously learning modern technologies.",
    contact: {
        phone: "+91 9119524103",
        email: "adarshopalkar02@gmail.com",
        linkedin: "https://linkedin.com/in/adarshopalkar",
        github: "https://github.com/Adarshwebs",
        leetcode: "https://leetcode.com/u/adarsh_opalkar",
    }
};

export const EDUCATION = [
    {
        institution: "Dr. Babasaheb Ambedkar Technological University, Lonere, Maharashtra",
        degree: "Bachelor of Technology – Computer Science and Engineering",
        period: "Nov 2022 – Jun 2026",
    },
    {
        institution: "Jawaharlal Nehru College, Maharashtra",
        degree: "Higher Secondary Certificate",
        period: "Aug 2020 – Jun 2022",
    }
];

export const TECHNICAL_SKILLS = {
    languages: ["C", "C++", "Python", "JavaScript"],
    frontend: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "HTML", "CSS"],
    backend: ["Node.js", "Express.js", "REST APIs"],
    databases: ["MongoDB", "MySQL", "PostgreSQL", "Supabase"],
    cloud: ["AWS (basic)", "Vercel", "Render"],
    tools: ["Git", "GitHub", "Postman", "Chrome DevTools"]
};

export const EXPERIENCE = [
    {
        role: "Software Development Intern",
        company: "SOFTCADD TECHNOLOGIES",
        period: "Nov 2025 – Present",
        points: [
            "Developed and maintained backend services using Supabase (PostgreSQL, Auth, Storage) and Node.js to ensure stable data handling and fewer API issues.",
            "Implemented real-time data updates with Supabase, allowing instant UI changes and better user experience for active users on the platform.",
            "Optimized database queries to speed up dashboard loading and improve analytics data access."
        ]
    },
    {
        role: "Frontend Development Freelancer",
        company: "Self-Employed",
        period: "Sep 2025 – Oct 2025",
        points: [
            "Designed and developed a fully responsive homepage using React, implementing a clean UI and reusable component architecture.",
            "Built the interface using Bits UI and optimized the workflow with Lazer Flow to ensure modular, maintainable code.",
            "Improved overall user experience by implementing efficient state management and optimizing component rendering."
        ]
    }
];

export const PROJECTS = [
    {
        title: "MONEY MANAGEMENT SYSTEM",
        tech: ["Next.js", "Neon", "OpenAI API", "Tailwind CSS", "Clerk"],
        description: "Built a personal finance management platform that allows users to track expenses, create budgets, and manage recurring transactions efficiently. Integrated AI-powered insights using the OpenAI API to provide smart financial recommendations based on user spending behavior. Implemented secure authentication and user management with Clerk, ensuring safe access to all money-management features.",
        links: { demo: "https://money-management-system-28sb.vercel.app", github: "https://github.com/AdarshWebs/money_management_system" }
    },
    {
        title: "RESUME ANALYZER",
        tech: ["Python", "Flask", "Bootstrap", "scikit-learn"],
        description: "Developed a web-based tool that analyzes resumes and provides structured feedback on formatting, keyword usage, and content quality. Built the backend in Python (Flask), using NLTK for natural language processing and scikit-learn/Pandas for data analysis. Implemented a scoring system that ranks resumes based on keyword relevance and formatting quality, helping users improve their ATS compatibility.",
        links: { demo: "https://github.com/AdarshWebs/resumeAnalyzer", github: "https://github.com/AdarshWebs/resumeAnalyzer" }
    },
    {
        title: "USER MANAGEMENT SYSTEM",
        tech: ["Node.js", "Express.js", "MongoDB", "EJS", "JavaScript"],
        description: "Developed a web-based user management system supporting full CRUD functionality for user data. Designed dynamic EJS templates to display, add, edit, and delete user records stored in a MongoDB database. Deployed the application on Render, configuring environment variables and ensuring stable server uptime.",
        links: { demo: "https://crude-operation-using-mongo.onrender.com/", github: "https://github.com/AdarshWebs/crude_operation_using_mongo" }
    }
];

export const ACHIEVEMENTS = [
    "Solved 700+ problems on LeetCode, achieving a global rank of 73,507 and demonstrating strong problem-solving skills in algorithms and data structures.",
    "Achieved 2nd place in CODEX, a competitive DSA event, by delivering fast and optimized solutions under timed constraints.",
    "Volunteered at the Blind C Coding Competition, supporting event coordination and ensuring smooth execution of participant activities."
];
