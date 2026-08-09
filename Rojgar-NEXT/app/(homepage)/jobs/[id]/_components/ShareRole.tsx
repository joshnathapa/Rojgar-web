"use client";

import { useState } from "react";
import { Copy, Mail, Check } from "lucide-react";

export default function ShareRole() {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard permissions denied — silently ignore
        }
    };

    return (
        <div className="grid grid-cols-2 gap-3">
            <button
                onClick={handleCopy}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-canvas text-sm font-semibold text-ink transition-colors hover:bg-canvas-strong"
            >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy"}
            </button>
            <a
                href="mailto:?subject=Check out this role"
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-canvas text-sm font-semibold text-ink transition-colors hover:bg-canvas-strong"
            >
                <Mail size={16} />
                Email
            </a>
        </div>
    );
}
