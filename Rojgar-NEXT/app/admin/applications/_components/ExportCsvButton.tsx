"use client";

import { Download } from "lucide-react";

export function flattenExperience(experience: any[] = []) {
    return experience
        .map((e) => `${e.title || ""} at ${e.company || ""} (${e.period || ""})`)
        .join(" | ");
}

export function flattenEducation(education: any[] = []) {
    return education.map((e) => `${e.degree || ""}, ${e.school || ""} (${e.period || ""})`).join(" | ");
}

export function flattenCertifications(certifications: any[] = []) {
    return certifications.map((c) => (c.issuer ? `${c.name} - ${c.issuer}` : c.name)).join(" | ");
}

export default function ExportCsvButton({ applications }: { applications: any[] }) {
    const onExport = () => {
        const rows = applications.map((a) => {
            const resume = a.user?.resume || {};
            return {
                Applicant: `${a.user?.firstName || ""} ${a.user?.lastName || ""}`.trim(),
                Email: a.user?.email || "",
                Phone: a.user?.phoneNumber || "",
                "Job Title": a.job?.title || "",
                Company: a.job?.company || "",
                "Applied Date": new Date(a.createdAt).toLocaleDateString(),
                Status: a.status,
                "Resume Title": resume.title || "",
                "Resume Summary": resume.summary || "",
                Skills: (resume.skills || []).join(", "),
                Tools: (resume.tools || []).join(", "),
                Experience: flattenExperience(resume.experience),
                Education: flattenEducation(resume.education),
                Certifications: flattenCertifications(resume.certifications),
                Awards: (resume.awards || []).join(", "),
            };
        });

        const headers = Object.keys(
            rows[0] || {
                Applicant: "",
                Email: "",
                Phone: "",
                "Job Title": "",
                Company: "",
                "Applied Date": "",
                Status: "",
                "Resume Title": "",
                "Resume Summary": "",
                Skills: "",
                Tools: "",
                Experience: "",
                Education: "",
                Certifications: "",
                Awards: "",
            }
        );
        const csv = [
            headers.join(","),
            ...rows.map((r: any) => headers.map((h) => `"${String(r[h]).replace(/"/g, '""')}"`).join(",")),
        ].join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "applications.csv";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <button
            onClick={onExport}
            className="flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
        >
            <Download size={16} />
            Export CSV
        </button>
    );
}
