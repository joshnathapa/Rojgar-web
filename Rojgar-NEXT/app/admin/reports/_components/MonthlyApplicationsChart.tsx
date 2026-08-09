"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

type Point = { month: string; count: number };

function monthLabel(ym: string) {
    const [, m] = ym.split("-");
    const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return names[Number(m) - 1] || ym;
}

export default function MonthlyApplicationsChart({ data }: { data: Point[] }) {
    if (data.length === 0) {
        return (
            <div className="flex h-[260px] items-center justify-center text-sm text-muted">
                Not enough data yet.
            </div>
        );
    }

    const chartData = data.map((d) => ({ month: monthLabel(d.month), count: d.count }));

    return (
        <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-muted)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "var(--color-muted)" }} axisLine={false} tickLine={false} />
                    <Tooltip
                        contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", fontSize: 13 }}
                    />
                    <Bar dataKey="count" fill="var(--color-brand)" radius={[6, 6, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
