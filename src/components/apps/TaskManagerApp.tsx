"use client";

import { useEffect, useRef, useState } from "react";

interface Skill {
    name: string;
    percent: number;
}

const SKILLS: Skill[] = [
    { name: "React.js", percent: 85 },
    { name: "Python", percent: 80 },
    { name: "JavaScript", percent: 82 },
    { name: "PostgreSQL/Firebase", percent: 75 },
    { name: "AI & Gemini APIs", percent: 78 },
    { name: "Team Leadership", percent: 95 },
    { name: "Client Handling", percent: 90 },
    { name: "Problem Solving", percent: 88 },
];

export default function TaskManagerApp() {
    const [tab, setTab] = useState<"processes" | "performance">("processes");
    const [animated, setAnimated] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animFrameRef = useRef<number>(0);
    const dataRef = useRef<number[]>([]);

    useEffect(() => {
        const t = setTimeout(() => setAnimated(true), 100);
        return () => clearTimeout(t);
    }, []);

    // Performance graph
    useEffect(() => {
        if (tab !== "performance") return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            canvas.width = canvas.offsetWidth * 2;
            canvas.height = canvas.offsetHeight * 2;
        };
        resize();

        if (dataRef.current.length === 0) {
            dataRef.current = Array(120).fill(50);
        }

        const draw = () => {
            const w = canvas.width;
            const h = canvas.height;

            // Add new data point
            const last = dataRef.current[dataRef.current.length - 1];
            const next = Math.max(20, Math.min(95, last + (Math.random() - 0.48) * 15));
            dataRef.current.push(next);
            if (dataRef.current.length > 120) dataRef.current.shift();

            ctx.clearRect(0, 0, w, h);

            // Grid
            ctx.strokeStyle = "rgba(79, 195, 247, 0.08)";
            ctx.lineWidth = 1;
            for (let i = 0; i < 5; i++) {
                const y = (h / 5) * i;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }

            // Line
            const gradient = ctx.createLinearGradient(0, 0, w, 0);
            gradient.addColorStop(0, "#4fc3f7");
            gradient.addColorStop(1, "#bd93f9");
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 3;
            ctx.beginPath();
            const steps = dataRef.current.length;
            for (let i = 0; i < steps; i++) {
                const x = (i / (steps - 1)) * w;
                const y = h - (dataRef.current[i] / 100) * h;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Filled area
            const fillGradient = ctx.createLinearGradient(0, 0, 0, h);
            fillGradient.addColorStop(0, "rgba(79, 195, 247, 0.15)");
            fillGradient.addColorStop(1, "rgba(79, 195, 247, 0.0)");
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.closePath();
            ctx.fillStyle = fillGradient;
            ctx.fill();

            animFrameRef.current = requestAnimationFrame(draw);
        };

        animFrameRef.current = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(animFrameRef.current);
    }, [tab]);

    return (
        <div className="task-manager">
            <div className="tm-tabs">
                <div
                    className={`tm-tab ${tab === "processes" ? "active" : ""}`}
                    onClick={() => setTab("processes")}
                >
                    Processes
                </div>
                <div
                    className={`tm-tab ${tab === "performance" ? "active" : ""}`}
                    onClick={() => setTab("performance")}
                >
                    Performance
                </div>
            </div>
            <div className="tm-content">
                {tab === "processes" ? (
                    <>
                        <div
                            className="process-row"
                            style={{
                                borderBottom: "1px solid var(--border-color)",
                                fontWeight: 600,
                                color: "var(--text-secondary)",
                                fontSize: "0.75rem",
                            }}
                        >
                            <div className="process-name">Process Name</div>
                            <div className="process-bar-track" style={{ background: "transparent" }}>
                                Usage
                            </div>
                            <div className="process-percent">CPU %</div>
                        </div>
                        {SKILLS.map((s) => (
                            <div key={s.name} className="process-row">
                                <div className="process-name">{s.name}</div>
                                <div className="process-bar-track">
                                    <div
                                        className="process-bar-fill"
                                        style={{ width: animated ? `${s.percent}%` : "0%" }}
                                    />
                                </div>
                                <div className="process-percent">{s.percent}%</div>
                            </div>
                        ))}
                    </>
                ) : (
                    <>
                        <div
                            style={{
                                fontSize: "0.75rem",
                                color: "var(--text-secondary)",
                                marginBottom: 8,
                                fontFamily: "var(--font-mono)",
                            }}
                        >
                            CPU Usage — LogiSaar Skill Engine
                        </div>
                        <div className="perf-graph">
                            <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
                            <div className="perf-graph-label">Real-time skill utilization</div>
                        </div>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 8,
                                marginTop: 16,
                                fontSize: "0.75rem",
                                fontFamily: "var(--font-mono)",
                            }}
                        >
                            <div style={{ color: "var(--text-secondary)" }}>
                                Uptime: <span style={{ color: "var(--accent-green)" }}>4+ years coding</span>
                            </div>
                            <div style={{ color: "var(--text-secondary)" }}>
                                Threads: <span style={{ color: "var(--accent-blue)" }}>25 team members</span>
                            </div>
                            <div style={{ color: "var(--text-secondary)" }}>
                                Processes: <span style={{ color: "var(--accent-purple)" }}>9+ projects shipped</span>
                            </div>
                            <div style={{ color: "var(--text-secondary)" }}>
                                Revenue: <span style={{ color: "var(--accent-green)" }}>₹1.5L in 50 days</span>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
