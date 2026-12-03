
import Link from "next/link"
import {
  ChevronLeft,
  Quote,
} from "lucide-react"
import { Suspense } from "react"
import { LogInForm } from "./login-form"


export default function LoginPage() {
  return (
    <div className="flex min-h-svh">
      {/* Left Panel - Dark */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-8 text-white lg:flex">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.3),transparent_50%)]" />
        </div>

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Marketplace
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full bg-green-500/20 px-4 py-2 text-xs font-semibold tracking-wider text-green-400 uppercase backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Fleet Telemetry Live
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-1 flex-col justify-center py-12">
          <div className="space-y-6">
            {/* Rating badge */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 backdrop-blur-sm">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 fill-current text-amber-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium text-white/90">
                Trusted by 14,000+ Contractors
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-serif text-5xl leading-tight font-bold">
              Welcome Back to
              <br />
              GearRent
            </h1>

            <p className="max-w-md text-lg leading-relaxed text-white/70">
              Find and rent heavy earthmoving machinery, job-site power, and
              commercial logistics tools whenever duty calls.
            </p>

            {/* Feature chips */}
            <div className="flex flex-wrap gap-3 pt-4">
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <svg
                  className="h-5 w-5 text-teal-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span className="text-sm font-medium">
                  100-pt certified machinery
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <svg
                  className="h-5 w-5 text-teal-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <span className="text-sm font-medium">
                  Zero-deposit escrow hold
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <svg
                  className="h-5 w-5 text-teal-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span className="text-sm font-medium">
                  Instant site telemetry
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 space-y-4">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/20">
              <Quote className="h-5 w-5 text-teal-400" />
            </div>
            <p className="leading-relaxed text-white/80 italic">
              &ldquo;GearRent keeps our 6 active job sites running with zero
              downtime. Excavator dispatch inside 2 hours.&rdquo;
            </p>
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="font-semibold text-white">Marcus Vance</p>
              <p className="text-sm text-white/60">
                Vance Civil Infrastructure Group
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-6 border-t border-white/10 pt-8 text-xs text-white/50">
          <span>© 2025 GearRent Inc. Enterprise Platform</span>
          <span>Safety Code ISO-9001</span>
          <span>Privacy &amp; Escrow</span>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex flex-1 items-center justify-center bg-muted/30 p-6">
        <div className="w-full max-w-lg">
          <div className="space-y-6 rounded-2xl border border-border bg-background p-8 shadow-xl">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-foreground">Sign In</h1>
              <p className="text-muted-foreground">
                Access your industrial machinery rentals, job-site schedules,
                and billing statements.
              </p>
            </div>

            {/* Form */}
            <Suspense>
              <LogInForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
