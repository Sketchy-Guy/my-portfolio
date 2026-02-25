"use client";

import { useRef, useCallback, useState, MouseEvent } from "react";

interface OSWindowProps {
    id: string;
    title: string;
    icon: React.ReactNode;
    x: number;
    y: number;
    width: number;
    height: number;
    zIndex: number;
    minimized: boolean;
    onClose: (id: string) => void;
    onMinimize: (id: string) => void;
    onFocus: (id: string) => void;
    onMove: (id: string, x: number, y: number) => void;
    children: React.ReactNode;
}

export default function OSWindow({
    id,
    title,
    icon,
    x,
    y,
    width,
    height,
    zIndex,
    minimized,
    onClose,
    onMinimize,
    onFocus,
    onMove,
    children,
}: OSWindowProps) {
    const dragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });
    const [closing, setClosing] = useState(false);

    const handleMouseDown = useCallback(
        (e: MouseEvent) => {
            onFocus(id);
            dragging.current = true;
            offset.current = { x: e.clientX - x, y: e.clientY - y };

            const handleMouseMove = (ev: globalThis.MouseEvent) => {
                if (!dragging.current) return;
                const newX = Math.max(0, Math.min(ev.clientX - offset.current.x, window.innerWidth - 100));
                const newY = Math.max(0, Math.min(ev.clientY - offset.current.y, window.innerHeight - 100));
                onMove(id, newX, newY);
            };

            const handleMouseUp = () => {
                dragging.current = false;
                window.removeEventListener("mousemove", handleMouseMove);
                window.removeEventListener("mouseup", handleMouseUp);
            };

            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
        },
        [id, x, y, onFocus, onMove]
    );

    const handleClose = (e: MouseEvent) => {
        e.stopPropagation();
        setClosing(true);
        setTimeout(() => onClose(id), 250);
    };

    return (
        <div
            className={`os-window ${minimized ? "minimized" : ""} ${closing ? "closing" : ""}`}
            style={{ left: x, top: y, width, height, zIndex }}
            onMouseDown={() => onFocus(id)}
        >
            {/* Windows 7 Aero title bar */}
            <div className="title-bar" onMouseDown={handleMouseDown}>
                <span className="title-text">
                    <span className="title-icon">{icon}</span>
                    {title}
                </span>
                <div className="window-controls">
                    <button
                        className="win7-btn"
                        onClick={(e) => { e.stopPropagation(); onMinimize(id); }}
                        aria-label="Minimize"
                    >_</button>
                    <button className="win7-btn" aria-label="Maximize">□</button>
                    <button
                        className="win7-btn close-btn"
                        onClick={handleClose}
                        aria-label="Close"
                    >✕</button>
                </div>
            </div>
            <div className="window-body">{children}</div>
        </div>
    );
}
