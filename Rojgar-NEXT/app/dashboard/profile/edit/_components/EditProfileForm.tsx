"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera } from "lucide-react";
import { updateProfile } from "@/lib/api/user-actions";
import UserAvatar from "@/app/_components/UserAvatar";

export default function EditProfileForm({ user }: { user: any }) {
    const router = useRouter();
    const [firstName, setFirstName] = useState(user.firstName || "");
    const [lastName, setLastName] = useState(user.lastName || "");
    const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || "");
    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const displayName = [firstName, lastName].filter(Boolean).join(" ") || user.username;

    const onPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) {
            setPhotoFile(null);
            setPhotoPreview(null);
            return;
        }
        setPhotoFile(file);
        setPhotoPreview(URL.createObjectURL(file));
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        try {
            const form = new FormData();
            form.set("firstName", firstName);
            form.set("lastName", lastName);
            form.set("phoneNumber", phoneNumber);
            if (photoFile) {
                form.set("profileImage", photoFile);
            }
            await updateProfile(form);
            router.push("/dashboard/profile");
            router.refresh();
        } catch (err: any) {
            setError(err?.message || "Failed to update your profile. Please try again.");
            setSubmitting(false);
        }
    };

    return (
        <div className="mx-auto max-w-2xl">
            <h1 className="text-2xl font-bold text-ink">Edit Profile</h1>
            <p className="mt-1 text-sm text-body">Update your basic contact details.</p>

            <form onSubmit={onSubmit} className="mt-6 rounded-2xl border border-border bg-surface p-7">
                {error && (
                    <p className="mb-5 rounded-lg bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                        {error}
                    </p>
                )}

                <div className="mb-6 flex items-center gap-4">
                    {photoPreview ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={photoPreview}
                            alt="Profile preview"
                            className="h-20 w-20 shrink-0 rounded-full object-cover"
                        />
                    ) : (
                        <UserAvatar
                            imageUrl={user.imageUrl}
                            name={displayName}
                            className="h-20 w-20 rounded-full text-2xl"
                        />
                    )}
                    <div>
                        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-canvas px-4 text-sm font-semibold text-ink hover:bg-canvas-strong">
                            <Camera size={16} />
                            Change Photo
                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/jpg,image/webp"
                                onChange={onPhotoChange}
                                className="hidden"
                            />
                        </label>
                        <p className="mt-1 text-xs text-muted">PNG, JPG or WEBP. Up to 5MB.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            First Name
                        </label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none transition-colors focus:border-brand"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            Last Name
                        </label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none transition-colors focus:border-brand"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            Email
                        </label>
                        <input
                            type="email"
                            value={user.email || ""}
                            disabled
                            className="h-12 w-full rounded-lg border border-border bg-canvas px-4 text-sm text-muted outline-none"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            Phone Number
                        </label>
                        <input
                            type="text"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="+1 (555) 000-0000"
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 h-12 w-full rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60 sm:w-auto sm:px-8"
                >
                    {submitting ? "Saving..." : "Save Changes"}
                </button>
            </form>
        </div>
    );
}
