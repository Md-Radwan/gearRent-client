"use client"

import { Banknote, BadgeCheck, Calendar, ShieldCheck } from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Manrope } from "next/font/google";


const manrope = Manrope({ subsets: ['latin'] })

const features = [
  {
    icon: Banknote,
    title: "Affordable Rental Prices",
    description:
      "Transparent tier pricing, aggressive weekly volume discounts, and zero unexpected platform surcharges.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Equipment Hosts",
    description:
      "Every machine passes our mandatory 100-point mechanical inspection and telematics tracking checks before dispatch.",
  },
  {
    icon: Calendar,
    title: "Flexible Rental Periods",
    description:
      "Rent by an 8-hour shift, 24-hour day, full workweek, or customize enterprise multi-month project arrangements.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Escrow Payments",
    description:
      "Rental payments are safeguarded in bank-grade escrow until on-site delivery sign-off and physical walk-around approval.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="w-full bg-indigo-50/70">
      <div className="mx-auto container px-6 py-16 md:py-24 md:px-0">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-green-700">
            Enterprise Operational Standard
          </p>
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-foreground max-w-3xl ${manrope.className}`}>
            Why Contractors &amp; Creators Choose GearRent
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
            Built from the ground up for commercial reliability, rigorous
            inspection standards, and immediate job-site fulfilment.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="border-border/60 shadow-sm hover:shadow-md transition-shadow bg-background"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-green-700" />
                  </div>
                  <h3 className={`text-lg font-bold text-foreground ${manrope.className}`}>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
