"use client";

import Link from "next/link";
import { BriefcaseBusiness, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Find Jobs", href: "/jobs" },
  { name: "Employers", href: "/employers" },
  { name: "Candidates", href: "/candidates" },
  { name: "Blog", href: "/blog" },
  { name: "Pages", href: "/pages", hasDropdown: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[999] w-full">
      <div className="mx-auto max-w-[1280px] px-4 pt-4 sm:px-6 lg:px-8">
        <nav className="glass glass-shadow glass-border rounded-2xl">
          <div className="flex h-[76px] items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>

              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-foreground">
                  JobNest
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  Find your dream job
                </span>
              </div>
            </Link>

            {/* desktop nav */}
            <div className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-[15px] font-semibold text-foreground/85 transition-colors duration-300 hover:text-primary"
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && (
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                  )}
                </Link>
              ))}
            </div>

            {/* right buttons */}
            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-white/50 px-5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/40 hover:text-primary"
              >
                Sign In
              </Link>

              <Link
                href="/post-job"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_rgba(255,107,26,0.22)] transition-all duration-300 hover:bg-accent"
              >
                Post A Job
              </Link>
            </div>

            {/* mobile button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white/50 text-foreground transition-colors hover:text-primary lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* mobile menu */}
          {mobileOpen && (
            <div className="border-t border-border/70 px-4 py-4 lg:hidden">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-foreground/85 transition-colors duration-300 hover:bg-secondary hover:text-primary"
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && <ChevronDown className="h-4 w-4" />}
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-white/60 px-5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/40 hover:text-primary"
                >
                  Sign In
                </Link>

                <Link
                  href="/post-job"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-accent"
                >
                  Post A Job
                </Link>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}