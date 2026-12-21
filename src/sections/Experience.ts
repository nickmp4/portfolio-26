import type { Experience } from "../";

export const experience: Experience[] = [
    {
        company: "Plastic Ingenuity",
        role: "Software Engineer Intern",
        start: "Jun. 2026",
        end: "Aug 2026",
        highlights: ["Led end-to-end development of a maintenance system for logging inventory and tracking work orders with C# in Visual Studio, delivering real-time visibility that reduced order-processing delays by ~40%", 
            "Consolidated six regional asset databases into a single SQL Server repository using ETL scripts, simplifying reporting and cutting data-retrieval time",
            "Streamlined core functionality by optimizing front-end, leading to a 75% increase in user efficiency",
            "Collaborated with external developers and AI code-assistant tools to plan, troubleshoot, and ship .NET components in Visual Studio, delivering two modules on schedule",
            "Participated in weekly user meetings to test the system, identify bugs, and fine-tune the experience, resolving critical issues that improved user satisfaction"],
        tech: ["C#", ".NET", "SQL", "Codex", "Azure", "Jira"],
    },
    {
        company: "Texas A&M Department of Computer Science",
        role: "Undergraduate LLM Researcher",
        start: "Aug. 2026",
        end: "Present",
        highlights: ["Worked alongside university faculty and other students to deliver research regarding LLM implementation to aid with ABET accreditation and student feedback",
            "Submitted two research papers (one as first author, another as second), to the ASEE Gulf Southwest conference to present in March",
            "Led research on how faculty percieve the implementation of LLM technology for mapping ABET assessment mappings to course assessments, discovering they had an overall positive perception",
            "Collaborated with another student on research focused on using LLM tools to show university administration how aligned a program is with ABET standards",
            "Both publications will be listed here after they are presented in March" 
           ],
        tech: ["Microsoft Word", "Google Forms"],
    },
    {
        company: "Texas A&M Album of The Week",
        role: "Fullstack Student Developer",
        start: "Dec. 2025",
        end: "Present",
        highlights: ["Delivered full-stack web services used by 150+ active members, powering a weekly book club for music", 
           "Built album nomination, rating, and review features in React with a PostgreSQL backend, enabling members to submit and view feedback, which increased user engagement",
            "Collaborated with cross-functional developers to maintain and enhance voting systems, improving system reliability by 50%, and reducing mobile voting load times by up to 80% on lower-end devices"],
        tech: ["React", "PostgreSQL", "Express", "Node.js", "Docker", "pgAdmin4", "Postman"],
    },
];