import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Logo from "@/app/_components/Logo";

// Shared auth shell — light, centered card on a soft brand wash,
// with a slim top bar carrying the logo and a way back home.
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas-wash">
      <header className="flex items-center justify-between px-6 py-5 lg:px-10">
        <Logo />
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm font-medium text-body transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-10">
        {children}
      </main>
    </div>
  );
}
