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
  "Structural",
  "Decorative",
  "Repairs",
]

const galleryItems: GalleryItem[] = [
  {
    src: "",
    alt: "Custom staircase railing",
    category: "Railings",
    title: "Custom Staircase Railing",
  },
  {
    src: "",
    alt: "Driveway entry gate",
    category: "Gates",
    title: "Driveway Entry Gate",
  },
  {
    src: "",
    alt: "Custom steel brackets",
    category: "Custom Fabrication",
    title: "Custom Steel Brackets",
  },
  {
    src: "",
    alt: "Structural steel beams",
    category: "Structural",
    title: "Structural Steel Beams",
  },
  {
    src: "",
    alt: "Decorative metal sign",
    category: "Decorative",
    title: "Decorative Metal Sign",
  },
  {
    src: "",
    alt: "Weld repair on railing",
    category: "Repairs",
    title: "Railing Weld Repair",
  },
  {
    src: "",
    alt: "Balcony railing",
    category: "Railings",
    title: "Balcony Railing",
  },
  {
    src: "",
    alt: "Garden gate",
    category: "Gates",
    title: "Custom Garden Gate",
  },
  {
    src: "",
    alt: "Metal table base",
    category: "Custom Fabrication",
    title: "Metal Table Base",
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
