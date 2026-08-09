// app/(auth)/reset-password/page.tsx
"use client";

import { Suspense } from "react";
import ResetPasswordForm from "@/app/(auth)/reset-password/_components/ResetPasswordForm";

export default function Page() {
    return (
        <div className="w-full max-w-md">
            <Suspense fallback={null}>
                <ResetPasswordForm />
            </Suspense>
        </div>
    );
}
