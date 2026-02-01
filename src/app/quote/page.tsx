"use client"

import { useState, type FormEvent } from "react"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Send,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

const serviceOptions = [
  "Custom Fabrication",
  "Welding Services",
  "Railings & Handrails",
  "Gates & Fencing",
  "Structural Steel",
  "Custom Brackets & Hardware",
  "Decorative Metalwork",
  "Repairs & Maintenance",
  "Other",
]

export default function QuotePage() {
  const [submitted, setSubmitted] = useState(false)
  const [service, setService] = useState("")

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <>
        <section className="bg-primary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Quote Request
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
              Thank You!
            </h1>
          </div>
        </section>
        <section className="py-20">
          <div className="mx-auto max-w-xl px-4 text-center sm:px-6 lg:px-8">
            <CheckCircle className="mx-auto h-16 w-16 text-brand" />
            <h2 className="mt-6 text-2xl font-bold text-primary">
              Your Quote Request Has Been Received
            </h2>
            <p className="mt-4 text-muted-foreground">
              We&apos;ll review your project details and get back to you within
              one business day. If your project is urgent, give us a call.
            </p>
            <Button asChild className="mt-8 bg-brand text-brand-foreground hover:bg-brand/90">
              <a href="tel:+12036678835">
                <Phone className="mr-2 h-4 w-4" />
                Call (203) 667-8835
              </a>
            </Button>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Get Started
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
            Request a Free Quote
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/70">
            Tell us about your project and we&apos;ll provide a detailed
            estimate at no cost.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="John Smith"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="(203) 667-8835"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Needed *</Label>
                    <Select value={service} onValueChange={setService} required>
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceOptions.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Project Location</Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="City, State or address"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Project Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    required
                    rows={6}
                    placeholder="Describe your project in detail. Include dimensions, materials, timeline, and any other relevant information..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="photos">Reference Photos (optional)</Label>
                  <Input
                    id="photos"
                    name="photos"
                    type="file"
                    multiple
                    accept="image/*"
                    className="file:mr-4 file:rounded-md file:border-0 file:bg-brand/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand hover:file:bg-brand/20"
                  />
                  <p className="text-xs text-muted-foreground">
                    Upload photos of the area, existing metalwork, or reference
                    images. Max 5 files, 10MB each.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeline">Preferred Timeline</Label>
                  <Select>
                    <SelectTrigger id="timeline">
                      <SelectValue placeholder="When do you need this done?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asap">As soon as possible</SelectItem>
                      <SelectItem value="1-2weeks">1-2 weeks</SelectItem>
                      <SelectItem value="1month">Within a month</SelectItem>
                      <SelectItem value="flexible">Flexible / No rush</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-brand text-brand-foreground hover:bg-brand/90 sm:w-auto"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Submit Quote Request
                </Button>
              </form>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary">
                    Contact Information
                  </h3>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-brand" />
                      <div>
                        <p className="text-sm font-medium">Phone</p>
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
                        <p className="text-sm font-medium">Business Hours</p>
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
                      "Transparent, competitive pricing",
                      "Expert recommendations included",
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
