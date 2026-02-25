"use client";

import { useState, useRef, useEffect } from "react";

const SUGGESTIONS = [
    "What do you do?",
    "What's your tech stack?",
    "Tell me about LogiSaar",
    "Best project?",
    "Are you available?",
];

interface Message {
    text: string;
    type: "bot" | "user";
}

export default function ChinmayAIApp() {
    const [messages, setMessages] = useState<Message[]>([
        {
            text: "Hey! 👋 I'm Chinmay-AI, powered by Gemini. Ask me anything about Chinmay's work, skills, or LogiSaar Technologies!",
            type: "bot",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const send = async (text: string) => {
        if (!text.trim() || loading) return;
        const userText = text.trim();
        setInput("");

        const userMsg: Message = { text: userText, type: "user" };
        setMessages((prev) => [...prev, userMsg]);
        setLoading(true);

        try {
            const allMessages = [...messages, userMsg];

            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: allMessages }),
            });

            const data = await response.json();
            setMessages((prev) => [...prev, { text: data.reply, type: "bot" }]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    text: "Connection error. You can reach Chinmay at chinmaykumarpanda004@gmail.com 🚀",
                    type: "bot",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chat-container">
            <div className="chat-messages">
                {messages.map((m, i) => (
                    <div key={i} className={`chat-msg ${m.type}`}>
                        {m.text}
                    </div>
                ))}
                {loading && (
                    <div className="chat-msg bot" style={{ opacity: 0.6 }}>
                        <span className="typing-dots">
                            <span>●</span><span>●</span><span>●</span>
                        </span>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>
            <div className="chat-suggestions">
                {SUGGESTIONS.map((s) => (
                    <button key={s} className="chat-suggestion-btn" onClick={() => send(s)}>
                        {s}
                    </button>
                ))}
            </div>
            <div className="chat-input-area">
                <input
                    className="chat-input"
                    placeholder="Ask Chinmay-AI anything..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") send(input);
                    }}
                />
                <button className="chat-send-btn" onClick={() => send(input)} disabled={loading}>
                    ↑
                </button>
            </div>
        </div>
    );
}
