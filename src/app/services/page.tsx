import type { Metadata } from "next"
import Link from "next/link"
import {
  Wrench,
  Hammer,
  Fence,
  Shield,
  Cog,
  Scissors,
  ArrowRight,
  Phone,
  Settings,
  HardHat,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom metal fabrication, welding, railings, gates, structural steel, brackets, decorative metalwork, and repair services by Vinny's Metal Works.",
}

const services = [
  {
    icon: Wrench,
    title: "Custom Metal Fabrication",
    description:
      "We build custom metal components to your exact specifications. Whether you need brackets, frames, enclosures, or specialty parts, we work from your drawings or help you design from scratch.",
    features: [
      "Custom brackets and mounting hardware",
      "Metal enclosures and housings",
      "Frames and structural components",
      "Prototype and production runs",
    ],
  },
  {
    icon: Hammer,
    title: "Welding Services",
    description:
      "Professional welding services for all types of metal. MIG, TIG, and stick welding for steel, stainless steel, and aluminum. Every weld is clean, strong, and built to code.",
    features: [
      "MIG, TIG, and stick welding",
      "Steel, stainless steel, and aluminum",
      "Structural and cosmetic welds",
      "On-site and in-shop welding",
    ],
  },
  {
    icon: Fence,
    title: "Railings & Handrails",
    description:
      "Custom railings for stairs, decks, balconies, and porches. From clean modern designs to ornamental styles, we fabricate and install railings that are safe, code-compliant, and look great.",
    features: [
      "Interior and exterior railings",
      "Staircase and deck railings",
      "ADA-compliant handrails",
      "Custom designs and styles",
    ],
  },
  {
    icon: Settings,
    title: "Gates & Fencing",
    description:
      "Custom driveway gates, garden gates, security gates, and metal fencing. Manual or automated options available. Built for security, privacy, and curb appeal.",
    features: [
      "Driveway and entry gates",
      "Swing and sliding gate systems",
      "Security and privacy fencing",
      "Automation-ready designs",
    ],
  },
  {
    icon: Shield,
    title: "Structural Steel",
    description:
      "Structural steel fabrication and erection for commercial and residential projects. Beams, columns, lintels, and connections fabricated to engineered specifications.",
    features: [
      "Steel beams and columns",
      "Lintels and connections",
      "Commercial and residential",
      "Engineered to spec",
    ],
  },
  {
    icon: Cog,
    title: "Custom Brackets & Hardware",
    description:
      "Need a specific bracket, support, or piece of hardware that doesn't exist off the shelf? We fabricate custom metal hardware for any application.",
    features: [
      "Shelf and wall brackets",
      "Support structures",
      "Mounting hardware",
      "One-off and batch production",
    ],
  },
  {
    icon: Scissors,
    title: "Decorative Metalwork",
    description:
      "Custom decorative metal pieces including signs, art installations, furniture, fireplace screens, and architectural details that add character to any space.",
    features: [
      "Metal signs and lettering",
      "Furniture and fixtures",
      "Fireplace screens and guards",
      "Architectural details",
    ],
  },
  {
    icon: HardHat,
    title: "Repairs & Maintenance",
    description:
      "Metal repair, restoration, and maintenance services. We fix broken welds, patch rusted sections, reinforce weakened structures, and restore metal pieces to their original condition.",
    features: [
      "Weld repair and reinforcement",
      "Rust repair and prevention",
      "Structural restoration",
      "Emergency repair services",
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            What We Do
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/70">
            Comprehensive metal fabrication services for residential, commercial,
            and industrial projects.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <Card
                key={service.title}
                className="border-border/50 transition-all hover:shadow-lg"
              >
                <CardContent className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10">
                    <service.icon className="h-6 w-6 text-brand" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-primary">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-foreground"
                      >
                        <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Our Process
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Consultation",
                description:
                  "Tell us about your project. We'll discuss your needs, take measurements, and provide expert recommendations.",
              },
              {
                step: "02",
                title: "Estimate",
                description:
                  "We provide a detailed, no-obligation estimate so you know exactly what to expect before we start.",
              },
              {
                step: "03",
                title: "Fabrication",
                description:
                  "Our team fabricates your project with precision and care, keeping you updated throughout the process.",
              },
              {
                step: "04",
                title: "Delivery & Install",
                description:
                  "We deliver and install your finished project, ensuring everything meets your expectations.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-foreground">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
            Need a Custom Metal Solution?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70">
            Describe your project and we&apos;ll provide a free estimate.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <Link href="/quote">
                Request a Free Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <a href="tel:+12036678835">
                <Phone className="mr-2 h-4 w-4" />
                (203) 667-8835
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
