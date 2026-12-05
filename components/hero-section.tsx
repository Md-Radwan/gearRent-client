"use client"

import Image from "next/image";
import { ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

import heroImage from "@/app/images/homepage-hero-img.png";
import { Manrope } from "next/font/google";


const manrope = Manrope({ subsets: ['latin'] })

export function HeroSection() {
  return (
    <section className="w-full bg-muted/30">
      <div className="mx-auto container px-4 md:px-0 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold tracking-wide text-foreground shadow-sm">
              <span className="w-2 h-2 rounded-full bg-green-600" />
              YOUR TRUSTED RENTAL MARKETPLACE
              <ShieldCheck className="w-4 h-4 text-green-600" />
            </div>

            {/* Heading */}
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] ${manrope.className}`}>
              <span className="text-foreground">
                Rent the Right Equipment for{" "}
              </span>
              <span className="text-green-700">Every Project.</span>
            </h1>

            {/* Paragraph */}
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              GearRent connects verified equipment owners with businesses,
              contractors, and creators. Access high-grade commercial tools,
              heavy machinery, and production gear with zero-deposit escrow
              protection and guaranteed dispatch.
            </p>

            {/* Button */}
            <Link
              href="/equipments"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-7 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-green-800 transition-colors"
            >
              Explore Equipment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Image */}
          <div className="relative">
            <Image
              src={heroImage}
              alt="Construction site with CAT equipment and building under construction"
              className="rounded-2xl shadow-lg border border-border/50 object-cover w-full h-auto"
              width={900}
              height={600}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
