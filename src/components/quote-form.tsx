"use client"

import { useState, type FormEvent } from "react"
import { Send, CheckCircle, Phone } from "lucide-react"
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

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false)
  const [service, setService] = useState("")

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-xl border bg-card p-12 text-center">
        <CheckCircle className="h-16 w-16 text-brand" />
        <h3 className="mt-6 text-2xl font-bold text-primary">
          Quote Request Received!
        </h3>
        <p className="mt-3 max-w-md text-muted-foreground">
          We&apos;ll review your project and get back to you within one business
          day. For urgent projects, call us directly.
        </p>
        <Button
          asChild
          className="mt-6 bg-brand text-brand-foreground hover:bg-brand/90"
        >
          <a href="tel:+12036678835">
            <Phone className="mr-2 h-4 w-4" />
            Call (203) 667-8835
          </a>
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" name="name" required placeholder="John Smith" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(203) 555-1234"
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
        <Label htmlFor="description">Project Description *</Label>
        <Textarea
          id="description"
          name="description"
          required
          rows={5}
          placeholder="Describe your project - dimensions, materials, timeline, any details that help us give you an accurate quote..."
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
  )
}
