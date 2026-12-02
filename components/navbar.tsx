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
    return pathname === href ? " text-primary" : "text-muted-foreground hover:text-foreground"
  }

  const handleRegister = () => {
    router.push("/register")
  }

  return (
    <nav className=" border-b border-border bg-background/95 backdrop-blur-md sticky top-0 z-50">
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
        <div className="hidden md:flex items-center gap-8">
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
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="text-[16px] font-medium text-muted-foreground hover:text-foreground">
            Login
          </Link>
          <Button
            onClick={handleRegister}
            variant="default"
            className="bg-green-600 text-white hover:bg-green-700 border-transparent px-5 py-5 text-[16px] font-medium cursor-pointer"
          >
            Register
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label="Open menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden
          transition-all duration-300 ease-in-out
          ${isOpen ? "max-h-[400px] opacity-100 mt-0" : "max-h-0 opacity-0 mt-0 overflow-hidden"}
        `}
      >
        <div className="border-t border-border bg-background p-6 space-y-4">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`block text-sm font-medium py-2 transition-colors ${isActive("/")}`}
          >
            Home
          </Link>
          <Link
            href="/equipment"
            onClick={() => setIsOpen(false)}
            className={`block text-sm font-medium py-2 transition-colors ${isActive("/equipment")}`}
          >
            All Equipment
          </Link>
          <div className="pt-4 border-t border-border">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block text-sm font-medium py-2 text-muted-foreground hover:text-foreground"
            >
              Login
            </Link>
            <Button
              onClick={() => { setIsOpen(false); handleRegister() }}
              variant="default"
              className="w-full bg-green-600 text-white hover:bg-green-700 border-transparent py-2 text-sm font-medium"
            >
              Register
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
