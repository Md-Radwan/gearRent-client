"use client"

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Manrope } from "next/font/google";


const manrope = Manrope({ subsets: ['latin'] })

const steps = [
  {
    number: 1,
    title: "Browse Equipment",
    description:
      "Search verified machinery, compare real telematics and power specs, and verify local site dispatch availability.",
    highlight: false,
  },
  {
    number: 2,
    title: "Book Your Dates",
    description:
      "Select timeline, configure included $2M liability coverage, and safely fund the rental through bank-grade escrow.",
    highlight: true,
  },
  {
    number: 3,
    title: "Receive & Operate",
    description:
      "Receive scheduled low-boy jobsite dispatch or pick up at regional depots with instant digital check-in.",
    highlight: false,
  },
]

export function HowItWorks() {
  return (
    <section className="w-full bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-green-700">
            Frictionless Workflow
          </p>
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-foreground ${manrope.className}`}>
            How GearRent Works
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Simple, verified three-step reservation and dispatch engine.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step) => (
            <Card
              key={step.number}
              className="border-border/60 shadow-sm hover:shadow-md transition-shadow bg-background"
            >
              <CardContent className="flex flex-col items-center text-center p-8 space-y-4">
                {/* Number Circle */}
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white ${
                    step.highlight ? "bg-green-700" : "bg-foreground"
                  }`}
                >
                  {step.number}
                </div>

                <h3 className={`text-xl font-bold text-foreground ${manrope.className}`}>
                  {step.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
