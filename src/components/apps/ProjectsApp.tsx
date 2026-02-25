"use client";

import { useState } from "react";

interface Project {
    emoji: string;
    name: string;
    tech: string[];
    description: string;
    problem: string;
    link?: string;
}

const PROJECTS: Project[] = [
    {
        emoji: "🏫",
        name: "Nalanda Institute Website",
        tech: ["React", "Django", "PostgreSQL"],
        description:
            "Full institutional website with CMS, admin panel, student portals, and dynamic content management for Nalanda Institute of Technology.",
        problem:
            "The institute needed a modern, maintainable website with admin controls. Built a full-stack solution from scratch — now live at thenalanda.com.",
        link: "https://thenalanda.com",
    },
    {
        emoji: "🤒",
        name: "AI Symptom Checker",
        tech: ["Python", "Gemini AI", "ML"],
        description:
            "An AI-powered health assistant that takes user symptoms as input and provides preliminary diagnosis suggestions using Gemini AI.",
        problem:
            "People in rural Odisha often lack quick access to medical guidance. This tool bridges the gap with AI-powered preliminary analysis.",
    },
    {
        emoji: "🏢",
        name: "Consultancy Agency Website",
        tech: ["React", "Supabase"],
        description:
            "Professional website for a consultancy firm with service listings, team pages, and contact forms.",
        problem:
            "The agency had no digital presence. Built them a sleek, professional site that generates leads online.",
    },
    {
        emoji: "☕",
        name: "Café Ordering Platform",
        tech: ["React", "Firebase"],
        description:
            "Real-time digital ordering platform for a local café with menu management, order tracking, and admin dashboard.",
        problem:
            "Manual order-taking was slow and error-prone. The app digitized their entire ordering process.",
    },
    {
        emoji: "📚",
        name: "Book Selling Platform",
        tech: ["React", "Firebase"],
        description:
            "E-commerce platform for buying and selling books, with categories, search, cart, and payment integration.",
        problem:
            "Local bookstores needed an online channel. Built a full e-commerce flow from browse to checkout.",
    },
    {
        emoji: "👗",
        name: "Clothing Store",
        tech: ["React", "Supabase"],
        description:
            "Online clothing store with product catalog, filtering, shopping cart, and inventory management.",
        problem:
            "A boutique in Odisha wanted to sell online. Delivered a modern storefront with backend inventory control.",
    },
    {
        emoji: "🔧",
        name: "Hardware Store",
        tech: ["React", "Supabase"],
        description:
            "Product catalog and inquiry platform for a hardware store with categorized listings and quote requests.",
        problem:
            "The store had no digital catalog. Built them a system where customers can browse products and request quotes.",
    },
    {
        emoji: "📱",
        name: "Dynamic QR Generator SaaS",
        tech: ["React", "Firebase"],
        description:
            "SaaS product that generates dynamic, trackable QR codes with analytics dashboards and management tools.",
        problem:
            "Businesses needed trackable QR codes for marketing. Built a SaaS tool with analytics and management features.",
    },
    {
        emoji: "🧾",
        name: "Accounting & Invoice Generator SaaS",
        tech: ["React", "Firebase"],
        description:
            "Complete accounting SaaS with invoice generation, expense tracking, and financial reporting for small businesses.",
        problem:
            "Small businesses struggled with manual invoicing. This SaaS automates billing, tracking, and financial reports.",
    },
];

export default function ProjectsApp() {
    const [selected, setSelected] = useState(0);
    const project = PROJECTS[selected];

    return (
        <div className="file-explorer">
            <div className="file-explorer-toolbar">
                <span className="folder-icon">📁</span>
                C:\Chinmay\Projects
            </div>
            <div className="file-explorer-content">
                <div className="file-list">
                    {PROJECTS.map((p, i) => (
                        <div
                            key={i}
                            className={`file-item ${i === selected ? "active" : ""}`}
                            onClick={() => setSelected(i)}
                        >
                            <span className="file-emoji">{p.emoji}</span>
                            <span className="file-name">{p.name}</span>
                        </div>
                    ))}
                </div>
                <div className="file-detail">
                    <h2>
                        {project.emoji} {project.name}
                    </h2>
                    <p>{project.description}</p>
                    <div className="tech-badges">
                        {project.tech.map((t) => (
                            <span key={t} className="tech-badge">
                                {t}
                            </span>
                        ))}
                    </div>
                    <p>
                        <strong style={{ color: "#bd93f9" }}>Problem Solved:</strong>{" "}
                        {project.problem}
                    </p>
                    {project.link && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="view-live-btn"
                        >
                            🔗 View Live
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
