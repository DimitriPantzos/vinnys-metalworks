import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
