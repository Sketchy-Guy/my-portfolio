"use client";

import { useState } from "react";

interface Email {
    from: string;
    subject: string;
    body: string;
    type: "inbox" | "sent";
}

const EMAILS: Email[] = [
    {
        from: "recruiter@techcorp.com",
        subject: "We saw your work — impressed.",
        body: `Hi Chinmay,

We came across your portfolio and your work on the NIT website and AI Symptom Checker stood out. Would love to connect about potential opportunities.

Your ability to build real products for real clients is exactly what we look for. The fact that you've led a 25-member team and closed ₹1.5L in revenue while still in college is remarkable.

Looking forward to hearing from you.

Best regards,
Tech Corp Recruiting Team`,
        type: "inbox",
    },
    {
        from: "client@odishacafe.com",
        subject: "Our café app is live — thank you!",
        body: `Hi Chinmay,

The ordering platform you built has genuinely changed how we take orders. Customers love it. You delivered exactly what we needed.

The admin dashboard makes it so easy to update our menu, and the real-time order tracking has reduced our wait times significantly. 

We're already seeing a 40% increase in online orders. Thank you for understanding our needs and building something that actually works.

Warm regards,
Odisha Café Team`,
        type: "inbox",
    },
    {
        from: "chinmay@logisaar.com",
        subject: "Why I build what I build",
        body: `I don't just write code. I talk to business owners, understand their problems, and build solutions that actually work. That's what LogiSaar is about.

Every project in my portfolio was built for a real person with a real problem. From the Nalanda Institute website serving thousands of students, to the café ordering platform changing how a small business operates.

Technology should solve problems, not create them. That's my guiding principle.

— Chinmay Kumar Panda
   CEO & Founder, LogiSaar Technologies`,
        type: "sent",
    },
];

export default function InboxApp() {
    const [selected, setSelected] = useState(0);
    const [showCompose, setShowCompose] = useState(false);
    const email = EMAILS[selected];

    return (
        <div className="email-client">
            <div className="email-sidebar">
                <div className="email-sidebar-item active">📥 Inbox (2)</div>
                <div className="email-sidebar-item">📤 Sent</div>
                <div className="email-sidebar-item">⭐ Starred</div>
                <div className="email-sidebar-item">🗑️ Trash</div>
            </div>
            <div className="email-main">
                <div className="email-list">
                    {EMAILS.map((e, i) => (
                        <div
                            key={i}
                            className={`email-row ${i === selected ? "active" : ""}`}
                            onClick={() => {
                                setSelected(i);
                                setShowCompose(false);
                            }}
                        >
                            <div className="email-from">
                                {e.type === "sent" ? "📤 " : ""}
                                {e.from}
                            </div>
                            <div className="email-subject">{e.subject}</div>
                        </div>
                    ))}
                </div>
                <div className="email-preview">
                    {showCompose ? (
                        <div>
                            <h3>✉️ New Reply</h3>
                            <div
                                style={{
                                    marginTop: 12,
                                    padding: 12,
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid var(--border-color)",
                                    borderRadius: 8,
                                    minHeight: 120,
                                    fontSize: "0.82rem",
                                    color: "var(--text-muted)",
                                    fontFamily: "var(--font-mono)",
                                }}
                            >
                                Type your reply here...
                            </div>
                            <button
                                className="email-reply-btn"
                                style={{ marginTop: 12 }}
                                onClick={() => setShowCompose(false)}
                            >
                                Send Reply
                            </button>
                        </div>
                    ) : (
                        <>
                            <h3>{email.subject}</h3>
                            <div className="email-meta">
                                From: {email.from} | {email.type === "sent" ? "Sent" : "Inbox"}
                            </div>
                            <div className="email-body-text">{email.body}</div>
                            {email.type === "inbox" && (
                                <button
                                    className="email-reply-btn"
                                    onClick={() => setShowCompose(true)}
                                >
                                    ↩ Reply
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
