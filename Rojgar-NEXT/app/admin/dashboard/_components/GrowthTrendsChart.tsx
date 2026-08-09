"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

type Point = { month: string; count: number };

function monthLabel(ym: string) {
    const [, m] = ym.split("-");
    const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return names[Number(m) - 1] || ym;
}

export default function GrowthTrendsChart({ jobs, applications }: { jobs: Point[]; applications: Point[] }) {
    const months = Array.from(new Set([...jobs.map((j) => j.month), ...applications.map((a) => a.month)])).sort();

    const data = months.map((month) => ({
        month: monthLabel(month),
        jobs: jobs.find((j) => j.month === month)?.count || 0,
        applications: applications.find((a) => a.month === month)?.count || 0,
    }));

    if (data.length === 0) {
        return (
            <div className="flex h-[260px] items-center justify-center text-sm text-muted">
                Not enough data yet to show a trend.
            </div>
        );
    }

    return (
        <div className="h-[260px] w-full">
            <div className="mb-2 flex items-center gap-4 text-xs font-medium text-body">
                <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-ink" />
                    Jobs
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-brand" />
                    Applications
                </span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-muted)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "var(--color-muted)" }} axisLine={false} tickLine={false} />
                    <Tooltip
                        contentStyle={{
                            borderRadius: 12,
                            border: "1px solid var(--color-border)",
                            fontSize: 13,
                        }}
                    />
                    <Line type="monotone" dataKey="jobs" stroke="var(--color-ink)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="applications" stroke="var(--color-brand)" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
