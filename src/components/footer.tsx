import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold uppercase tracking-wider">
                Vinny&apos;s
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-primary-foreground/60">
                <span className="h-px w-3 bg-brand" />
                Custom Metal Fabricators
                <span className="h-px w-3 bg-brand" />
              </span>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Quality custom metal fabrication, welding, and repair services. Built to last, crafted with precision.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#services" className="hover:text-brand transition-colors">Custom Fabrication</a></li>
              <li><a href="#services" className="hover:text-brand transition-colors">Welding Services</a></li>
              <li><a href="#services" className="hover:text-brand transition-colors">Railings & Gates</a></li>
              <li><a href="#services" className="hover:text-brand transition-colors">Structural Steel</a></li>
              <li><a href="#services" className="hover:text-brand transition-colors">Repairs & Maintenance</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#home" className="hover:text-brand transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-brand transition-colors">Gallery</a></li>
              <li><a href="#quote" className="hover:text-brand transition-colors">Request a Quote</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand" />
                <a href="tel:+12036678835" className="hover:text-brand transition-colors">(203) 667-8835</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand" />
                <a href="mailto:Vcmf2022@yahoo.com" className="hover:text-brand transition-colors">Vcmf2022@yahoo.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-brand mt-0.5" />
                <span>176 Main St, Norwalk, CT 06851</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 shrink-0 text-brand mt-0.5" />
                <div>
                  <p>Mon - Fri: 7AM - 5PM</p>
                  <p>Sat: 8AM - 1PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-primary-foreground/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Vinny&apos;s Custom Metal Fabricators. All rights reserved.</p>
          <p>176 Main St, Norwalk, CT 06851</p>
        </div>
      </div>
    </footer>
  )
}
