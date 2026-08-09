"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, GraduationCap, X, Check } from "lucide-react";
import { updateProfile, updateResume } from "@/lib/api/user-actions";

type StepId = 1 | 2 | 3;

const steps: { id: StepId; label: string }[] = [
    { id: 1, label: "Personal" },
    { id: 2, label: "Experience" },
    { id: 3, label: "Education" },
];

export default function ProfileEditForm({ user }: { user: any }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const nextPath = searchParams.get("next");
    const resume = user.resume || {};
    const firstExperience = resume.experience?.[0] || { title: "", company: "", period: "", bullets: [] };
    const firstEducation = resume.education?.[0] || { degree: "", school: "", period: "" };

    const [step, setStep] = useState<StepId>(1);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const [firstName, setFirstName] = useState(user.firstName || "");
    const [lastName, setLastName] = useState(user.lastName || "");
    const [title, setTitle] = useState(resume.title || "");
    const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || "");
    const [summary, setSummary] = useState(resume.summary || "");

    const [expTitle, setExpTitle] = useState(firstExperience.title);
    const [expCompany, setExpCompany] = useState(firstExperience.company);
    const [expPeriod, setExpPeriod] = useState(firstExperience.period);
    const [expDescription, setExpDescription] = useState(firstExperience.bullets?.[0] || "");

    const [expertise, setExpertise] = useState<string[]>(resume.skills || []);
    const [tools, setTools] = useState<string[]>(resume.tools || []);
    const [newSkill, setNewSkill] = useState("");
    const [newTool, setNewTool] = useState("");

    const [degree, setDegree] = useState(firstEducation.degree);
    const [school, setSchool] = useState(firstEducation.school);
    const [gradYear, setGradYear] = useState(firstEducation.period);

    const progress = Math.round((step / steps.length) * 100);

    const addTag = (value: string, list: string[], setList: (v: string[]) => void, clear: () => void) => {
        const trimmed = value.trim();
        if (trimmed && !list.includes(trimmed)) setList([...list, trimmed]);
        clear();
    };
    const removeTag = (list: string[], setList: (v: string[]) => void, tag: string) =>
        setList(list.filter((t) => t !== tag));

    const handleSave = async () => {
        setError(null);
        setSubmitting(true);

        try {
            await updateResume({
                title,
                summary,
                skills: expertise,
                tools,
                experience: expTitle
                    ? [
                          {
                              title: expTitle,
                              company: expCompany,
                              period: expPeriod,
                              bullets: expDescription ? [expDescription] : [],
                          },
                      ]
                    : resume.experience || [],
                education: degree
                    ? [{ degree, school, period: gradYear }]
                    : resume.education || [],
                languages: resume.languages || [],
                certifications: resume.certifications || [],
                awards: resume.awards || [],
            });
        } catch (err: any) {
            setSubmitting(false);
            setError(err?.message || "Failed to save your resume. Please try again.");
            return;
        }

        try {
            const profileForm = new FormData();
            profileForm.set("firstName", firstName);
            profileForm.set("lastName", lastName);
            profileForm.set("phoneNumber", phoneNumber);
            await updateProfile(profileForm);
        } catch (err: any) {
            // resume already saved successfully above — don't lose that just
            // because the name/phone update hit a separate problem
            setSubmitting(false);
            setError(
                (err?.message || "Failed to update your personal details.") +
                    " Your resume details were saved."
            );
            return;
        }

        router.push(nextPath || "/dashboard/profile/resume");
        router.refresh();
    };

    return (
        <div className="mx-auto max-w-3xl">
            <h1 className="text-2xl font-bold text-ink">Fill Resume Details</h1>
            <p className="mt-1 text-sm text-body">
                Complete your professional profile to start applying for roles that match your expertise.
            </p>

            {error && (
                <p className="mt-4 rounded-lg bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                    {error}
                </p>
            )}

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-4">
                    {steps.map((s, i) => (
                        <div key={s.id} className="flex items-center gap-4">
                            <button type="button" onClick={() => setStep(s.id)} className="flex items-center gap-2">
                                <span
                                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                                        s.id === step
                                            ? "bg-brand text-white"
                                            : s.id < step
                                            ? "bg-success text-white"
                                            : "bg-canvas text-muted"
                                    }`}
                                >
                                    {s.id < step ? <Check size={15} /> : s.id}
                                </span>
                                <span
                                    className={`hidden text-sm font-semibold sm:block ${
                                        s.id === step ? "text-ink" : "text-muted"
                                    }`}
                                >
                                    {s.label}
                                </span>
                            </button>
                            {i < steps.length - 1 && <span className="h-px w-8 bg-border sm:w-14" />}
                        </div>
                    ))}
                </div>
                <span className="text-sm font-semibold text-ink">{progress}% Completed</span>
            </div>

            {step === 1 && (
                <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
                    <h2 className="mb-5 text-lg font-bold text-ink">Personal Information</h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Field label="First Name" value={firstName} onChange={setFirstName} />
                        <Field label="Last Name" value={lastName} onChange={setLastName} />
                        <Field label="Professional Title" value={title} onChange={setTitle} placeholder="Senior Product Designer" />
                        <Field label="Phone Number" value={phoneNumber} onChange={setPhoneNumber} />
                    </div>
                    <div className="mt-5">
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            Professional Summary
                        </label>
                        <textarea
                            rows={4}
                            value={summary}
                            onChange={(e) => setSummary(e.target.value)}
                            className="w-full rounded-lg border border-border bg-surface-soft px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
                        />
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
                    <h2 className="mb-5 text-lg font-bold text-ink">Work Experience</h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Field label="Job Title" value={expTitle} onChange={setExpTitle} />
                        <Field label="Company" value={expCompany} onChange={setExpCompany} />
                    </div>
                    <div className="mt-5">
                        <Field label="Period" value={expPeriod} onChange={setExpPeriod} placeholder="Jan 2021 — Present" />
                    </div>
                    <div className="mt-5">
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            Description
                        </label>
                        <textarea
                            rows={3}
                            value={expDescription}
                            onChange={(e) => setExpDescription(e.target.value)}
                            className="w-full rounded-lg border border-border bg-surface-soft px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
                        />
                    </div>

                    <div className="mt-6 border-t border-border pt-6">
                        <h3 className="mb-4 text-base font-bold text-ink">Skills &amp; Tools</h3>
                        <TagField
                            label="Expertise Areas"
                            tags={expertise}
                            tone="brand"
                            value={newSkill}
                            onValueChange={setNewSkill}
                            onAdd={() => addTag(newSkill, expertise, setExpertise, () => setNewSkill(""))}
                            onRemove={(tag) => removeTag(expertise, setExpertise, tag)}
                        />
                        <TagField
                            label="Software & Tools"
                            tags={tools}
                            tone="warm"
                            value={newTool}
                            onValueChange={setNewTool}
                            onAdd={() => addTag(newTool, tools, setTools, () => setNewTool(""))}
                            onRemove={(tag) => removeTag(tools, setTools, tag)}
                        />
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-ink">Education</h2>
                        <GraduationCap size={18} className="text-muted" />
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Field label="Degree" value={degree} onChange={setDegree} />
                        <Field label="Institution" value={school} onChange={setSchool} />
                        <Field label="Graduation Year" value={gradYear} onChange={setGradYear} />
                    </div>
                </div>
            )}

            <div className="mt-6 flex items-center justify-between">
                <span />
                <div className="flex gap-3">
                    <button
                        type="button"
                        disabled={step === 1}
                        onClick={() => setStep((s) => (s - 1) as StepId)}
                        className="h-11 rounded-lg border border-border bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:bg-canvas disabled:opacity-40"
                    >
                        Previous
                    </button>
                    <button
                        type="button"
                        disabled={submitting}
                        onClick={() => (step < 3 ? setStep((s) => (s + 1) as StepId) : handleSave())}
                        className="h-11 rounded-lg bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
                    >
                        {step < 3 ? "Continue" : submitting ? "Saving..." : "Update Resume"}
                    </button>
                </div>
            </div>
        </div>
    );
}

function Field({
    label,
    value,
    onChange,
    placeholder,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
}) {
    return (
        <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">{label}</label>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
        </div>
    );
}

function TagField({
    label,
    tags,
    tone,
    value,
    onValueChange,
    onAdd,
    onRemove,
}: {
    label: string;
    tags: string[];
    tone: "brand" | "warm";
    value: string;
    onValueChange: (v: string) => void;
    onAdd: () => void;
    onRemove: (tag: string) => void;
}) {
    const toneClass = tone === "brand" ? "bg-success/10 text-success" : "bg-warning/10 text-warning";

    return (
        <div className="mb-4">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">{label}</label>
            <div className="flex flex-wrap items-center gap-2">
                {tags.map((tag) => (
                    <span
                        key={tag}
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${toneClass}`}
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => onRemove(tag)}
                            aria-label={`Remove ${tag}`}
                            className="opacity-70 hover:opacity-100"
                        >
                            <X size={12} />
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onValueChange(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            onAdd();
                        }
                    }}
                    placeholder={`Add ${tone === "brand" ? "skill" : "tool"}...`}
                    className="h-8 w-36 rounded-full border border-dashed border-border-strong bg-transparent px-3 text-xs outline-none focus:border-brand"
                />
                <button
                    type="button"
                    onClick={onAdd}
                    className="flex items-center gap-1 rounded-full border border-dashed border-border-strong px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
                >
                    <Plus size={12} />
                    Add
                </button>
            </div>
        </div>
    );
}
