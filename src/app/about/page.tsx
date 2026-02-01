import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  Clock,
  Users,
  Target,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vinny's Custom Metal Fabricators - decades of experience in quality metal fabrication, welding, and custom metalwork in Connecticut.",
}

const values = [
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description:
      "Every piece we create meets the highest standards. We don't cut corners.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description:
      "We respect your timeline and deliver projects when promised.",
  },
  {
    icon: ShieldCheck,
    title: "Built to Last",
    description:
      "We use quality materials and proven techniques for lasting results.",
  },
  {
    icon: Target,
    title: "Precision Work",
    description:
      "Accurate measurements, clean welds, and perfect finishes every time.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "We work closely with you from concept to completion to get it right.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    description:
      "The small details make the difference between good and exceptional.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            About Us
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/70">
            Family-owned metal fabrication with a passion for quality work.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Decades of Metal Fabrication Experience
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Vinny&apos;s Custom Metal Fabricators was founded on a simple
                  principle: do quality work at a fair price. What started as a
                  small welding shop has grown into a full-service metal
                  fabrication business serving Connecticut and the surrounding
                  areas.
                </p>
                <p>
                  With decades of hands-on experience, Vinny brings a level of
                  expertise and craftsmanship that&apos;s hard to find. From
                  structural steel and custom railings to intricate decorative
                  metalwork, every project gets the same dedication to quality.
                </p>
                <p>
                  We work with residential homeowners, contractors, architects,
                  and businesses to bring metal fabrication projects to life.
                  Whether it&apos;s a custom gate for your driveway or
                  structural steel for a commercial build, we have the skills
                  and equipment to deliver.
                </p>
              </div>
            </div>

            <div className="aspect-[4/3] rounded-lg bg-muted" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Our Values
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              What Drives Us
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <Card key={value.title} className="border-border/50">
                <CardContent className="p-6">
                  <value.icon className="h-8 w-8 text-brand" />
                  <h3 className="mt-4 text-lg font-semibold text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Service Area
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Proudly Serving Connecticut
            </h2>
            <p className="mt-4 text-muted-foreground">
              Located at 176 Main St in Norwalk, CT, we serve residential and
              commercial clients throughout Connecticut and the surrounding
              areas. We handle on-site installations and can work with clients
              remotely on custom fabrication projects that ship anywhere.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
            Let&apos;s Build Something Together
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70">
            Have a project in mind? We&apos;d love to hear about it.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <Link href="/quote">
              Get a Free Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
