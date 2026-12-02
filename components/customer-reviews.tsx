"use client"

import { Star } from "lucide-react"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Manrope } from "next/font/google";


const manrope = Manrope({ subsets: ['latin'] })

const reviews = [
  {
    rating: 5,
    quote:
      "The CAT 320 for our Mueller commercial foundation was on-site at 06:30 sharp with full telematics inspection. Saved 3 days on critical path.",
    name: "Marcus Vance",
    role: "General Superintendent, Vance Civil",
  },
  {
    rating: 5,
    quote:
      "Booking an entire cinema camera and lighting package with verified insurance paperwork took less than 15 minutes. Unbeatable workflow.",
    name: "Sarah Lin",
    role: "Exec Producer, Horizon Motion Pictures",
  },
  {
    rating: 5,
    quote:
      "Found a backup John Deere 5075E within an hour during peak harvest. Fast escrow release and fully dependable.",
    name: "Dale Holloway",
    role: "Owner, Holloway Ag Contractors",
  },
  {
    rating: 5,
    quote:
      "The Cummins 150kW generator was fully serviced, fueled, and ran uninterrupted for two weeks straight on our hospital backup drill.",
    name: "Roberto Gomez",
    role: "Lead Electrician, Prime Power Systems",
  },
]

export function CustomerReviews() {
  return (
    <section className="w-full bg-indigo-50/70">
      <div className="mx-auto container px-6 py-16 md:py-24 md:px-0">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-green-700">
            Customer Stories
          </p>
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-foreground ${manrope.className}`}>
            Trusted on Real Job Sites Daily
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
            See how trade professionals and creators rely on GearRent to hit
            deadlines.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="border-border/60 shadow-sm hover:shadow-md transition-shadow bg-background"
            >
              <CardContent className="flex flex-col p-6 space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-500 fill-current"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  &ldquo;{review.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="space-y-1 pt-2">
                  <p className={`font-bold text-foreground ${manrope.className}`}>{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
