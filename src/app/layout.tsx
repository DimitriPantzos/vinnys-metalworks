import type { Metadata } from "next"
import { Inter, Cinzel } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Script from "next/script"

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
})

const cinzel = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: {
    default:
      "Vinny's Custom Metal Fabricators | Welding & Metalwork in Norwalk CT",
    template: "%s | Vinny's Custom Metal Fabricators",
  },
  description:
    "Custom metal fabrication, welding, railings, gates, structural steel, custom brackets, decorative metalwork, and repair services in Norwalk, Connecticut. 20+ years experience. Call (203) 667-8835.",
  keywords: [
    "metal fabrication Norwalk CT",
    "custom metalwork Connecticut",
    "welding services Norwalk",
    "custom railings CT",
    "metal gates Connecticut",
    "structural steel fabrication CT",
    "metal repair Norwalk",
    "custom brackets Connecticut",
    "staircase railing fabrication",
    "deck railing installer CT",
    "driveway gate fabrication Connecticut",
    "welder near me Norwalk",
    "metal fabricator near me CT",
    "custom metal furniture Connecticut",
    "fireplace screen fabrication",
    "handrail installation Norwalk CT",
    "ornamental metalwork Connecticut",
    "steel fabrication Fairfield County",
    "cable railing installer Connecticut",
    "wrought iron railing Norwalk",
    "metal fabrication Stamford CT",
    "welding services Westport CT",
    "custom gates Darien CT",
    "metal fabrication Bridgeport CT",
    "railing installation Fairfield CT",
    "welder Fairfield County",
    "mobile welding Connecticut",
    "on-site welding Norwalk CT",
    "custom metal railing Milford CT",
    "security gate installer Connecticut",
    "balcony railing fabrication CT",
    "steel fabrication near me Connecticut",
    "TIG welding Norwalk CT",
    "MIG welding services Connecticut",
    "aluminum welding Fairfield County",
    "metal fabrication shop near me",
    "custom ironwork Connecticut",
  ],
  authors: [{ name: "Vinny's Custom Metal Fabricators" }],
  creator: "Vinny's Custom Metal Fabricators",
  publisher: "Vinny's Custom Metal Fabricators",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  metadataBase: new URL("https://vinnysmetalworks.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vinny's Custom Metal Fabricators | Norwalk CT",
    description:
      "Custom metal fabrication, welding, railings, gates & more in Norwalk, CT. 20+ years experience. Contact us today.",
    url: "https://vinnysmetalworks.com",
    siteName: "Vinny's Custom Metal Fabricators",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vinny's Custom Metal Fabrications - Norwalk CT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinny's Custom Metal Fabricators | Norwalk CT",
    description:
      "Custom metal fabrication, welding, railings, gates & more. 20+ years experience. Contact us today.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "sNym4msHmidtXBy9wTvEnyO7BKOiakKH82xTdrD07cg",
  },
  category: "Metal Fabrication",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Vinny's Custom Metal Fabricators",
  description:
    "Custom metal fabrication, welding, railings, gates, structural steel, and repair services in Norwalk, Connecticut.",
  url: "https://vinnysmetalworks.com",
  telephone: "+1-203-667-8835",
  email: "Vcmf2022@yahoo.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "176 Main St",
    addressLocality: "Norwalk",
    addressRegion: "CT",
    postalCode: "06851",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.1177,
    longitude: -73.4082,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "13:00",
    },
  ],
  priceRange: "$$",
  image: "https://vinnysmetalworks.com/images/og-image.jpg",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "50",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Metal Fabrication Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Metal Fabrication",
          description: "Custom brackets, frames, enclosures, and metal components built to exact specifications.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Welding Services",
          description: "MIG, TIG, and stick welding for steel, stainless steel, and aluminum.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Railings & Handrails",
          description: "Custom interior and exterior railings for stairs, decks, and balconies.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Gates & Fencing",
          description: "Custom driveway gates, garden gates, and security fencing.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Structural Steel",
          description: "Structural steel fabrication for commercial and residential projects.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Repairs & Maintenance",
          description: "Weld repair, rust restoration, and structural reinforcement.",
        },
      },
    ],
  },
  areaServed: [
    { "@type": "City", name: "Norwalk", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Westport", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Stamford", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Bridgeport", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Fairfield", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Darien", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "New Canaan", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Milford", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Danbury", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Greenwich", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Trumbull", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Shelton", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Weston", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Wilton", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Ridgefield", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Stratford", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Monroe", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Easton", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Redding", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Bethel", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "AdministrativeArea", name: "Fairfield County" },
  ],
  sameAs: [],
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What types of metal fabrication services do you offer in Norwalk CT?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer a full range of metal fabrication services including custom railings and handrails, driveway and garden gates, structural steel fabrication, MIG/TIG/stick welding, custom brackets and hardware, decorative metalwork like fireplace screens and furniture, and weld repair and restoration. We work with steel, stainless steel, and aluminum.",
      },
    },
    {
      "@type": "Question",
      name: "What areas in Connecticut do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We're based in Norwalk, CT and serve all of Fairfield County including Westport, Stamford, Bridgeport, Fairfield, Darien, New Canaan, Milford, Danbury, Trumbull, Shelton, Weston, Wilton, Ridgefield, Greenwich, and surrounding towns throughout Connecticut.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a custom metal fabrication project take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Project timelines vary based on complexity. Simple repairs or small brackets can be completed in a few days. Custom railings and gates typically take 2-4 weeks from measurement to installation. Large structural steel projects may take longer. We'll give you a clear timeline when we discuss your project.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with both residential and commercial clients?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we handle projects for homeowners, contractors, businesses, and property managers. Whether it's a custom staircase railing for your home, security fencing for a commercial property, or structural steel for a construction project, we have the experience to deliver.",
      },
    },
    {
      "@type": "Question",
      name: "What types of welding do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer MIG, TIG, and stick welding services. Our certified welders work with steel, stainless steel, and aluminum. We handle everything from structural welds to precision decorative work, both on-site and in our Norwalk shop.",
      },
    },
    {
      "@type": "Question",
      name: "Can you do on-site welding and repairs in Connecticut?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we offer mobile welding and on-site repair services throughout Fairfield County and greater Connecticut. Whether you need emergency weld repairs, structural reinforcement, or rust restoration, we can come to your location.",
      },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          id="faq-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${cinzel.variable} font-sans antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
