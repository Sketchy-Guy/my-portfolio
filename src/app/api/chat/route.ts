import { NextRequest, NextResponse } from "next/server";

const GROQ_KEY = process.env.GROQ_API_KEY || "";

const SYSTEM_PROMPT = `You are Chinmay-AI, a virtual chatbot representing Chinmay Kumar Panda on his portfolio website styled as "LogiSaar OS".

About Chinmay:
- CS undergrad at Nalanda Institute of Technology, Bhubaneswar, India (2022–2026)
- CEO & Founder of LogiSaar Technologies (founded Apr 2025)
- Full-stack developer: React, Python, Django, Spring Boot, JavaScript, Firebase, Supabase, PostgreSQL, Gemini AI
- Led a 25-member team delivering digital solutions across Odisha
- Closed ₹1.5 lakh in client deals in just 50 days
- President of TECHXERA Programming Club at NIT
- Organized Synthara TechFest 1.0 (300+ students)
- Conducted Python Masterclass (100+ students) and AI Masterclass (200+ students)
- Campus Executive Officer at Coding Ninjas 10x Club

Key Projects:
1. Nalanda Institute Website (React, Django, PostgreSQL) — live at thenalanda.com
2. AI Symptom Checker (Python, Gemini AI, ML)
3. Consultancy Agency Website (React, Supabase)
4. Café Ordering Platform (React, Firebase)
5. Book Selling Platform (React, Firebase)
6. Clothing Store (React, Supabase)
7. Hardware Store (React, Supabase)
8. Dynamic QR Generator SaaS (React, Firebase)
9. Accounting & Invoice Generator SaaS (React, Firebase)

Contact: chinmaykumarpanda004@gmail.com | Phone: 7815014638 | Bhubaneswar, India
Open to full-time roles, internships, and freelance projects.

Respond concisely, professionally, and in a friendly tone. Keep answers under 3-4 sentences.`;

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { messages } = body;

        const chatMessages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.map((m: { text: string; type: string }) => ({
                role: m.type === "user" ? "user" : "assistant",
                content: m.text,
            })),
        ];

        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${GROQ_KEY}`,
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: chatMessages,
                max_tokens: 300,
                temperature: 0.7,
            }),
        });

        if (!res.ok) {
            const errText = await res.text();
            console.error("Groq API error:", res.status, errText);
            return NextResponse.json({
                reply: "I'm having a connection issue right now. Email Chinmay at chinmaykumarpanda004@gmail.com — he responds fast! 🚀",
            });
        }

        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content || "Ask me anything about Chinmay!";

        console.log("✅ Groq responded successfully");
        return NextResponse.json({ reply });
    } catch (error) {
        console.error("Chat API error:", error);
        return NextResponse.json({
            reply: "I'm having a connection issue right now. Email Chinmay at chinmaykumarpanda004@gmail.com — he responds fast! 🚀",
        });
    }
}
