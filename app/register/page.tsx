"use client"

import { GoogleButton } from "@/components/google-button"
import { signUp } from "@/lib/auth-client"
import { uploadImage } from "@/lib/imgbb"
import { ChevronLeft, ClipboardCheck, Radio, Shield, User } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"


// HELPER: /[A-Z]/ = অন্তত একটা বড় হাতের,  /[a-z]/ = ছোট হাতের। ঠিক থাকলে খালি string
// কমপক্ষে ৬ অক্ষর, একটা বড় হাতের ও একটা ছোট হাতের অক্ষর
const passwordError = (password: string) => {

  if (password.length < 6) return "Password must be at least 6 characters"
  if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter"
  if (!/[a-z]/.test(password)) return "Add at least one lowercase letter"
  return ""
}

export default function RegisterPage() {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const password = String(data.get("password"))
    const invalid = passwordError(password)
    setError(invalid)
    if (invalid) return

    setLoading(true)
    try {
      const file = data.get("photo") as File
      const image = file.size ? await uploadImage(file) : undefined
      const { error } = await signUp.email({
        name: String(data.get("name")),
        email: String(data.get("email")),
        password,
        image,
        role: String(data.get("role")), // server hook "admin" আটকাবে
      })
      if (error) throw new Error(error.message)
      toast.success("Account created")
      window.location.assign("/dashboard") // redirect to equipment page after successful registration
    } catch (err) {
      setLoading(false)
      toast.error((err as Error).message || "Sign up failed")
    }
  }

  return (
    <div className="flex min-h-svh">
      {/* Left Panel - Dark */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-8 text-white lg:flex">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.3),transparent_50%)]" />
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
            Fleet Verified 2025
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-1 flex-col justify-center py-12">
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/20 px-4 py-2 text-xs font-semibold tracking-wider text-green-400 uppercase backdrop-blur-sm">
              <Shield className="h-4 w-4" />
              Join 14,000+ Equipment Operators &amp; Hosts
            </div>

            {/* Heading */}
            <h1 className="font-serif text-5xl leading-tight font-bold">
              Rent &amp; Monetize
              <br />
              <span className="text-green-400">Commercial Equipment</span>
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-white/70">
              Whether you need high-capacity excavators for commercial
              earthmoving or want to monetize idle fleet assets with $2M
              liability protection, GearRent is your trusted infrastructure
              engine.
            </p>
          </div>
        </div>

        {/* Feature cards */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-start gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/20">
              <Shield className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white">
                Instant Escrow Protection
              </h3>
              <p className="text-sm leading-relaxed text-white/60">
                Contractor payments remain securely held until on-site machinery
                sign-off &amp; hours log.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/20">
              <ClipboardCheck className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white">
                100-Point Depot Inspection
              </h3>
              <p className="text-sm leading-relaxed text-white/60">
                Every track loader and telehandler is certified pre-rental by
                OSHA safety auditors.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/20">
              <Radio className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white">
                Telematics &amp; Live Tracking
              </h3>
              <p className="text-sm leading-relaxed text-white/60">
                GPS geofencing, remote hour-meter logging, and automated fuel
                level reconciliation.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 space-y-4 pt-4">
          <div className="flex items-start gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-teal-500/30">
              <div className="h-full w-full bg-gradient-to-br from-teal-400 to-cyan-500" />
            </div>
            <div>
              <p className="text-sm leading-relaxed text-white/80 italic">
                &ldquo;Saved over 3 days on critical path for our Austin highway
                expansion project.&rdquo;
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

      <div className="flex flex-1 items-center justify-center overflow-y-auto bg-muted/30 p-6">
        <div className="w-full max-w-lg">
          <div className="space-y-6 rounded-2xl border border-border bg-background p-8 shadow-xl">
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
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 p-6"
            >
              <label>
                <span className="label">Full name</span>
                <input className="input" name="name" required />
              </label>
              <label>
                <span className="label">Email</span>
                <input className="input" type="email" name="email" required />
              </label>
              <label>
                <span className="label">Password</span>
                <input
                  className="input"
                  type="password"
                  name="password"
                  required
                />
                {error ? (
                  <span className="text-sm text-red-600">{error}</span>
                ) : null}
              </label>
              <label>
                <span className="label">Profile photo (optional)</span>
                <input
                  className="input"
                  type="file"
                  name="photo"
                  accept="image/*"
                />
              </label>


                {/* Role selector */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Select Account Role
                </label>
              <fieldset>
                <label className="mr-6">
                  <input
                    type="radio"
                    name="role"
                    value="customer"
                    defaultChecked
                  />{" "}
                  Customer
                </label>
                <label>
                  <input type="radio" name="role" value="owner" /> Owner
                </label>
              </fieldset>
              </div>



              <button className="btn-primary" disabled={loading}>
                {loading ? "Creating..." : "Sign Up"}
              </button>
              <GoogleButton />
              <p className="text-center text-sm">
                Have an account?{" "}
                <Link
                  className="font-semibold text-emerald-700"
                  href="/login"
                >
                  Sign in
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
