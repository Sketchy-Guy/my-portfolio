"use client";

interface ContextMenuProps {
    x: number;
    y: number;
    onClose: () => void;
    onRefresh: () => void;
    onOpenAbout: () => void;
    onOpenContact: () => void;
}

export default function ContextMenu({
    x,
    y,
    onClose,
    onRefresh,
    onOpenAbout,
    onOpenContact,
}: ContextMenuProps) {
    return (
        <>
            {/* Invisible overlay to catch clicks outside */}
            <div className="ctx-overlay" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }} />
            <div
                className="ctx-menu"
                style={{
                    left: Math.min(x, typeof window !== "undefined" ? window.innerWidth - 200 : x),
                    top: Math.min(y, typeof window !== "undefined" ? window.innerHeight - 260 : y),
                }}
            >
                <div className="ctx-item" onClick={() => { onClose(); }}>
                    <span className="ctx-icon">🖼️</span> View
                    <span className="ctx-arrow">▸</span>
                </div>
                <div className="ctx-item" onClick={() => { onClose(); }}>
                    <span className="ctx-icon">📂</span> Sort by
                    <span className="ctx-arrow">▸</span>
                </div>
                <div className="ctx-item" onClick={() => { onRefresh(); onClose(); }}>
                    <span className="ctx-icon">🔄</span> Refresh
                </div>
                <div className="ctx-separator" />
                <div className="ctx-item" onClick={() => { onClose(); }}>
                    <span className="ctx-icon">📋</span> Paste
                </div>
                <div className="ctx-item" onClick={() => { onClose(); }}>
                    <span className="ctx-icon">📋</span> Paste shortcut
                </div>
                <div className="ctx-separator" />
                <div className="ctx-item" onClick={() => { onClose(); }}>
                    <span className="ctx-icon">🖥️</span> Screen resolution
                </div>
                <div className="ctx-item" onClick={() => { onClose(); }}>
                    <span className="ctx-icon">🔌</span> Gadgets
                </div>
                <div className="ctx-item" onClick={() => { onOpenAbout(); onClose(); }}>
                    <span className="ctx-icon">🎨</span> Personalize
                </div>
            </div>
        </>
    );
}
