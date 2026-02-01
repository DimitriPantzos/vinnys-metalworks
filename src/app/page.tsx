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
  MapPinned,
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
    alt: "Custom grand staircase railing fabricated and installed in Norwalk CT by Vinny's Metal Fabricators",
    title: "Grand Staircase Railing",
  },
  {
    src: "/images/gallery/0365FBB2-CFD5-4EEC-8D81-17C178F426AC.jpeg",
    alt: "Modern horizontal metal railing for residential staircase in Fairfield County Connecticut",
    title: "Modern Horizontal Railing",
  },
  {
    src: "/images/gallery/D32FB076-4C76-4A7E-8405-59D345DE0537.jpeg",
    alt: "Custom steel and glass barn doors fabricated for Connecticut home by Vinny's Custom Metal Fabricators",
    title: "Steel & Glass Barn Doors",
  },
  {
    src: "/images/gallery/03838813-EDF6-4D14-903C-2BF3BC62B00A.jpeg",
    alt: "Custom metal fireplace surround and decorative metalwork in Norwalk CT home",
    title: "Custom Fireplace Surround",
  },
  {
    src: "/images/gallery/975FBA62-BE18-4069-B5C9-2623427EDEE1.jpeg",
    alt: "Exterior cable railing system installed on Connecticut deck by local metal fabricator",
    title: "Exterior Cable Railing",
  },
  {
    src: "/images/gallery/E249D1D5-DCF3-4E05-8804-10442367F8DA.jpeg",
    alt: "Custom welded metal console table built by Vinny's Custom Metal Fabricators in Norwalk CT",
    title: "Custom Console Table",
  },
  {
    src: "/images/gallery/C2456C59-7C5A-4EDF-B622-207D9D0C2E42.jpeg",
    alt: "Curved staircase railing with custom metalwork in Fairfield County CT residential home",
    title: "Curved Staircase Railing",
  },
  {
    src: "/images/gallery/0CCC0105-E81D-4145-9892-DADA0EF87FF1.jpeg",
    alt: "Custom side entry security gate fabricated and installed in Norwalk Connecticut",
    title: "Custom Side Entry Gate",
  },
  {
    src: "/images/gallery/2D5CAF1E-9EC6-46AC-8A6F-DAD49AE6AC27.jpeg",
    alt: "Vertical baluster staircase railing installed by welder in Norwalk CT",
    title: "Vertical Baluster Staircase",
  },
  {
    src: "/images/gallery/26D37317-941E-441A-875B-C901B40893BE.jpeg",
    alt: "Deck cable railing with wood cap rail installed in Connecticut by Vinny's Metal Fabricators",
    title: "Deck Cable Railing",
  },
  {
    src: "/images/gallery/5E316FE1-D332-46FE-B106-DE520275F71A.jpeg",
    alt: "Custom fireplace screen hand-fabricated by metal fabricator in Norwalk CT",
    title: "Custom Fireplace Screen",
  },
  {
    src: "/images/gallery/110F69FC-B2D4-4D66-B263-D0B51DFDF361.jpeg",
    alt: "Exterior balcony railings fabricated and installed for Fairfield County CT residence",
    title: "Exterior Balcony Railings",
  },
]

const faqItems = [
  {
    question: "What types of metal fabrication services do you offer in Norwalk CT?",
    answer:
      "We offer a full range of metal fabrication services including custom railings and handrails, driveway and garden gates, structural steel fabrication, MIG/TIG/stick welding, custom brackets and hardware, decorative metalwork like fireplace screens and furniture, and weld repair and restoration. We work with steel, stainless steel, and aluminum.",
  },
  {
    question: "What areas in Connecticut do you serve?",
    answer:
      "We're based in Norwalk, CT and serve all of Fairfield County including Westport, Stamford, Bridgeport, Fairfield, Darien, New Canaan, Milford, Danbury, Trumbull, Shelton, Weston, Wilton, Ridgefield, Greenwich, and surrounding towns. We also take on projects throughout Connecticut.",
  },
  {
    question: "How long does a custom metal fabrication project take?",
    answer:
      "Project timelines vary based on complexity. Simple repairs or small brackets can be completed in a few days. Custom railings and gates typically take 2-4 weeks from measurement to installation. Large structural steel projects may take longer. We'll give you a clear timeline when we discuss your project.",
  },
  {
    question: "Do you work with both residential and commercial clients?",
    answer:
      "Yes, we handle projects for homeowners, contractors, businesses, and property managers. Whether it's a custom staircase railing for your home, security fencing for a commercial property, or structural steel for a construction project, we have the experience to deliver.",
  },
  {
    question: "What types of welding do you offer?",
    answer:
      "We offer MIG, TIG, and stick welding services. Our certified welders work with steel, stainless steel, and aluminum. We handle everything from structural welds to precision decorative work, both on-site and in our Norwalk shop.",
  },
  {
    question: "Can you do on-site welding and repairs?",
    answer:
      "Yes, we offer mobile welding and on-site repair services throughout Fairfield County and greater Connecticut. Whether you need emergency weld repairs, structural reinforcement, or rust restoration, we can come to your location.",
  },
]

const serviceAreas = [
  "Norwalk",
  "Westport",
  "Stamford",
  "Bridgeport",
  "Fairfield",
  "Darien",
  "New Canaan",
  "Milford",
  "Danbury",
  "Trumbull",
  "Shelton",
  "Weston",
  "Wilton",
  "Ridgefield",
  "Greenwich",
  "Stratford",
  "Monroe",
  "Easton",
  "Redding",
  "Bethel",
]

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section id="home" className="relative overflow-hidden bg-primary">
        {/* Background image on mobile */}
        <div className="absolute inset-0 lg:hidden">
          <Image
            src="/images/gallery/26D37317-941E-441A-875B-C901B40893BE.jpeg"
            alt="Custom deck cable railing by Vinny's Metal Fabricators"
            fill
            className="object-cover opacity-15"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(255,255,255,0.04),transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Image
                src="/images/logo.png"
                alt="Vinny's Custom Metal Fabrications"
                width={400}
                height={200}
                className="h-auto w-64 brightness-0 invert sm:w-80"
                priority
              />
              <div className="ornamental-divider ornamental-divider-light mt-6 max-w-xs">
                <span className="text-xs tracking-[0.3em] text-primary-foreground/40">
                  EST. 2002
                </span>
              </div>
              <h1 className="mt-6 font-display text-3xl font-bold uppercase tracking-wide text-primary-foreground sm:text-4xl lg:text-5xl">
                Built Strong.{" "}
                <span className="text-brand">Crafted Right.</span>
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-primary-foreground/70">
                Custom metal fabrication, welding, railings, gates, and more.
                Precision metalwork backed by decades of hands-on artistry.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  <a href="#quote">
                    Start Your Project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="border border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <a href="tel:+12036678835">
                    <Phone className="mr-2 h-4 w-4" />
                    (203) 667-8835
                  </a>
                </Button>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { value: "20+", label: "Years Experience" },
                  { value: "500+", label: "Projects Completed" },
                  { value: "5 Stars", label: "Customer Rated" },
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
                  alt="Custom grand staircase railing fabricated by Vinny's in Norwalk CT"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/26D37317-941E-441A-875B-C901B40893BE.jpeg"
                  alt="Custom deck cable railing with wood cap rail in Connecticut"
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
            <div className="ornamental-divider mx-auto mt-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-brand" />
            </div>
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
            <div className="ornamental-divider mx-auto mt-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-brand" />
            </div>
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
                  alt={item.alt}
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
                Artistry in Every Detail
              </h2>
              <div className="ornamental-divider mt-3 max-w-xs">
                <span className="h-1.5 w-1.5 rotate-45 bg-brand" />
              </div>
              <p className="mt-4 text-muted-foreground">
                When you choose Vinny&apos;s, you&apos;re choosing an artist who
                takes pride in every weld, every cut, and every finished piece.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Decades of hands-on fabrication experience",
                  "Custom solutions for residential & commercial",
                  "Quality materials and certified welding",
                  "On-time delivery and competitive pricing",
                  "No-pressure consultations on every project",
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
                    Let&apos;s Talk About Your Project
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
            <div className="ornamental-divider mx-auto mt-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-brand" />
            </div>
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
                title: "We'll Discuss the Details",
                description:
                  "We review your project and provide a clear breakdown so you know exactly what to expect.",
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

      {/* ===== FAQ ===== */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="ornamental-divider mx-auto mt-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-brand" />
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-3xl divide-y divide-border">
            {faqItems.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between text-left font-semibold text-primary">
                  {item.question}
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICE AREAS ===== */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Serving Fairfield County & Beyond
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
              Metal Fabrication Across Connecticut
            </h2>
            <div className="ornamental-divider mx-auto mt-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-brand" />
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Based in Norwalk, we provide custom metal fabrication, welding, and
              repair services throughout Fairfield County and surrounding areas.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-primary"
              >
                <MapPinned className="h-3.5 w-3.5 text-brand" />
                {area}, CT
              </span>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don&apos;t see your town? We likely serve your area too.{" "}
            <a href="#quote" className="font-medium text-brand hover:underline">
              Contact us
            </a>{" "}
            to find out.
          </p>
        </div>
      </section>

      {/* ===== QUOTE FORM + CONTACT ===== */}
      <section id="quote" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Let&apos;s Connect
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl">
              Let&apos;s Build Something
            </h2>
            <div className="ornamental-divider mx-auto mt-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-brand" />
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Tell us about your project and we&apos;ll reach out to discuss the
              details.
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
                    Why Reach Out?
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {[
                      "No-pressure conversation",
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
