// app/(auth)/register/page.tsx
"use client";

import RegisterForm from "@/app/(auth)/_components/RegisterForm";
export default function RegisterPage() {
    return (
        <div className="w-full max-w-md">
            <RegisterForm />
        </div>
    );
}