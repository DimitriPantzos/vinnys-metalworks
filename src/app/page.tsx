import Link from "next/link"
import Image from "next/image"
import {
  Wrench,
  Shield,
  Hammer,
  Fence,
  ArrowRight,
  Phone,
  Star,
  CheckCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Wrench,
    title: "Custom Fabrication",
    description:
      "Precision-crafted metal components built to your exact specifications. From brackets to full assemblies.",
  },
  {
    icon: Hammer,
    title: "Welding Services",
    description:
      "MIG, TIG, and stick welding for steel, stainless steel, and aluminum. Certified quality work.",
  },
  {
    icon: Fence,
    title: "Railings & Gates",
    description:
      "Custom railings, staircases, handrails, and driveway gates. Functional and beautiful.",
  },
  {
    icon: Shield,
    title: "Structural Steel",
    description:
      "Structural steel fabrication and installation for commercial and residential projects.",
  },
]

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Customer Satisfaction" },
  { value: "CT", label: "Locally Owned" },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Custom Metal Fabricators
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
              Built Strong.{" "}
              <span className="text-brand">Crafted Right.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
              From custom brackets to ornamental railings, Vinny&apos;s delivers
              precision metalwork backed by decades of experience. Serving
              Connecticut with quality you can trust.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-brand text-brand-foreground hover:bg-brand/90"
              >
                <Link href="/quote">
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link href="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-x lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-8 text-center">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              What We Do
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              From concept to completion, we handle every aspect of metal
              fabrication with precision and care.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card
                key={service.title}
                className="group border-border/50 transition-all hover:border-brand/30 hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10">
                    <service.icon className="h-6 w-6 text-brand" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/services">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">
                Why Vinny&apos;s
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Quality Metal Work You Can Count On
              </h2>
              <p className="mt-4 text-muted-foreground">
                When you choose Vinny&apos;s, you&apos;re choosing a team that
                takes pride in every weld, every cut, and every finished piece.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Decades of hands-on fabrication experience",
                  "Custom solutions for residential & commercial",
                  "Quality materials and certified welding",
                  "On-time delivery and competitive pricing",
                  "Free estimates on all projects",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
                <Image
                  src="/images/gallery/A0D7BFA6-145A-41EA-847B-B47CE85FA432.jpeg"
                  alt="Grand staircase with custom metal railing"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-lg bg-muted">
                <Image
                  src="/images/gallery/D32FB076-4C76-4A7E-8405-59D345DE0537.jpeg"
                  alt="Custom steel and glass sliding barn doors"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Our Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              A look at some of our recent custom fabrication work.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                src: "/images/gallery/0365FBB2-CFD5-4EEC-8D81-17C178F426AC.jpeg",
                title: "Modern Staircase Railing",
                category: "Railings",
              },
              {
                src: "/images/gallery/03838813-EDF6-4D14-903C-2BF3BC62B00A.jpeg",
                title: "Custom Fireplace Surround",
                category: "Decorative",
              },
              {
                src: "/images/gallery/E249D1D5-DCF3-4E05-8804-10442367F8DA.jpeg",
                title: "Custom Console Table",
                category: "Custom Fabrication",
              },
            ].map((project) => (
              <div
                key={project.title}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={project.src}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-6 opacity-0 transition-opacity group-hover:opacity-100">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {project.title}
                    </p>
                    <p className="text-xs text-white/70">{project.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/gallery">
                View Full Gallery
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-brand text-brand" />
            ))}
          </div>
          <blockquote className="mt-6 text-xl font-medium text-primary sm:text-2xl">
            &ldquo;Vinny and his team did an incredible job on our custom
            staircase railing. The quality and attention to detail is unmatched.
            Highly recommend!&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">
            &mdash; Satisfied Customer, Milford CT
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to Start Your Project?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70">
            Tell us about your project and get a free estimate. No job too big
            or too small.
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
                Call Us Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
