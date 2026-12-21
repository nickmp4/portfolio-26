export interface Experience {
    company: string;
    role: string;
    start: string;
    end: string;
    highlights: string[];
    tech?: string[];
}

export interface Project {
    title: string;
    description: string;
    tech: string[]
    repoURL?: string;
    liveURL?: string;
    image?: string;
}

export interface Skills {
    category: string;
    skills: string[];
}

export interface Social {
    label: string;
    href: string;
    external?: boolean;
}