"use client";

import { useEffect, useState, useRef } from "react";

interface AppInfo {
    id: string;
    label: string;
    gradient: string;
    icon: React.ReactNode;
}

interface TaskbarProps {
    openWindows: { id: string; title: string; minimized: boolean }[];
    discoveredApps: Set<string>;
    totalApps: number;
    onWindowClick: (id: string) => void;
    startMenuOpen: boolean;
    onStartClick: () => void;
    apps: AppInfo[];
    onAppOpen: (id: string) => void;
    onShutDown: () => void;
}

export default function Taskbar({
    openWindows,
    discoveredApps,
    totalApps,
    onWindowClick,
    startMenuOpen,
    onStartClick,
    apps,
    onAppOpen,
    onShutDown,
}: TaskbarProps) {
    const [time, setTime] = useState("");
    const [date, setDate] = useState("");
    const [trayOpen, setTrayOpen] = useState(false);
    const [wifiOn, setWifiOn] = useState(true);
    const [btOn, setBtOn] = useState(false);

    const menuRef = useRef<HTMLDivElement>(null);
    const trayRef = useRef<HTMLDivElement>(null);

    // Close tray if clicked outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (trayRef.current && !trayRef.current.contains(e.target as Node)) {
                setTrayOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const update = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                })
            );
            setDate(
                now.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                })
            );
        };
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    const percent = Math.round((discoveredApps.size / totalApps) * 100);

    return (
        <>
            {/* Start Menu */}
            {startMenuOpen && (
                <div className="start-menu" ref={menuRef} onClick={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}>
                    <div className="start-menu-left">
                        <div className="start-user">
                            <div className="start-user-avatar">
                                <img src="/profile.jpg" alt="Chinmay" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '3px' }} />
                            </div>
                            <div>
                                <div className="start-user-name">Chinmay Kumar Panda</div>
                                <div className="start-user-role">CEO, LogiSaar Technologies</div>
                            </div>
                        </div>
                        <div className="start-menu-separator" />
                        <div className="start-apps">
                            {apps.map((app) => {
                                // Put specific apps on the left to avoid duplicates
                                if (!["chinmayai", "inbox", "contact", "achievements"].includes(app.id)) return null;
                                return (
                                    <div
                                        key={app.id}
                                        className="start-app-item"
                                        onClick={() => {
                                            onAppOpen(app.id);
                                        }}
                                    >
                                        <div
                                            className="start-app-icon"
                                            style={{ background: app.gradient }}
                                        >
                                            {app.icon}
                                        </div>
                                        <span>{app.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="start-menu-right">
                        {/* Upper Section */}
                        <div className="start-link" onClick={() => onAppOpen("projects")}>
                            <div className="start-link-icon">📁</div>
                            <span>My Documents</span>
                        </div>
                        <div className="start-link" onClick={() => onAppOpen("resume")}>
                            <div className="start-link-icon">📄</div>
                            <span>My Recent Documents</span>
                        </div>
                        <div className="start-link" onClick={() => alert("My Pictures is not implemented")}>
                            <div className="start-link-icon">🏞️</div>
                            <span>My Pictures</span>
                        </div>
                        <div className="start-link" onClick={() => alert("My Music is not implemented")}>
                            <div className="start-link-icon">🎵</div>
                            <span>My Music</span>
                        </div>
                        <div className="start-link" onClick={() => onAppOpen("about")}>
                            <div className="start-link-icon">💻</div>
                            <span>My Computer</span>
                        </div>
                        <div className="start-link" onClick={() => alert("My Network Places is not implemented")}>
                            <div className="start-link-icon">🌐</div>
                            <span>My Network Places</span>
                        </div>

                        <div className="start-menu-separator" />

                        {/* Middle Section */}
                        <div className="start-link" onClick={() => alert("Control Panel is not implemented")}>
                            <div className="start-link-icon">⚙️</div>
                            <span>Control Panel</span>
                        </div>
                        <div className="start-link" onClick={() => alert("Set Program Access and Defaults is not implemented")}>
                            <div className="start-link-icon">🛠️</div>
                            <span>Set Program Access and Defaults</span>
                        </div>
                        <div className="start-link" onClick={() => alert("Printers and Faxes is not implemented")}>
                            <div className="start-link-icon">🖨️</div>
                            <span>Printers and Faxes</span>
                        </div>

                        <div className="start-menu-separator" />

                        {/* Bottom Section */}
                        <div className="start-link" onClick={() => onAppOpen("contact")}>
                            <div className="start-link-icon">❓</div>
                            <span>Help and Support</span>
                        </div>
                        <div className="start-link" onClick={() => onAppOpen("chinmayai")}>
                            <div className="start-link-icon">🔍</div>
                            <span>Search</span>
                        </div>
                        <div className="start-link" onClick={() => onAppOpen("taskmanager")}>
                            <div className="start-link-icon">🏃</div>
                            <span>Run...</span>
                        </div>
                    </div>
                    <div className="start-menu-bottom">
                        <div className="xp-power-btn" onClick={() => alert("Logging off...")}>
                            <div className="xp-power-icon key">🔑</div>
                            <span>Log Off</span>
                        </div>
                        <div className="xp-power-btn" onClick={onShutDown}>
                            <div className="xp-power-icon power">⏻</div>
                            <span>Turn Off Computer</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="taskbar" onClick={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}>
                {/* Start button */}
                <div
                    className={`start-btn ${startMenuOpen ? "active" : ""}`}
                    onClick={(e) => { e.stopPropagation(); onStartClick(); }}
                >
                    <div className="start-logo">
                        <span />
                        <span />
                        <span />
                        <span />
                    </div>
                    <span>Start</span>
                </div>

                <div className="taskbar-divider" />

                <div className="taskbar-windows">
                    {openWindows.map((w) => (
                        <div
                            key={w.id}
                            className={`taskbar-window-btn ${!w.minimized ? "active" : ""}`}
                            onClick={() => onWindowClick(w.id)}
                        >
                            {w.title}
                        </div>
                    ))}
                </div>

                <div className="taskbar-right">
                    <div className="taskbar-progress">
                        <div className="taskbar-progress-bar">
                            <div
                                className="taskbar-progress-fill"
                                style={{ width: `${percent}%` }}
                            />
                        </div>
                        <span>{percent}%</span>
                    </div>

                    <div className="taskbar-tray" ref={trayRef}>
                        <div
                            className="tray-icons"
                            onClick={(e) => { e.stopPropagation(); setTrayOpen(!trayOpen); if (startMenuOpen) onStartClick(); }}
                        >
                            <span title="Volume">🔊</span>
                            <span title="Wi-Fi" style={{ opacity: wifiOn ? 1 : 0.4 }}>{wifiOn ? "📶" : "📵"}</span>
                            <span title="Bluetooth" style={{ opacity: btOn ? 1 : 0.4 }}>{btOn ? "🛜" : "🚫"}</span>
                        </div>

                        {trayOpen && (
                            <div className="notification-popup" onClick={(e) => e.stopPropagation()}>
                                <div className="popup-header">
                                    Network & Connectivity
                                </div>
                                <div className="popup-body">
                                    <div className="popup-item">
                                        <div className="popup-icon">{wifiOn ? "📶" : "📵"}</div>
                                        <div className="popup-text">
                                            <strong>Wi-Fi</strong>
                                            <span>{wifiOn ? "Connected to LogiSaar_5G" : "Disconnected"}</span>
                                        </div>
                                        <button className={`xp-toggle ${wifiOn ? "on" : ""}`} onClick={() => setWifiOn(!wifiOn)}>
                                            {wifiOn ? "Turn Off" : "Turn On"}
                                        </button>
                                    </div>
                                    <div className="popup-separator" />
                                    <div className="popup-item">
                                        <div className="popup-icon">{btOn ? "🛜" : "🚫"}</div>
                                        <div className="popup-text">
                                            <strong>Bluetooth</strong>
                                            <span>{btOn ? "Discoverable" : "Off"}</span>
                                        </div>
                                        <button className={`xp-toggle ${btOn ? "on" : ""}`} onClick={() => setBtOn(!btOn)}>
                                            {btOn ? "Turn Off" : "Turn On"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="taskbar-clock-area" title={date}>
                        <div className="taskbar-clock">{time}</div>
                    </div>
                </div>
            </div>
        </>
    );
}
