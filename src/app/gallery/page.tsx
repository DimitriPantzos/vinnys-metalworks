"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type GalleryItem = {
  src: string
  alt: string
  category: string
  title: string
}

const categories = [
  "All",
  "Railings",
  "Gates",
  "Custom Fabrication",
  "Decorative",
]

const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery/0365FBB2-CFD5-4EEC-8D81-17C178F426AC.jpeg",
    alt: "Modern horizontal bar staircase railing in black steel",
    category: "Railings",
    title: "Modern Staircase Railing",
  },
  {
    src: "/images/gallery/2266B4A8-9638-4522-9C93-D4E5A5D85067.jpeg",
    alt: "Interior horizontal bar railing with wood newel post",
    category: "Railings",
    title: "Horizontal Bar Railing",
  },
  {
    src: "/images/gallery/26D37317-941E-441A-875B-C901B40893BE.jpeg",
    alt: "Deck cable railing with wood cap overlooking pool",
    category: "Railings",
    title: "Deck Cable Railing",
  },
  {
    src: "/images/gallery/2D5CAF1E-9EC6-46AC-8A6F-DAD49AE6AC27.jpeg",
    alt: "Interior staircase with black vertical balusters",
    category: "Railings",
    title: "Vertical Baluster Staircase",
  },
  {
    src: "/images/gallery/975FBA62-BE18-4069-B5C9-2623427EDEE1.jpeg",
    alt: "Exterior entry stair railing with cable infill",
    category: "Railings",
    title: "Exterior Cable Railing",
  },
  {
    src: "/images/gallery/A0D7BFA6-145A-41EA-847B-B47CE85FA432.jpeg",
    alt: "Grand staircase with brushed nickel vertical balusters",
    category: "Railings",
    title: "Grand Staircase Railing",
  },
  {
    src: "/images/gallery/C2456C59-7C5A-4EDF-B622-207D9D0C2E42.jpeg",
    alt: "Curved staircase with brushed nickel balusters and herringbone floor",
    category: "Railings",
    title: "Curved Staircase Railing",
  },
  {
    src: "/images/gallery/110F69FC-B2D4-4D66-B263-D0B51DFDF361.jpeg",
    alt: "House exterior with custom white horizontal railings on balcony and entry",
    category: "Railings",
    title: "Exterior Balcony Railings",
  },
  {
    src: "/images/gallery/0CCC0105-E81D-4145-9892-DADA0EF87FF1.jpeg",
    alt: "Custom black steel side entry gate with vertical bars",
    category: "Gates",
    title: "Side Entry Gate",
  },
  {
    src: "/images/gallery/D32FB076-4C76-4A7E-8405-59D345DE0537.jpeg",
    alt: "Custom steel and glass sliding barn doors",
    category: "Custom Fabrication",
    title: "Steel & Glass Barn Doors",
  },
  {
    src: "/images/gallery/E249D1D5-DCF3-4E05-8804-10442367F8DA.jpeg",
    alt: "Custom console table with wood top and steel base",
    category: "Custom Fabrication",
    title: "Custom Console Table",
  },
  {
    src: "/images/gallery/8AF0742F-7C50-491A-9F83-A58D3814CE36.jpeg",
    alt: "Custom Z-frame steel table base in the shop",
    category: "Custom Fabrication",
    title: "Z-Frame Table Base",
  },
  {
    src: "/images/gallery/5E316FE1-D332-46FE-B106-DE520275F71A.jpeg",
    alt: "Custom fireplace screen with copper scroll feet on welding table",
    category: "Decorative",
    title: "Custom Fireplace Screen",
  },
  {
    src: "/images/gallery/03838813-EDF6-4D14-903C-2BF3BC62B00A.jpeg",
    alt: "Custom fireplace surround with metal screen installed in living room",
    category: "Decorative",
    title: "Fireplace Surround",
  },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Our Work
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
            Project Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/70">
            Browse our portfolio of custom metal fabrication projects.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                className={`cursor-pointer px-4 py-2 text-sm transition-colors ${
                  activeCategory === cat
                    ? "bg-brand text-brand-foreground hover:bg-brand/90"
                    : "hover:bg-secondary"
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <button
                key={`${item.title}-${i}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted text-left focus:outline-none focus:ring-2 focus:ring-brand"
                onClick={() => setLightboxIndex(i)}
              >
                {item.src ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground/40">
                    <p className="text-sm">Photo Coming Soon</p>
                  </div>
                )}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-white/70">{item.category}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-muted-foreground">
              No projects in this category yet. Check back soon!
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && filtered[lightboxIndex]?.src && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative max-h-[80vh] max-w-4xl">
            <Image
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              width={1200}
              height={800}
              className="rounded-lg object-contain"
            />
            <div className="mt-4 text-center">
              <p className="text-lg font-semibold text-white">
                {filtered[lightboxIndex].title}
              </p>
              <p className="text-sm text-white/60">
                {filtered[lightboxIndex].category}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
            Like What You See?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70">
            Let us create something custom for you. Get a free quote today.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <Link href="/quote">
              Request a Free Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
