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
  User,
  Image as ImageIcon,
  Shield,
  ClipboardCheck,
  Radio,
} from "lucide-react"

type Role = "customer" | "owner"

const SignUpPage = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<Role>("customer")
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    profilePhoto: "",
    password: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: integrate Better Auth sign-up later
    console.log("Sign Up form data:", { ...formData, role })
    router.push("/")
  }

  return (
    <div className="flex min-h-svh ">
      {/* Left Panel - Dark */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white p-8 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.3),transparent_50%)]" />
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
            Fleet Verified 2025
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-green-500/20 backdrop-blur-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase text-green-400 border border-green-500/30">
              <Shield className="w-4 h-4" />
              Join 14,000+ Equipment Operators &amp; Hosts
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-serif font-bold leading-tight">
              Rent &amp; Monetize
              <br />
              <span className="text-green-400">Commercial Equipment</span>
            </h1>

            <p className="text-lg text-white/70 max-w-lg leading-relaxed">
              Whether you need high-capacity excavators for commercial
              earthmoving or want to monetize idle fleet assets with $2M
              liability protection, GearRent is your trusted infrastructure
              engine.
            </p>
          </div>
        </div>

        {/* Feature cards */}
        <div className="relative z-10 space-y-4">
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">
                Instant Escrow Protection
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Contractor payments remain securely held until on-site machinery
                sign-off &amp; hours log.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">
                100-Point Depot Inspection
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Every track loader and telehandler is certified pre-rental by
                OSHA safety auditors.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
              <Radio className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">
                Telematics &amp; Live Tracking
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                GPS geofencing, remote hour-meter logging, and automated fuel
                level reconciliation.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 space-y-4 pt-4">
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-teal-500/30 shrink-0 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-teal-400 to-cyan-500" />
            </div>
            <div>
              <p className="text-white/80 italic text-sm leading-relaxed">
                &ldquo;Saved over 3 days on critical path for our Austin
                highway expansion project.&rdquo;
              </p>
              <div className="mt-2">
                <span className="font-semibold text-green-400">David K.</span>
                <span className="text-sm text-white/60">
                  {" "}
                  • Lead Civil Superintendent
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-muted/30 overflow-y-auto">
        <div className="w-full max-w-lg">
          <div className="bg-background rounded-2xl shadow-xl border border-border p-8 space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-foreground">
                Create Your Account
              </h1>
              <p className="text-muted-foreground">
                Join GearRent to book machinery or list fleet equipment in
                minutes.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role selector */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Select Account Role
                </label>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted border border-input p-1.5">
                  <button
                    type="button"
                    onClick={() => setRole("customer")}
                    className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                      role === "customer"
                        ? "bg-background text-foreground shadow-sm border border-border"
                        : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Customer
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("owner")}
                    className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                      role === "owner"
                        ? "bg-background text-foreground shadow-sm border border-border"
                        : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                    }`}
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Owner
                  </button>
                </div>
              </div>

              {/* Full Name */}
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-sm font-medium text-foreground">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="e.g. Marcus Vance"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted border border-input text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@contracting.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted border border-input text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Profile Photo URL */}
              <div className="space-y-2">
                <label htmlFor="profilePhoto" className="text-sm font-medium text-foreground">
                  Profile Photo URL (Optional)
                </label>
                <div className="relative">
                  <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="profilePhoto"
                    name="profilePhoto"
                    type="url"
                    placeholder="https://... or gravatar url"
                    value={formData.profilePhoto}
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
                    placeholder="Create a strong password"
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
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-700 text-white px-6 py-3.5 text-sm font-semibold hover:bg-green-800 transition-colors"
              >
                Create Account
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-3 text-muted-foreground font-medium">
                  Or
                </span>
              </div>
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

            {/* Toggle to Sign In */}
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-green-700 hover:text-green-800 underline-offset-2 hover:underline"
              >
                Sign in.
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage;