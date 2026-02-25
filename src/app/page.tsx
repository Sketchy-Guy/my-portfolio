"use client";

import { useState, useCallback } from "react";
import BootScreen from "@/components/BootScreen";
import OSWindow from "@/components/OSWindow";
import Taskbar from "@/components/Taskbar";
import ContextMenu from "@/components/ContextMenu";
import AboutApp from "@/components/apps/AboutApp";
import ProjectsApp from "@/components/apps/ProjectsApp";
import TaskManagerApp from "@/components/apps/TaskManagerApp";
import AchievementsApp from "@/components/apps/AchievementsApp";
import InboxApp from "@/components/apps/InboxApp";
import ChinmayAIApp from "@/components/apps/ChinmayAIApp";
import ContactApp from "@/components/apps/ContactApp";
import ResumeApp from "@/components/apps/ResumeApp";

/* ─── iOS-style SVG Icons ─── */
const PersonIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z" /></svg>
);
const FolderIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" /></svg>
);
const ChartIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M3 13h2v8H3v-8zm4-6h2v14H7V7zm4-4h2v18h-2V3zm4 8h2v10h-2V11zm4-3h2v13h-2V8z" /></svg>
);
const TrophyIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.6 1.9 4.7 4.4 5.1.7 1.2 1.8 2.1 3.1 2.5V19H8v2h8v-2h-2.5v-3.4c1.3-.4 2.4-1.3 3.1-2.5C19.1 12.7 21 10.6 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.9C5.8 10.4 5 9.3 5 8zm14 0c0 1.3-.8 2.4-2 2.9V7h2v1z" /></svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
);
const RobotIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M20 9V7c0-1.1-.9-2-2-2h-3c0-1.7-1.3-3-3-3S9 3.3 9 5H6c-1.1 0-2 .9-2 2v2c-1.7 0-3 1.3-3 3s1.3 3 3 3v4c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-4c1.7 0 3-1.3 3-3s-1.3-3-3-3zM7.5 11.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5S9.8 13 9 13s-1.5-.7-1.5-1.5zM16 17H8v-2h8v2zm-1-4c-.8 0-1.5-.7-1.5-1.5S14.2 10 15 10s1.5.7 1.5 1.5S15.8 13 15 13z" /></svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
);
const ResumeIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6zm2-6h8v2H8v-2zm0-3h8v2H8v-2zm0 6h5v2H8v-2z" /></svg>
);

/* ─── App Definitions ─── */
interface AppDef {
  id: string;
  label: string;
  title: string;
  width: number;
  height: number;
  gradient: string;
  icon: React.ReactNode;
}

const APPS: AppDef[] = [
  { id: "about", label: "about.exe", title: "about.exe", width: 650, height: 400, gradient: "linear-gradient(135deg, #5856D6, #AF52DE)", icon: <PersonIcon /> },
  { id: "projects", label: "Projects", title: "Exploring — Projects", width: 780, height: 460, gradient: "linear-gradient(135deg, #007AFF, #5AC8FA)", icon: <FolderIcon /> },
  { id: "taskmanager", label: "Task Mgr", title: "Windows Task Manager", width: 620, height: 480, gradient: "linear-gradient(135deg, #34C759, #30D158)", icon: <ChartIcon /> },
  { id: "achievements", label: "Achieve", title: "Achievements.txt — Notepad", width: 560, height: 480, gradient: "linear-gradient(135deg, #FF9500, #FFCC00)", icon: <TrophyIcon /> },
  { id: "inbox", label: "Inbox", title: "Inbox — Mail", width: 780, height: 480, gradient: "linear-gradient(135deg, #FF3B30, #FF2D55)", icon: <MailIcon /> },
  { id: "chinmayai", label: "AI Chat", title: "Chinmay-AI", width: 520, height: 520, gradient: "linear-gradient(135deg, #5856D6, #007AFF)", icon: <RobotIcon /> },
  { id: "contact", label: "Contact.lnk", title: "Contact.lnk — Properties", width: 460, height: 420, gradient: "linear-gradient(135deg, #34C759, #5AC8FA)", icon: <PhoneIcon /> },
  { id: "resume", label: "Resume.pdf", title: "Resume.pdf — Reader", width: 580, height: 560, gradient: "linear-gradient(135deg, #FF3B30, #FF6961)", icon: <ResumeIcon /> },
];

/* ─── Window State ─── */
interface WindowState {
  id: string;
  title: string;
  icon: React.ReactNode;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
}

let nextZ = 10;

function getRandomPos(width: number, height: number, index: number) {
  const base = 120 + index * 28;
  const maxX = typeof window !== "undefined" ? window.innerWidth - width - 40 : 300;
  const maxY = typeof window !== "undefined" ? window.innerHeight - height - 80 : 120;
  return {
    x: Math.min(base, Math.max(0, maxX)),
    y: Math.min(30 + index * 22, Math.max(0, maxY)),
  };
}

function AppContent({ id }: { id: string }) {
  switch (id) {
    case "about": return <AboutApp />;
    case "projects": return <ProjectsApp />;
    case "taskmanager": return <TaskManagerApp />;
    case "achievements": return <AchievementsApp />;
    case "inbox": return <InboxApp />;
    case "chinmayai": return <ChinmayAIApp />;
    case "contact": return <ContactApp />;
    case "resume": return <ResumeApp />;
    default: return null;
  }
}

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [discovered, setDiscovered] = useState<Set<string>>(new Set());
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const openApp = useCallback((app: AppDef) => {
    setDiscovered((prev) => new Set([...prev, app.id]));
    setStartMenuOpen(false);
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === app.id);
      if (existing) {
        return prev.map((w) =>
          w.id === app.id ? { ...w, minimized: false, zIndex: ++nextZ } : w
        );
      }
      const idx = prev.length;
      const pos = getRandomPos(app.width, app.height, idx);
      return [
        ...prev,
        {
          id: app.id, title: app.title, icon: app.icon,
          x: pos.x, y: pos.y, width: app.width, height: app.height,
          zIndex: ++nextZ, minimized: false,
        },
      ];
    });
  }, []);

  const openAppById = useCallback((id: string) => {
    const app = APPS.find((a) => a.id === id);
    if (app) openApp(app);
  }, [openApp]);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: ++nextZ } : w))
    );
  }, []);

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  }, []);

  const handleTaskbarWindowClick = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id === id) {
          if (w.minimized) return { ...w, minimized: false, zIndex: ++nextZ };
          const maxZVal = Math.max(...prev.map((p) => p.zIndex));
          if (w.zIndex === maxZVal && !w.minimized) return { ...w, minimized: true };
          return { ...w, zIndex: ++nextZ };
        }
        return w;
      })
    );
  }, []);

  /* Right-click desktop */
  const handleDesktopContextMenu = useCallback((e: React.MouseEvent) => {
    // Only if right-clicking the desktop background, not a window
    const target = e.target as HTMLElement;
    if (target.closest(".os-window") || target.closest(".taskbar") || target.closest(".start-menu")) return;
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
    setStartMenuOpen(false);
  }, []);

  /* Click desktop to close menus */
  const handleDesktopClick = useCallback(() => {
    setStartMenuOpen(false);
    setContextMenu(null);
  }, []);

  /* Shut down → replay boot */
  const handleShutDown = useCallback(() => {
    setStartMenuOpen(false);
    setWindows([]);
    setDiscovered(new Set());
    setBooting(true);
  }, []);

  return (
    <>
      {booting && <BootScreen onComplete={() => setBooting(false)} />}

      <div
        className="desktop"
        style={{ opacity: booting ? 0 : 1, transition: "opacity 0.6s ease" }}
        onClick={handleDesktopClick}
        onContextMenu={handleDesktopContextMenu}
      >
        <div className="desktop-wallpaper" />

        {/* Desktop icons — iOS rounded squares */}
        <div className="desktop-icons">
          {APPS.map((app) => (
            <div key={app.id} className="desktop-icon" onClick={(e) => { e.stopPropagation(); openApp(app); }}>
              <div className="icon-square" style={{ background: app.gradient }}>
                {app.icon}
              </div>
              <span className="icon-label">{app.label}</span>
            </div>
          ))}
        </div>

        {/* Right-click context menu */}
        {contextMenu && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            onClose={() => setContextMenu(null)}
            onRefresh={() => window.location.reload()}
            onOpenAbout={() => openAppById("about")}
            onOpenContact={() => openAppById("contact")}
          />
        )}

        {/* Windows */}
        {windows.map((w) => (
          <OSWindow
            key={w.id}
            id={w.id}
            title={w.title}
            icon={w.icon}
            x={w.x}
            y={w.y}
            width={w.width}
            height={w.height}
            zIndex={w.zIndex}
            minimized={w.minimized}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onFocus={focusWindow}
            onMove={moveWindow}
          >
            <AppContent id={w.id} />
          </OSWindow>
        ))}

        <Taskbar
          openWindows={windows.map((w) => ({ id: w.id, title: w.title, minimized: w.minimized }))}
          discoveredApps={discovered}
          totalApps={APPS.length}
          onWindowClick={handleTaskbarWindowClick}
          startMenuOpen={startMenuOpen}
          onStartClick={() => { setStartMenuOpen((p) => !p); setContextMenu(null); }}
          apps={APPS.map((a) => ({ id: a.id, label: a.label, gradient: a.gradient, icon: a.icon }))}
          onAppOpen={openAppById}
          onShutDown={handleShutDown}
        />
      </div>

      {/* Mobile Fallback */}
      <div className="mobile-fallback">
        <div className="mobile-header">
          <h1>⚡ LogiSaar OS</h1>
          <p>Chinmay Kumar Panda — Portfolio</p>
        </div>
        <div className="mobile-notice">
          LogiSaar OS runs best on desktop. Below is a simplified mobile version.
        </div>
        <div className="mobile-card">
          <h3>👤 About</h3>
          <p>
            CS undergrad @ Nalanda Institute of Technology (2022–2026).<br />
            CEO &amp; Founder — LogiSaar Technologies.<br />
            Stack: React, Python, JavaScript, Firebase, Supabase, PostgreSQL, Gemini AI.
          </p>
        </div>
        <div className="mobile-card">
          <h3>📁 Projects</h3>
          <ul>
            <li>Nalanda Institute Website — thenalanda.com</li>
            <li>AI Symptom Checker</li>
            <li>Consultancy Agency Website</li>
            <li>Café Ordering Platform</li>
            <li>Book Selling Platform</li>
            <li>Clothing &amp; Hardware Stores</li>
            <li>Dynamic QR Generator SaaS</li>
            <li>Accounting &amp; Invoice Generator SaaS</li>
          </ul>
        </div>
        <div className="mobile-card">
          <h3>📞 Contact</h3>
          <p>
            📧 chinmaykumarpanda004@gmail.com<br />
            📱 7815014638 • 📍 Bhubaneswar, India
          </p>
        </div>
      </div>
    </>
  );
}
