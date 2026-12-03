"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Menu, X, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import GearRentLogo from "@/app/images/GearRentLogo.png"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const isActive = (href: string) => {
    return pathname === href
      ? " text-primary"
      : "text-muted-foreground hover:text-foreground"
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-4 md:px-0">
        {/* Logo */}
        <Link href="/">
          <Image
            src={GearRentLogo}
            alt="GearRent Logo"
            width={200}
            height={100}
            priority
            className="h-15 w-auto bg-white sm:h-20"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className={`text-[16px] font-medium transition-colors ${isActive("/")}`}
          >
            Home
          </Link>
          <Link
            href="/equipment"
            className={`text-[16px] font-medium transition-colors ${isActive("/equipment")}`}
          >
            All Equipment
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/login"
            className="text-[16px] font-medium text-muted-foreground hover:text-foreground"
          >
            Sign In
          </Link>
          <Link href="/register">
            <Button className="cursor-pointer border-transparent bg-green-600 px-5 py-5 text-[16px] font-medium text-white hover:bg-green-700">
              Sign Up
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-foreground md:hidden"
          aria-label="Open menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`transition-all duration-300 ease-in-out md:hidden ${isOpen ? "mt-0 max-h-[400px] opacity-100" : "mt-0 max-h-0 overflow-hidden opacity-0"} `}
      >
        <div className="space-y-4 border-t border-border bg-background p-6">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`block py-2 text-sm font-medium transition-colors ${isActive("/")}`}
          >
            Home
          </Link>
          <Link
            href="/equipment"
            onClick={() => setIsOpen(false)}
            className={`block py-2 text-sm font-medium transition-colors ${isActive("/equipment")}`}
          >
            All Equipment
          </Link>
          <div className="border-t border-border pt-4">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Login
            </Link>
            <Link href="/register">
              <Button
                onClick={() => {
                  setIsOpen(false)
                }}
                variant="default"
                className="w-full border-transparent bg-green-600 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                Register
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
