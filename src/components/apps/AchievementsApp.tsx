"use client";

const CONTENT = `================================================
  CHINMAY'S ACHIEVEMENT LOG — last updated 2025
================================================

[★] Founded LogiSaar Technologies — Apr 2025
[★] Led 25-member team delivering solutions across Odisha
[★] Closed ₹1.5 lakh in client deals in 50 days
[★] Built 9+ real client projects across industries
[★] President — TECHXERA Programming Club, NIT
[★] Organized Synthara TechFest 1.0 — 300+ students
[★] Conducted Python Masterclass — 100+ students
[★] AI Masterclass impact — 200+ students
[★] Campus Executive Officer — Coding Ninjas 10x Club
[★] E-Cell Nalanda Event Team Member

================================================
  EOF — Keep building. Keep winning.
================================================`;

export default function AchievementsApp() {
    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <div className="notepad-menu-bar">
                <span className="notepad-menu-item">File</span>
                <span className="notepad-menu-item">Edit</span>
                <span className="notepad-menu-item">Format</span>
                <span className="notepad-menu-item">View</span>
                <span className="notepad-menu-item">Help</span>
            </div>
            <div className="notepad-body" style={{ flex: 1 }}>
                {CONTENT.split("\n").map((line, i) => {
                    if (line.startsWith("==="))
                        return (
                            <div key={i} className="achievement-header">
                                {line}
                            </div>
                        );
                    if (line.startsWith("[★]"))
                        return (
                            <div key={i}>
                                <span className="achievement-star">[★]</span>
                                {line.slice(3)}
                            </div>
                        );
                    return <div key={i}>{line || "\u00A0"}</div>;
                })}
            </div>
        </div>
    );
}
