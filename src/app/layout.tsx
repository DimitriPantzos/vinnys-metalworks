import type { Metadata } from "next"
import { Inter, Cinzel } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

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
    default: "Vinny's Custom Metal Fabricators | Quality Metalwork in CT",
    template: "%s | Vinny's Metal Works",
  },
  description:
    "Custom metal fabrication, welding, railings, gates, structural steel, and repair services in Connecticut. Quality craftsmanship, built to last.",
  keywords: [
    "metal fabrication",
    "custom metalwork",
    "welding",
    "railings",
    "gates",
    "structural steel",
    "Connecticut",
    "metal repair",
    "Norwalk CT",
  ],
  openGraph: {
    title: "Vinny's Custom Metal Fabricators",
    description:
      "Quality custom metal fabrication, welding, and repair services in Connecticut.",
    url: "https://vinnysmetalworks.com",
    siteName: "Vinny's Metal Works",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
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
