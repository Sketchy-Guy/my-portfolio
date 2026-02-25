"use client";

import { useState, useEffect } from "react";

const BOOT_MESSAGES = [
    "BIOS check... OK",
    "Loading Chinmay's brain...",
    "Mounting projects...",
    "Initializing skill modules...",
    "Starting creativity daemon...",
    "Connecting peripherals...",
    "Loading desktop...",
    "Welcome to LogiSaar OS.",
];

export default function BootScreen({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);
    const [messageIndex, setMessageIndex] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const totalDuration = 3200;
        const steps = BOOT_MESSAGES.length;
        const stepDuration = totalDuration / steps;

        const interval = setInterval(() => {
            setMessageIndex((prev) => {
                const next = prev + 1;
                if (next >= steps) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setFadeOut(true);
                        setTimeout(onComplete, 1000);
                    }, 400);
                }
                return Math.min(next, steps - 1);
            });
            setProgress((prev) => Math.min(prev + 100 / steps, 100));
        }, stepDuration);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className={`boot-screen ${fadeOut ? "fade-out" : ""}`}>
            {/* Windows-style 4-pane logo */}
            <div className="boot-logo-container">
                <div className="boot-logo-pane animate-in" />
                <div className="boot-logo-pane animate-in" />
                <div className="boot-logo-pane animate-in" />
                <div className="boot-logo-pane animate-in" />
            </div>

            <div className="boot-title">LogiSaar OS</div>
            <div className="boot-subtitle">version 1.0 — by Chinmay Kumar Panda</div>

            <div className="boot-bar-container">
                <div className="boot-bar" style={{ width: `${progress}%` }} />
            </div>
            <div className="boot-messages">{BOOT_MESSAGES[messageIndex]}</div>
        </div>
    );
}
