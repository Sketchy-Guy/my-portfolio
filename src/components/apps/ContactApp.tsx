"use client";

import { useState } from "react";

interface ContactItem {
    emoji: string;
    label: string;
    value: string;
    href?: string;
    copyable?: boolean;
}

const CONTACTS: ContactItem[] = [
    {
        emoji: "📧",
        label: "Email",
        value: "chinmaykumarpanda004@gmail.com",
        href: "mailto:chinmaykumarpanda004@gmail.com",
        copyable: true,
    },
    {
        emoji: "📱",
        label: "Phone",
        value: "7815014638",
        href: "tel:+917815014638",
        copyable: true,
    },
    {
        emoji: "🔗",
        label: "LinkedIn",
        value: "linkedin.com/in/chinmay-kumar-panda",
        href: "https://linkedin.com/in/chinmay-kumar-panda",
    },
    {
        emoji: "🐙",
        label: "GitHub",
        value: "github.com/chinmaykumarpanda",
        href: "https://github.com/chinmaykumarpanda",
    },
    {
        emoji: "📍",
        label: "Location",
        value: "Bhubaneswar, India",
    },
];

export default function ContactApp() {
    const [copied, setCopied] = useState<string | null>(null);

    const handleCopy = (value: string) => {
        navigator.clipboard.writeText(value);
        setCopied(value);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="contact-props">
            <div className="contact-props-header">
                <div className="contact-icon">📞</div>
                <div>
                    <h2>Contact.lnk — Properties</h2>
                    <p>Chinmay Kumar Panda — LogiSaar Technologies</p>
                </div>
            </div>
            {CONTACTS.map((c) => (
                <div key={c.label} className="contact-row">
                    <span style={{ fontSize: "1.1rem" }}>{c.emoji}</span>
                    <span className="contact-label">{c.label}</span>
                    <span className="contact-value">
                        {c.href ? (
                            <a href={c.href} target="_blank" rel="noopener noreferrer">
                                {c.value}
                            </a>
                        ) : (
                            c.value
                        )}
                    </span>
                    {c.copyable && (
                        <button className="copy-btn" onClick={() => handleCopy(c.value)}>
                            {copied === c.value ? "✓ Copied" : "📋 Copy"}
                        </button>
                    )}
                </div>
            ))}
            <div
                style={{
                    marginTop: 24,
                    padding: 12,
                    background: "rgba(79, 195, 247, 0.05)",
                    borderRadius: 8,
                    border: "1px solid rgba(79, 195, 247, 0.1)",
                    fontSize: "0.78rem",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-mono)",
                }}
            >
                💡 Tip: Chinmay responds fastest on email and LinkedIn.
            </div>
        </div>
    );
}
