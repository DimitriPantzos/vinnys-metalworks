import Image from "next/image"
import {
  Wrench,
  Hammer,
  Fence,
  Shield,
  Cog,
  Scissors,
  HardHat,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Send,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { QuoteForm } from "@/components/quote-form"

const services = [
  {
    icon: Wrench,
    title: "Custom Fabrication",
    description:
      "Custom brackets, frames, enclosures, and metal components built to your exact specifications.",
  },
  {
    icon: Hammer,
    title: "Welding",
    description:
      "MIG, TIG, and stick welding for steel, stainless steel, and aluminum. On-site or in-shop.",
  },
  {
    icon: Fence,
    title: "Railings & Handrails",
    description:
      "Interior and exterior railings for stairs, decks, and balconies. Modern and traditional styles.",
  },
  {
    icon: Settings,
    title: "Gates & Fencing",
    description:
      "Driveway gates, garden gates, and security fencing. Manual or automation-ready.",
  },
  {
    icon: Shield,
    title: "Structural Steel",
    description:
      "Beams, columns, lintels, and connections for commercial and residential projects.",
  },
  {
    icon: Cog,
    title: "Custom Hardware",
    description:
      "Custom brackets, supports, and mounting hardware for any application.",
  },
  {
    icon: Scissors,
    title: "Decorative Metalwork",
    description:
      "Fireplace screens, metal furniture, signs, and architectural details.",
  },
  {
    icon: HardHat,
    title: "Repairs",
    description:
      "Weld repair, rust restoration, structural reinforcement, and emergency services.",
  },
]

const galleryItems = [
  {
    src: "/images/gallery/A0D7BFA6-145A-41EA-847B-B47CE85FA432.jpeg",
    title: "Grand Staircase Railing",
  },
  {
    src: "/images/gallery/0365FBB2-CFD5-4EEC-8D81-17C178F426AC.jpeg",
    title: "Modern Horizontal Railing",
  },
  {
    src: "/images/gallery/D32FB076-4C76-4A7E-8405-59D345DE0537.jpeg",
    title: "Steel & Glass Barn Doors",
  },
  {
    src: "/images/gallery/03838813-EDF6-4D14-903C-2BF3BC62B00A.jpeg",
    title: "Custom Fireplace Surround",
  },
  {
    src: "/images/gallery/975FBA62-BE18-4069-B5C9-2623427EDEE1.jpeg",
    title: "Exterior Cable Railing",
  },
  {
    src: "/images/gallery/E249D1D5-DCF3-4E05-8804-10442367F8DA.jpeg",
    title: "Custom Console Table",
  },
  {
    src: "/images/gallery/C2456C59-7C5A-4EDF-B622-207D9D0C2E42.jpeg",
    title: "Curved Staircase Railing",
  },
  {
    src: "/images/gallery/0CCC0105-E81D-4145-9892-DADA0EF87FF1.jpeg",
    title: "Custom Side Entry Gate",
  },
  {
    src: "/images/gallery/2D5CAF1E-9EC6-46AC-8A6F-DAD49AE6AC27.jpeg",
    title: "Vertical Baluster Staircase",
  },
  {
    src: "/images/gallery/26D37317-941E-441A-875B-C901B40893BE.jpeg",
    title: "Deck Cable Railing",
  },
  {
    src: "/images/gallery/5E316FE1-D332-46FE-B106-DE520275F71A.jpeg",
    title: "Custom Fireplace Screen",
  },
  {
    src: "/images/gallery/110F69FC-B2D4-4D66-B263-D0B51DFDF361.jpeg",
    title: "Exterior Balcony Railings",
  },
]

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section id="home" className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(255,255,255,0.06),transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">
                Norwalk, Connecticut
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-primary-foreground sm:text-5xl lg:text-6xl">
                Built Strong.{" "}
                <span className="text-brand">Crafted Right.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
                Custom metal fabrication, welding, railings, gates, and more.
                Vinny&apos;s delivers precision metalwork backed by decades of
                hands-on experience.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  <a href="#quote">
                    Get a Free Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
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
              <div className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { value: "20+", label: "Years Exp." },
                  { value: "500+", label: "Projects" },
                  { value: "5 Stars", label: "Rated" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-brand">{stat.value}</p>
                    <p className="text-xs text-primary-foreground/50">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden grid-cols-2 gap-3 lg:grid">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/A0D7BFA6-145A-41EA-847B-B47CE85FA432.jpeg"
                  alt="Grand staircase railing"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/D32FB076-4C76-4A7E-8405-59D345DE0537.jpeg"
                  alt="Steel and glass barn doors"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              What We Do
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              From concept to completion, we handle every aspect of metal
              fabrication with precision and care.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card
                key={service.title}
                className="border-border/50 transition-all hover:border-brand/30 hover:shadow-md"
              >
                <CardContent className="p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10">
                    <service.icon className="h-5 w-5 text-brand" />
                  </div>
                  <h3 className="mt-3 font-semibold text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section id="gallery" className="scroll-mt-16 bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Our Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
              Recent Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Browse some of our custom metalwork for homes and businesses across
              Connecticut.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {galleryItems.map((item) => (
              <div
                key={item.title}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-sm font-semibold text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">
                Why Vinny&apos;s
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
                Quality You Can Count On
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
              <div className="mt-8">
                <Button
                  asChild
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  <a href="#quote">
                    Request a Free Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Testimonial card */}
            <div className="rounded-2xl bg-secondary p-8 lg:p-10">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-brand text-brand" />
                ))}
              </div>
              <blockquote className="mt-6 text-lg font-medium leading-relaxed text-primary">
                &ldquo;Vinny and his team did an incredible job on our custom
                staircase railing. The quality and attention to detail is
                unmatched. Highly recommend!&rdquo;
              </blockquote>
              <p className="mt-4 text-sm text-muted-foreground">
                &mdash; Satisfied Customer, Milford CT
              </p>

              <div className="mt-8 border-t pt-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-brand text-brand" />
                  ))}
                </div>
                <blockquote className="mt-4 text-lg font-medium leading-relaxed text-primary">
                  &ldquo;Professional work from start to finish. Our new gates
                  look amazing and were installed ahead of schedule.&rdquo;
                </blockquote>
                <p className="mt-4 text-sm text-muted-foreground">
                  &mdash; Homeowner, Westport CT
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              How It Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
              Simple Process, Great Results
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Tell Us About Your Project",
                description:
                  "Fill out the form below or give us a call. Describe what you need and we'll take it from there.",
              },
              {
                step: "02",
                title: "Get a Free Estimate",
                description:
                  "We provide a detailed, no-obligation estimate so you know exactly what to expect.",
              },
              {
                step: "03",
                title: "We Build It",
                description:
                  "Our team fabricates your project with precision, keeping you updated throughout.",
              },
              {
                step: "04",
                title: "Delivery & Install",
                description:
                  "We deliver and install, ensuring everything meets your expectations.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-foreground">
                  {item.step}
                </div>
                <h3 className="mt-4 font-semibold text-primary">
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

      {/* ===== QUOTE FORM + CONTACT ===== */}
      <section id="quote" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Get Started
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
              Request a Free Quote
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Tell us about your project and we&apos;ll get back to you within
              one business day.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <QuoteForm />
            </div>

            <div className="space-y-6">
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary">
                    Contact Info
                  </h3>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-brand" />
                      <div>
                        <p className="text-sm font-medium">Call or Text</p>
                        <a
                          href="tel:+12036678835"
                          className="text-sm text-muted-foreground hover:text-brand"
                        >
                          (203) 667-8835
                        </a>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-brand" />
                      <div>
                        <p className="text-sm font-medium">Email</p>
                        <a
                          href="mailto:Vcmf2022@yahoo.com"
                          className="text-sm text-muted-foreground hover:text-brand"
                        >
                          Vcmf2022@yahoo.com
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 text-brand" />
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">
                          176 Main St, Norwalk, CT 06851
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 text-brand" />
                      <div>
                        <p className="text-sm font-medium">Hours</p>
                        <p className="text-sm text-muted-foreground">
                          Mon - Fri: 7AM - 5PM
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Sat: 8AM - 1PM
                        </p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-brand/20 bg-brand/5">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary">
                    Why Get a Quote?
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {[
                      "100% free, no obligation",
                      "Response within 1 business day",
                      "Detailed project breakdown",
                      "Transparent pricing",
                      "Expert recommendations",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle className="h-4 w-4 shrink-0 text-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
