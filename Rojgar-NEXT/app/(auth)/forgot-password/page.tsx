// app/(auth)/forgot-password/page.tsx
"use client";

import ForgotPasswordForm from "@/app/(auth)/forgot-password/_components/ForgotPasswordForm";

export default function Page() {
    return (
        <div className="w-full max-w-md">
            <ForgotPasswordForm />
        </div>
    );
}
