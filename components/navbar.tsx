"use client"

import { Avatar } from "@/components/ui"
import { Button } from "@/components/ui/button"
import { signOut, useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  LogOut,
  Menu,
  User as UserIcon,
  X,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import GearRentLogo from "@/app/images/GearRentLogo.png"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/equipments", label: "All Equipment" },
] as const

type SessionUser = {
  name?: string | null
  image?: string | null
}

/** Real sign-out via Better Auth, then update state + redirect home. */
function useSignOut() {
  const router = useRouter()

  return useCallback(async () => {
    const { error } = await signOut()
    if (error) {
      toast.error(error.message || "Sign out failed")
      return
    }
    // session cache is cleared by the client → navbar re-renders unauthenticated
    toast.success("Signed out successfully")
    router.push("/")
    router.refresh()
  }, [router])
}

/** Skeleton so login/register buttons never flash while the session loads. */
function ActionsSkeleton() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <div className="h-8 w-16 animate-pulse rounded-lg bg-muted" />
      <div className="h-8 w-24 animate-pulse rounded-lg bg-muted" />
    </div>
  )
}

function NavLink({
  href,
  label,
  onClick,
}: {
  href: string
  label: string
  onClick?: () => void
}) {
  const pathname = usePathname()
  const active = pathname === href

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block rounded-md px-3 py-2 text-[15px] font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none md:px-1",
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
    </Link>
  )
}

/** Avatar button with an accessible dropdown (closes on outside click, Escape and route change). */
function UserMenu({
  user,
  onSignedOut,
}: {
  user: SessionUser
  onSignedOut: () => void
}) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      )
        setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  // close the menu after navigation (state adjusted during render, per React docs)
  const [lastPathname, setLastPathname] = useState(pathname)
  if (lastPathname !== pathname) {
    setLastPathname(pathname)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open account menu"
        className="rounded-full transition outline-none hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Avatar
          user={{ name: user.name?.trim() || "User", image: user.image }}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Account"
          className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-popover py-1 shadow-lg"
        >
          <div className="border-b border-border px-4 py-3">
            <p className="truncate text-sm font-semibold text-foreground">
              {user.name?.trim() || "Signed in"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Your account
            </p>
          </div>

          <Link
            href="/dashboard"
            role="menuitem"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:outline-none"
          >
            <LayoutDashboard className="size-4" />
            Dashboard
          </Link>
          <Link
            href="/dashboard/profile"
            role="menuitem"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:outline-none"
          >
            <UserIcon className="size-4" />
            Profile
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={onSignedOut}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  )
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { data: session, isPending } = useSession()
  const pathname = usePathname()
  const signOutAndRedirect = useSignOut()

  const user = session?.user as SessionUser | undefined
  const isAuthenticated = !isPending && Boolean(session?.user)

  const closeMenu = () => setIsOpen(false)

  const handleSignOut = useCallback(async () => {
    closeMenu()
    await signOutAndRedirect()
  }, [signOutAndRedirect])

  // close the mobile menu on navigation (state adjusted during render, per React docs)
  const [lastPathname, setLastPathname] = useState(pathname)
  if (lastPathname !== pathname) {
    setLastPathname(pathname)
    setIsOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="container mx-auto flex h-15 items-center justify-between gap-4 sm:h-20">
        {/* Left: logo (contains the GearRent brand) */}
        <Link
          href="/"
          aria-label="GearRent — home"
          className="shrink-0 rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Image
            src={GearRentLogo}
            alt="GearRent logo"
            width={200}
            height={100}
            priority
            className="h-15 w-auto bg-white sm:h-20"
          />
        </Link>

        {/* Center: navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>

        {/* Right: auth actions */}
        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <ActionsSkeleton />
          ) : isAuthenticated && user ? (
            <>
              {/* <Link href="/dashboard">
                <Button variant="outline" className="cursor-pointer px-4">
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Button>
              </Link> */}
              <UserMenu user={user} onSignedOut={signOutAndRedirect} />
              <Button
                variant="ghost"
                onClick={handleSignOut}
                className="cursor-pointer text-muted-foreground hover:text-destructive"
              >
                <LogOut className="size-4" />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="cursor-pointer px-4 font-medium"
                >
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="cursor-pointer bg-emerald-600 px-5 font-medium text-white hover:bg-emerald-700">
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="rounded-md p-2 text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out md:hidden ${
          isOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-2 border-t border-border bg-background p-4">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              onClick={closeMenu}
            />
          ))}

          <div className="space-y-2 border-t border-border pt-4">
            {isPending ? (
              <ActionsSkeleton />
            ) : isAuthenticated && user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Link>
                <div className="flex items-center gap-3 px-3 py-2">
                  <Avatar
                    user={{
                      name: user.name?.trim() || "User",
                      image: user.image,
                    }}
                  />
                  <span className="truncate text-sm font-semibold">
                    {user.name?.trim() || "Your account"}
                  </span>
                </div>
                <Button
                  variant="outline"
                  onClick={handleSignOut}
                  className="w-full cursor-pointer justify-start text-muted-foreground hover:text-destructive"
                >
                  <LogOut className="size-4" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={closeMenu}>
                  <Button
                    variant="outline"
                    className="w-full cursor-pointer font-medium"
                  >
                    Log In
                  </Button>
                </Link>
                <Link href="/register" onClick={closeMenu}>
                  <Button className="w-full cursor-pointer bg-emerald-600 font-medium text-white hover:bg-emerald-700">
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
