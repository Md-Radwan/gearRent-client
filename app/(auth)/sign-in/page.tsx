"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ChevronLeft,
  Quote,
} from "lucide-react"

const SignInPage = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: integrate Better Auth sign-in later
    console.log("Sign In form data:", formData)
    router.push("/")
  }

  return (
    <div className="flex min-h-svh">
      {/* Left Panel - Dark */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white p-8 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.3),transparent_50%)]" />
        </div>

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Marketplace
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full bg-green-500/20 backdrop-blur-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Fleet Telemetry Live
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <div className="space-y-6">
            {/* Rating badge */}
            <div className="inline-flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-sm px-5 py-2.5 border border-white/20">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium text-white/90">
                Trusted by 14,000+ Contractors
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-serif font-bold leading-tight">
              Welcome Back to
              <br />
              GearRent
            </h1>

            <p className="text-lg text-white/70 max-w-md leading-relaxed">
              Find and rent heavy earthmoving machinery, job-site power, and
              commercial logistics tools whenever duty calls.
            </p>

            {/* Feature chips */}
            <div className="flex flex-wrap gap-3 pt-4">
              <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 backdrop-blur-sm px-4 py-3 border border-white/20">
                <svg className="w-5 h-5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-sm font-medium">100-pt certified machinery</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 backdrop-blur-sm px-4 py-3 border border-white/20">
                <svg className="w-5 h-5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-sm font-medium">Zero-deposit escrow hold</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 backdrop-blur-sm px-4 py-3 border border-white/20">
                <svg className="w-5 h-5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-sm font-medium">Instant site telemetry</span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 space-y-4">
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
            <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center mb-4">
              <Quote className="w-5 h-5 text-teal-400" />
            </div>
            <p className="text-white/80 italic leading-relaxed">
              &ldquo;GearRent keeps our 6 active job sites running with zero
              downtime. Excavator dispatch inside 2 hours.&rdquo;
            </p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="font-semibold text-white">Marcus Vance</p>
              <p className="text-sm text-white/60">
                Vance Civil Infrastructure Group
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-6 text-xs text-white/50 pt-8 border-t border-white/10">
          <span>© 2025 GearRent Inc. Enterprise Platform</span>
          <span>Safety Code ISO-9001</span>
          <span>Privacy &amp; Escrow</span>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-muted/30">
        <div className="w-full max-w-lg">
          <div className="bg-background rounded-2xl shadow-xl border border-border p-8 space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-foreground">Sign In</h1>
              <p className="text-muted-foreground">
                Access your industrial machinery rentals, job-site schedules, and
                billing statements.
              </p>
            </div>

            {/* Google button */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 rounded-lg bg-muted border border-input px-6 py-3.5 text-sm font-medium text-foreground hover:bg-muted/80 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-3 text-muted-foreground font-medium">
                  Or use company credentials
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Work or Personal Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted border border-input text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-12 py-3 rounded-lg bg-muted border border-input text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-slate-900 text-white px-6 py-3.5 text-sm font-semibold hover:bg-slate-800 transition-colors"
              >
                Sign In to GearRent
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Toggle to Sign Up */}
          <div className="mt-6 rounded-2xl bg-muted border border-border p-5 text-center">
            <p className="text-sm text-muted-foreground">
              New to commercial equipment dispatch?{" "}
              <Link
                href="/register"
                className="font-semibold text-green-700 hover:text-green-800 underline-offset-2 hover:underline"
              >
                Create contractor account →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignInPage;