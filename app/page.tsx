import { HeroSection } from "@/components/hero-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { HowItWorks } from "@/components/how-it-works"
import { CustomerReviews } from "@/components/customer-reviews"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <HeroSection />
      <WhyChooseUs />
      <HowItWorks />
      <CustomerReviews />
    </div>
  )
}
