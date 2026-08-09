// app/(auth)/login/page.tsx
"use client";

import { Suspense } from "react";
import LoginForm from "@/app/(auth)/_components/LoginForm";

export default function Page() {
    return (
        <div className="w-full max-w-md">
            <Suspense fallback={null}>
                <LoginForm />
            </Suspense>
        </div>
    );
}