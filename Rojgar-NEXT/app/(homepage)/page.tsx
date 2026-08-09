"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Search,
  MapPin,
  Laptop2,
  Palette,
  LineChart,
  Megaphone,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import heroImage from "@/public/img.jpg";

const categories = [
  { icon: Laptop2, label: "Tech", openings: "1,240 Openings" },
  { icon: Palette, label: "Design", openings: "842 Openings" },
  { icon: LineChart, label: "Finance", openings: "531 Openings" },
  { icon: Megaphone, label: "Marketing", openings: "674 Openings" },
  { icon: HeartPulse, label: "Health", openings: "219 Openings" },
];

const jobs = [
  {
    title: "Senior Product Designer",
    company: "Global Tech Solutions Inc.",
    location: "New York, NY",
    pay: "$120k – $160k",
    type: "Full-time",
  },
  {
    title: "Marketing Strategist",
    company: "Velvet Creative Agency",
    location: "Worldwide",
    pay: "$90k – $130k",
    type: "Remote",
  },
  {
    title: "Lead DevOps Engineer",
    company: "CloudCore Systems",
    location: "San Francisco, CA",
    pay: "$180k – $240k",
    type: "Full-time",
  },
];

const stats = [
  { value: "500k+", label: "Active Users" },
  { value: "12k+", label: "Partner Companies" },
  { value: "1.5M", label: "Successful Hires" },
  { value: "98%", label: "Satisfaction Rate" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[1.5px] text-accent">
            Premium Career Platform
          </p>
          <h1 className="text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Find Your Dream Job Easily
          </h1>
          <p className="mt-5 max-w-md text-base text-body">
            Connecting ambitious professionals with the world&apos;s most
            innovative companies. Your next career milestone starts with a
            single search.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex flex-col gap-3 rounded-xl border border-border bg-surface p-3 shadow-sm sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2 px-2">
              <Search size={18} className="text-muted" />
              <input
                type="text"
                placeholder="Job title or keyword"
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted outline-none"
              />
            </div>
            <div className="hidden h-6 w-px bg-border sm:block" />
            <div className="flex flex-1 items-center gap-2 px-2">
              <MapPin size={18} className="text-muted" />
              <input
                type="text"
                placeholder="City or remote"
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted outline-none"
              />
            </div>
            <button
              type="submit"
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              <Search size={16} />
              Search Jobs
            </button>
          </form>

          <p className="mt-4 text-sm text-muted">
            Popular:{" "}
            <Link href="/jobs?q=product-designer" className="text-brand hover:underline">
              Product Designer
            </Link>
            ,{" "}
            <Link href="/jobs?q=fullstack-dev" className="text-brand hover:underline">
              Fullstack Dev
            </Link>
            ,{" "}
            <Link href="/jobs?q=marketing-manager" className="text-brand hover:underline">
              Marketing Manager
            </Link>
          </p>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={heroImage}
              alt="Modern office workspace"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-4 shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas-strong text-brand">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-base font-bold text-ink">12k+</p>
              <p className="text-xs text-muted">Verified Company Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="bg-surface-soft px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-muted">
              Featured Categories
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink">
              Browse jobs across diverse professional domains
            </h2>
          </div>
          <Link
            href="/jobs"
            className="hidden text-sm font-semibold text-brand hover:underline sm:block"
          >
            View All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map(({ icon: Icon, label, openings }) => (
            <Link
              key={label}
              href={`/jobs?category=${label.toLowerCase()}`}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 transition-shadow hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas-strong text-brand">
                <Icon size={20} />
              </span>
              <span className="text-sm font-semibold text-ink">{label}</span>
              <span className="text-xs text-muted">{openings}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest job openings */}
      <section className="px-6 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[1.5px] text-muted">
            Latest Job Openings
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink">
            Explore high-impact roles from top companies including Google,
            Microsoft, and emerging unicorn startups.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="rounded-xl border border-border bg-surface p-5 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas-strong text-brand font-bold">
                  {job.company.charAt(0)}
                </span>
                <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                  {job.type}
                </span>
              </div>
              <h3 className="text-base font-bold text-ink">{job.title}</h3>
              <p className="mt-1 text-sm text-body">{job.company}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted">
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {job.location}
                </span>
                <span className="font-semibold text-ink">{job.pay}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/jobs"
            className="flex h-11 items-center rounded-lg border border-border bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Browse All Jobs
          </Link>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-brand px-6 py-14">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[1px] text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-2xl border border-border bg-surface p-8 shadow-sm sm:flex-row">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-canvas-strong">
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-brand">
              SJ
            </div>
          </div>
          <div>
            <p className="text-4xl font-serif leading-none text-brand">&ldquo;</p>
            <p className="mt-1 text-base text-body">
              Rojgar completely transformed my job search experience. The
              platform&apos;s intuitive design and high-quality listings
              helped me find a role that matched my skills within two weeks.
            </p>
            <p className="mt-4 text-sm font-bold text-ink">Sarah Jenkins</p>
            <p className="text-xs text-muted">Lead UI Designer at FinTech Global</p>
          </div>
        </div>
      </section>
    </>
  );
}
