"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#quote", label: "Connect With Us" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Vinny's Custom Metal Fabrications"
            width={180}
            height={90}
            className="h-12 w-auto"
            priority
          />
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isQuote = link.href === "#quote"

            if (isQuote) {
              return (
                <Button
                  key={link.href}
                  asChild
                  className="ml-2 bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  <a href={link.href}>{link.label}</a>
                </Button>
              )
            }

            return (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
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
            <SheetTitle className="px-2">
              <Image
                src="/images/logo.png"
                alt="Vinny's Custom Metal Fabrications"
                width={140}
                height={70}
                className="h-10 w-auto"
              />
            </SheetTitle>
            <nav className="mt-6 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isQuote = link.href === "#quote"

                if (isQuote) {
                  return (
                    <Button
                      key={link.href}
                      asChild
                      className="mt-4 bg-brand text-brand-foreground hover:bg-brand/90"
                      onClick={() => setOpen(false)}
                    >
                      <a href={link.href}>{link.label}</a>
                    </Button>
                  )
                }

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
