"use client";

export default function ResumeApp() {
    return (
        <div className="resume-app">
            <div className="resume-toolbar">
                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-download-btn"
                >
                    📥 Download PDF
                </a>
                <span className="resume-toolbar-title">Resume — Chinmay Kumar Panda</span>
            </div>
            <div className="resume-content">
                <div className="resume-header">
                    <img
                        src="/profile.jpg"
                        alt="Chinmay Kumar Panda"
                        style={{
                            width: 90,
                            height: 90,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '3px solid #1a5276',
                            marginBottom: 8,
                        }}
                    />
                    <h1>Chinmay Kumar Panda</h1>
                    <p className="resume-tagline">
                        Full-Stack Developer • CEO, LogiSaar Technologies
                    </p>
                    <p className="resume-contact-line">
                        📧 chinmaykumarpanda004@gmail.com &nbsp;|&nbsp; 📱 7815014638 &nbsp;|&nbsp; 📍 Bhubaneswar, India
                    </p>
                </div>

                <div className="resume-section">
                    <h2>Summary</h2>
                    <p>
                        Driven CS undergrad and entrepreneur with hands-on experience
                        building 9+ production web applications. Founded and lead LogiSaar
                        Technologies — a 25-member digital agency that closed ₹1.5 lakh in
                        client deals within 50 days. Strong in React, Python, Django, and
                        cloud technologies.
                    </p>
                </div>

                <div className="resume-section">
                    <h2>Education</h2>
                    <div className="resume-entry">
                        <strong>B.Tech, Computer Science & Engineering</strong>
                        <span className="resume-date">2022 – 2026</span>
                        <p>Nalanda Institute of Technology, Bhubaneswar</p>
                    </div>
                </div>

                <div className="resume-section">
                    <h2>Experience</h2>
                    <div className="resume-entry">
                        <strong>CEO & Founder — LogiSaar Technologies</strong>
                        <span className="resume-date">Apr 2025 – Present</span>
                        <ul>
                            <li>Leading a 25-member team delivering full-stack web solutions</li>
                            <li>Closed ₹1.5 lakh in client deals in 50 days</li>
                            <li>Delivered 9+ projects across Odisha — e-commerce, SaaS, institutional</li>
                        </ul>
                    </div>
                    <div className="resume-entry">
                        <strong>President — TECHXERA Programming Club</strong>
                        <span className="resume-date">2024 – Present</span>
                        <ul>
                            <li>Organized Synthara TechFest 1.0 (300+ students)</li>
                            <li>Conducted Python Masterclass (100+) and AI Masterclass (200+)</li>
                        </ul>
                    </div>
                    <div className="resume-entry">
                        <strong>Campus Executive Officer — Coding Ninjas 10x Club</strong>
                        <span className="resume-date">2024 – Present</span>
                    </div>
                </div>

                <div className="resume-section">
                    <h2>Projects</h2>
                    <div className="resume-entry">
                        <strong>Nalanda Institute Website</strong> — React, Django, PostgreSQL
                        <p>Full institutional website with CMS, admin panel, and student portals. Live at thenalanda.com.</p>
                    </div>
                    <div className="resume-entry">
                        <strong>AI Symptom Checker</strong> — Python, Gemini AI, ML
                        <p>AI-powered health assistant providing preliminary diagnosis from symptoms.</p>
                    </div>
                    <div className="resume-entry">
                        <strong>Dynamic QR Generator SaaS</strong> — React, Firebase
                        <p>SaaS product generating dynamic, trackable QR codes with analytics.</p>
                    </div>
                    <div className="resume-entry">
                        <strong>Accounting & Invoice Generator</strong> — React, Firebase
                        <p>Complete accounting SaaS with invoice generation and expense tracking.</p>
                    </div>
                </div>

                <div className="resume-section">
                    <h2>Technical Skills</h2>
                    <div className="resume-skills-grid">
                        <div><strong>Frontend:</strong> React.js, JavaScript, HTML/CSS, Next.js</div>
                        <div><strong>Backend:</strong> Python, Django, Spring Boot, Node.js</div>
                        <div><strong>Database:</strong> PostgreSQL, Firebase, Supabase</div>
                        <div><strong>Tools:</strong> Git, VS Code, Figma, Vercel</div>
                        <div><strong>AI/ML:</strong> Gemini AI, Machine Learning</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
