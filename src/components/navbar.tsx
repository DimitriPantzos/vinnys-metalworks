"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/quote", label: "Get a Quote" },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Flame className="h-7 w-7 text-brand" />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight text-primary">
              Vinny&apos;s
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Metal Fabricators
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            const isQuote = link.href === "/quote"

            if (isQuote) {
              return (
                <Button key={link.href} asChild className="ml-2 bg-brand text-brand-foreground hover:bg-brand/90">
                  <Link href={link.href}>{link.label}</Link>
                </Button>
              )
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="flex items-center gap-2 px-2">
              <Flame className="h-5 w-5 text-brand" />
              <span className="font-bold">Vinny&apos;s</span>
            </SheetTitle>
            <nav className="mt-6 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                const isQuote = link.href === "/quote"

                if (isQuote) {
                  return (
                    <Button
                      key={link.href}
                      asChild
                      className="mt-4 bg-brand text-brand-foreground hover:bg-brand/90"
                      onClick={() => setOpen(false)}
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </Button>
                  )
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary ${
                      isActive
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
