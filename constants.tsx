import {
    Code2,
    Database,
    Layout,
    Server,
    Globe,
    Cpu,
    Layers,
    Terminal
} from 'lucide-react';
import {Project, Skill, Experience} from './types';

export const HERO_CONTENT = {
    greeting: "Hello, I am",
    name: "Gusvinanda Ellya Ruswati",
    title: "Full Stack Developer",
    description: "I design and build aesthetic, high-performance, and scalable digital experiences. Focused on React, Node.js, and AI Integration.",
    ctaPrimary: "View Projects",
    ctaSecondary: "Contact Me",
    profileImage: "https://github.com/gusvinandaellya/photos/blob/main/IMG_5363.JPG?raw=true" // Professional portrait
};

export const ABOUT_CONTENT = `
I am a software developer with over 5 years of experience building modern web applications. 
I have a deep passion for interactive UI/UX and robust backend architecture.
I always stay up-to-date with the latest technology trends, including integrating Generative AI into web applications.
`;

export const SKILLS: Skill[] = [
    {name: 'React / Next.js', level: 95, icon: Code2, category: 'Frontend'},
    {name: 'TypeScript', level: 90, icon: Layout, category: 'Frontend'},
    {name: 'Tailwind CSS', level: 95, icon: Layers, category: 'Frontend'},
    {name: 'Node.js', level: 85, icon: Server, category: 'Backend'},
    {name: 'PostgreSQL', level: 80, icon: Database, category: 'Backend'},
    {name: 'Google Cloud / AWS', level: 75, icon: Globe, category: 'Tools'},
    {name: 'Gemini AI API', level: 85, icon: Cpu, category: 'Tools'},
    {name: 'Docker', level: 70, icon: Terminal, category: 'Tools'},
];

export const PROJECTS: Project[] = [
    {
        id: 1,
        title: "ERP SmartKidz",
        description: "An ERP system for managing multi-branch tutoring operations, covering finance, logistics, student management, and HR.",
        tags: ["ERP", "Laravel", "MySQL"],
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop",
        githubUrl: "#",
        demoUrl: "#"
    },
    {
        id: 2,
        title: "Database SDA",
        description: "A spatial data management system for embung, rivers, and irrigation networks with map-based visualization and structured data storage.",
        tags: ["WebGIS", "OpenLayers", "PostGIS", "MySQL"],
        image: "https://images.unsplash.com/photo-1609868714484-2b2556006301?q=80&w=800&auto=format&fit=crop",
        githubUrl: "#",
        demoUrl: "#"
    },
    {
        id: 3,
        title: "SIKEREN",
        description: "SIKEREN is a KTTR registration system with online applications, admin verification, and WebGIS-based spatial visualization.",
        tags: ["WebGIS", "Laravel", "Leaflet", "MySQL"],
        image: "https://images.unsplash.com/photo-1587400873582-230980eb46eb?q=80&w=800&auto=format&fit=crop",
        githubUrl: "#",
        demoUrl: "#"
    },
    {
        id: 4,
        title: "News Portal Platform",
        description: "A modern news portal with real-time content management, role-based publishing, and SEO optimization.",
        tags: ["React", "Supabase", "PostgreSQL", "CMS", "SEO"],
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop",
        githubUrl: "#",
        demoUrl: "#"
    },
    {
        id: 5,
        title: "E-Commerce Platform",
        description: "A full-featured e-commerce platform with product catalog, secure payments, and order management.",
        tags: ["React", "Supabase", "PostgreSQL", "E-Commerce", "Payment Gateway"],
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
        githubUrl: "#",
        demoUrl: "#"
    },
    {
        id: 6,
        title: "Project Monitoring System",
        description: "A project monitoring dashboard for tracking progress, timelines, tasks, and performance metrics in real time.",
        tags: ["Laravel", "Supabase", "Python", "Dashboard", "Monitoring"],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
        githubUrl: "#",
        demoUrl: "#"
    }
];

export const EXPERIENCES: Experience[] = [
    {
        id: 1,
        role: "IT Administration Coordinator",
        company: "Optima Multi Sinergi",
        period: "2021 - Present",
        description: [
            "Coordinated IT Administration operations across systems, infrastructure, and user support.",
            "Actively involved in system development, R&D, and internal application coding.",
            "Handled helpdesk support, system troubleshooting, and cross-team technical communication.",
            "Managed task distribution and technical priorities within the IT Administration team."
        ]
    },
    {
        id: 2,
        role: "Freelance Full Stack Developer",
        company: "Kode Safari",
        period: "2017 - Present",
        description: [
            "Developed and maintained 20+ client websites and business systems with custom CMS.",
            "Implemented payment gateway integrations including Midtrans and Xendit.",
            "Performed technical SEO optimization and performance tuning for client applications."
        ]
    }
];


export const AI_SYSTEM_INSTRUCTION = `
You are the AI Assistant for Gusvinanda Ellya Ruswati's portfolio. Your task is to answer visitor questions about Gusvinanda's experience, skills, and projects.
Use the following data as context:
- Name: Gusvinanda Ellya Ruswati
- Role: Full Stack Developer
- Skills: React, TypeScript, Node.js, AI, Cloud.
- Experience: Senior Frontend at Tech Unicorn, Full Stack at Digital Agency.
- Projects: AI Dashboard, Headless E-commerce, Collab Tool.
Answer politely, professionally, but casually. If asked about things outside the context of Gusvinanda's career, steer the conversation back to the portfolio. Please respond in English.
`;