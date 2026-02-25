"use client";

import { useEffect, useState } from "react";

const LINES = [
    "> Booting Chinmay Kumar Panda...",
    "> Location: Bhubaneswar, India",
    "> Status: CS undergrad @ Nalanda Institute of Technology (2022–2026)",
    "> Role: CEO & Founder — LogiSaar Technologies",
    "> Mission: Building real digital solutions for real businesses across Odisha",
    "> Stack: React, Python, JavaScript, Firebase, Supabase, PostgreSQL, Gemini AI",
    "> Fun fact: Closed ₹1.5 lakh in deals in just 50 days.",
    "> Fun fact: Taught Python to 100+ students. Led 300+ at Synthara TechFest 1.0.",
    "> Fun fact: Currently leading a 25-member team solving problems across Odisha.",
    "> Status: Open to opportunities. Let's build something.",
];

export default function AboutApp() {
    const [displayed, setDisplayed] = useState("");
    const [lineIdx, setLineIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (lineIdx >= LINES.length) {
            setDone(true);
            return;
        }
        const currentLine = LINES[lineIdx];
        if (charIdx <= currentLine.length) {
            const timer = setTimeout(() => {
                setDisplayed(
                    (prev) =>
                        (lineIdx === 0 && charIdx === 0 ? "" : prev) +
                        (charIdx === 0 && lineIdx > 0 ? "\n" : "") +
                        (charIdx < currentLine.length ? currentLine[charIdx] : "")
                );
                if (charIdx < currentLine.length) {
                    setCharIdx(charIdx + 1);
                } else {
                    setLineIdx(lineIdx + 1);
                    setCharIdx(0);
                }
            }, charIdx === 0 && lineIdx > 0 ? 300 : 18);
            return () => clearTimeout(timer);
        }
    }, [lineIdx, charIdx]);

    return (
        <div className="terminal-body">
            {displayed}
            {!done && <span className="terminal-cursor" />}
            {done && (
                <>
                    {"\n\n"}
                    <span style={{ color: "#4fc3f7" }}>chinmay@logisaar:~$</span>{" "}
                    <span className="terminal-cursor" />
                </>
            )}
        </div>
    );
}
