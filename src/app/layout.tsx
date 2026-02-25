import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LogiSaar OS — Chinmay Kumar Panda",
  description:
    "Interactive desktop OS portfolio of Chinmay Kumar Panda — CEO & Founder of LogiSaar Technologies. Full-stack developer, team leader, and problem solver from Bhubaneswar, India.",
  keywords: [
    "Chinmay Kumar Panda",
    "LogiSaar Technologies",
    "portfolio",
    "full stack developer",
    "React",
    "Next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
