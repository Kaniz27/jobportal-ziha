import Link from "next/link";
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Find Jobs", href: "/jobs" },
  { name: "Companies", href: "/companies" },
  { name: "Candidates", href: "/candidates" },
  { name: "Blog", href: "/blog" },
];

const popularJobs = [
  { name: "Design Jobs", href: "/jobs/design" },
  { name: "Developer Jobs", href: "/jobs/developer" },
  { name: "Marketing Jobs", href: "/jobs/marketing" },
  { name: "Remote Jobs", href: "/jobs/remote" },
  { name: "Part-Time Jobs", href: "/jobs/part-time" },
];

const supportLinks = [
  { name: "Help Center", href: "/help-center" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Contact Us", href: "/contact" },
  { name: "FAQs", href: "/faqs" },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden">
      {/* top wave */}
      <div className="absolute inset-x-0 top-0 z-0">
        <svg
          viewBox="0 0 1440 180"
          className="h-[110px] w-full md:h-[135px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 78C480 76 600 92 720 98C840 104 960 100 1080 88C1200 76 1320 56 1380 46L1440 36V0H0Z"
            className="fill-secondary"
          />
          <path
            d="M0 145L60 138C120 131 240 117 360 108C480 99 600 95 720 101C840 107 960 123 1080 122C1200 121 1320 103 1380 94L1440 85V180H0Z"
            className="fill-[color:color-mix(in_oklab,var(--primary)_12%,white)]"
          />
        </svg>
      </div>

      {/* main */}
      <div className="relative z-10 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--secondary)_58%,white)_0%,color-mix(in_oklab,var(--primary)_10%,white)_100%)] pt-24">
        <div className="pointer-events-none absolute left-[-100px] top-[120px] h-[260px] w-[260px] rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-80px] right-[-80px] h-[240px] w-[240px] rounded-full bg-secondary/70 blur-3xl" />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* top card */}
          <div className="glass glass-shadow glass-border mb-14 rounded-[28px] px-6 py-8 md:px-10 md:py-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
              <div>
                <span className="inline-flex rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Job Portal
                </span>

                <h2 className="mt-4 max-w-[560px] text-2xl font-extrabold leading-tight text-foreground md:text-4xl">
                  Find your next opportunity and build your career with confidence.
                </h2>

                <p className="mt-4 max-w-[560px] text-sm leading-6 text-muted-foreground md:text-base">
                  Explore top jobs, connect with trusted employers, and stay updated
                  with the latest openings from your favorite industries.
                </p>
              </div>

              <div className="rounded-[24px] bg-white/70 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.06)] backdrop-blur-md">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                    <Send className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      Subscribe for Job Alerts
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Get new jobs directly in your inbox.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="h-12 w-full rounded-full border border-border bg-background px-5 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary"
                  />
                  <button className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_rgba(255,107,26,0.22)] transition-all duration-300 hover:bg-accent">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* links */}
          <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
            {/* brand */}
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_10px_24px_rgba(255,107,26,0.22)]">
                  <BriefcaseBusiness className="h-5 w-5" />
                </div>

                <div className="leading-none">
                  <h3 className="text-xl font-extrabold tracking-tight text-foreground">
                    JobNest
                  </h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    Smart Job Portal
                  </p>
                </div>
              </Link>

              <p className="mt-5 max-w-[300px] text-sm leading-6 text-muted-foreground">
                A modern job portal for job seekers and employers. Search jobs,
                explore companies, and move your career forward.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  <span>Dhaka, Bangladesh</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Phone className="mt-0.5 h-4 w-4 text-primary" />
                  <span>+880 1234-567890</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Mail className="mt-0.5 h-4 w-4 text-primary" />
                  <span>support@jobnest.com</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/70 text-sm font-bold text-foreground/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary hover:text-primary-foreground">
                  Fb
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/70 text-sm font-bold text-foreground/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary hover:text-primary-foreground">
                  Ig
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/70 text-sm font-bold text-foreground/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary hover:text-primary-foreground">
                  In
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/70 text-sm font-bold text-foreground/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary hover:text-primary-foreground">
                  X
                </div>
              </div>
            </div>

            {/* quick links */}
            <div>
              <h4 className="text-lg font-bold text-foreground">Quick Links</h4>
              <ul className="mt-5 space-y-3">
                {quickLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* jobs */}
            <div>
              <h4 className="text-lg font-bold text-foreground">Popular Jobs</h4>
              <ul className="mt-5 space-y-3">
                {popularJobs.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* support */}
            <div>
              <h4 className="text-lg font-bold text-foreground">Support</h4>
              <ul className="mt-5 space-y-3">
                {supportLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* bottom */}
          <div className="border-t border-border/70 py-6">
            <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <p className="text-sm text-muted-foreground">
                © 2026 JobNest. All rights reserved.
              </p>

              <div className="flex items-center gap-5">
                <Link
                  href="/privacy-policy"
                  className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                >
                  Privacy
                </Link>
                <Link
                  href="/terms"
                  className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                >
                  Terms
                </Link>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}