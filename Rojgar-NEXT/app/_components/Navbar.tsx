// app/_components/Navbar.tsx
// Top nav for the public job-board pages. Shows guest CTAs (Login/Register)
// when there is no signed-in user, otherwise the in-app action set.

"use client";

import Link from "next/link";
import { Bell, Settings } from "lucide-react";
import Logo from "./Logo";

type NavUser = {
  firstName?: string;
  username?: string;
  email?: string;
} | null;

export default function Navbar({ user = null }: { user?: NavUser }) {
  const initial =
    (user?.firstName || user?.username || user?.email || "U")
      .charAt(0)
      .toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-10">
          <Logo href={user ? "/dashboard" : "/"} />
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-body transition-colors hover:bg-surface-soft hover:text-ink sm:flex"
            >
              <Bell size={18} />
            </button>
            <button
              type="button"
              aria-label="Settings"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-body transition-colors hover:bg-surface-soft hover:text-ink sm:flex"
            >
              <Settings size={18} />
            </button>
            <Link
              href="/dashboard"
              aria-label="Your profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-canvas-strong text-sm font-semibold text-brand"
            >
              {initial}
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden text-sm font-medium text-body transition-colors hover:text-ink sm:block"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="flex h-10 items-center rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              Sign up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
