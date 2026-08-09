"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const filters = ["Remote", "Full-time", "Contract"] as const;

export default function SavedFilters() {
    const [active, setActive] = useState<string[]>(["Remote"]);

    const toggle = (label: string) => {
        setActive((prev) =>
            prev.includes(label) ? prev.filter((f) => f !== label) : [...prev, label]
        );
    };

    return (
        <div className="mb-6 flex flex-wrap items-center gap-3">
            <button className="flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink">
                Most Recent
                <ChevronDown size={15} />
            </button>
            <div className="h-6 w-px bg-border" />
            {filters.map((label) => {
                const isActive = active.includes(label);
                return (
                    <button
                        key={label}
                        onClick={() => toggle(label)}
                        className={`h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
                            isActive
                                ? "border-transparent bg-success/10 text-success"
                                : "border-border bg-surface text-ink hover:bg-canvas"
                        }`}
                    >
                        {label}
                    </button>
                );
            })}
            <button
                onClick={() => setActive([])}
                className="ml-auto text-sm font-semibold text-brand hover:underline"
            >
                Clear all filters
            </button>
        </div>
    );
}
