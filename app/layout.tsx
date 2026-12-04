import { Inter } from "next/font/google"

import "./globals.css"
import { Navbar } from "@/components/navbar"
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import type { Metadata } from "next"


const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: "GearRent — Book Equipment",
    description: "Find and book the best equipment for your needs with GearRent. Our platform offers a wide selection of high-quality gear for rent, making it easy to find the perfect fit for your next adventure.", 
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", inter.className)}
    >
      <body>
        <Navbar />
        <main>{children}</main>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  )
}
