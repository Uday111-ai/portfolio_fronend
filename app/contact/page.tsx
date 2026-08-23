"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: "", // honeypot — real visitors never see or fill this field
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setErrorMessage(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Something went wrong. Please try again.")
      }

      setStatus("success")
      setFormData({ name: "", email: "", message: "", company: "" })
    } catch (error) {
      setStatus("error")
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.")
    } finally {
      setTimeout(() => setStatus("idle"), 5000)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Get in Touch</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Always interested in discussing projects, opportunities, or tech. Reach out anytime.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {/* Contact Form */}
        <div className="rounded-xl border border-border bg-card p-8 md:p-10">
          <h2 className="text-2xl font-bold text-foreground mb-8">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot field — hidden from real visitors, catches basic bots */}
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden"
            />
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                placeholder="Your message..."
              />
            </div>
            <Button type="submit" size="lg" className="w-full gap-2" disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : status === "success" ? "✓ Message Sent!" : status === "error" ? "Failed — Try Again" : "Send Message"}
              {status === "idle" && <ArrowRight size={20} />}
            </Button>
            {status === "success" && (
              <p className="text-sm text-green-500 text-center mt-2">Thanks! I&apos;ll get back to you within 24 hours.</p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-500 text-center mt-2">
                {errorMessage || "Something went wrong. Please try again or email me directly."}
              </p>
            )}
          </form>
        </div>

        {/* Direct Contact */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-8">Direct Links</h2>
          <div className="space-y-4">
            <a
              href="mailto:guday6296@gmail.com"
              className="flex items-center gap-4 p-6 rounded-xl border border-border hover:border-primary bg-card hover:bg-card/50 transition-all group"
            >
              <div className="p-3 bg-primary/10 text-primary rounded-lg group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Email</h3>
                <p className="text-sm text-muted-foreground">guday6296@gmail.com</p>
              </div>
            </a>

            <a
              href="https://github.com/Uday111-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-xl border border-border hover:border-primary bg-card hover:bg-card/50 transition-all group"
            >
              <div className="p-3 bg-primary/10 text-primary rounded-lg group-hover:scale-110 transition-transform">
                <Github size={24} />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">GitHub</h3>
                <p className="text-sm text-muted-foreground">github.com/Uday111-ai</p>
              </div>
            </a>

            <a
              href="https://in.linkedin.com/in/uday-maddheshiya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-xl border border-border hover:border-primary bg-card hover:bg-card/50 transition-all group"
            >
              <div className="p-3 bg-primary/10 text-primary rounded-lg group-hover:scale-110 transition-transform">
                <Linkedin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">LinkedIn</h3>
                <p className="text-sm text-muted-foreground">linkedin.com/in/uday-maddheshiya</p>
              </div>
            </a>

            <a
              href="https://leetcode.com/u/Uday_Gupta111/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-xl border border-border hover:border-primary bg-card hover:bg-card/50 transition-all group"
            >
              <div className="p-3 bg-primary/10 text-primary rounded-lg group-hover:scale-110 transition-transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">LeetCode</h3>
                <p className="text-sm text-muted-foreground">leetcode.com/u/Uday_Gupta111</p>
              </div>
            </a>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                I aim to respond to all messages within 24 hours. Feel free to reach out on any platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
