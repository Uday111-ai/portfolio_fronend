import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Bot, Sparkles, Globe, Workflow, MessageSquareCode, LineChart, ArrowRight, CheckCircle2 } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "AI Website Generation",
    description:
      "Turn a prompt, brief, or rough sketch into a fully working, responsive website — generated and refined with AI-assisted workflows, then hand-tuned for quality.",
    highlights: [
      "Prompt-to-website generation with human quality review",
      "Modern stacks (Next.js, React, Tailwind CSS)",
      "SEO-friendly structure and fast page loads",
      "Deployed live on Vercel with a custom domain",
    ],
  },
  {
    icon: Bot,
    title: "Custom AI Agents & Chatbots",
    description:
      "Task-specific AI agents that automate real workflows — from customer support to internal tooling — built with tool-calling, memory, and reliable guardrails.",
    highlights: [
      "LLM-powered agents with tool/function calling",
      "RAG-based chatbots grounded in your own documents",
      "Voice or chat interfaces, as needed",
      "Production-ready error handling and logging",
    ],
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Automations that remove repetitive manual work — connecting your apps, forms, and data sources into a single reliable pipeline.",
    highlights: [
      "End-to-end automation of manual processes",
      "Integrations with email, spreadsheets, and APIs",
      "Scheduled jobs and event-driven triggers",
      "Clear documentation for handover",
    ],
  },
  {
    icon: Globe,
    title: "Full-Stack Web Development",
    description:
      "Complete web applications — frontend, backend, and deployment — built for real users, not just demos.",
    highlights: [
      "React/Next.js frontends with clean, accessible UI",
      "Node.js/Express or serverless backends",
      "Vercel deployment with proper environment configuration",
      "No unnecessary infrastructure — right-sized for the project",
    ],
  },
  {
    icon: LineChart,
    title: "ML Pipelines & Model Integration",
    description:
      "Machine learning pipelines and model integrations that go from raw data to a usable, deployed prediction or insight.",
    highlights: [
      "Data preprocessing and feature engineering",
      "Model training, evaluation, and tuning",
      "Deployment behind a simple API or dashboard",
      "Experiment tracking for reproducibility",
    ],
  },
  {
    icon: MessageSquareCode,
    title: "Technical Consulting & Support",
    description:
      "Practical guidance on scoping, architecture, or fixing an AI/automation project that's stuck — plus ongoing support after launch.",
    highlights: [
      "Project scoping and technical architecture review",
      "Code review and performance troubleshooting",
      "Post-launch bug fixes and iteration",
      "Clear, jargon-free communication throughout",
    ],
  },
]

const process = [
  {
    step: "01",
    title: "Discovery",
    description: "A short conversation to understand your goals, audience, and constraints.",
  },
  {
    step: "02",
    title: "Plan",
    description: "A clear scope, tech approach, and timeline before any code is written.",
  },
  {
    step: "03",
    title: "Build",
    description: "Iterative development with regular check-ins, not a black-box handoff.",
  },
  {
    step: "04",
    title: "Deploy & Support",
    description: "Live deployment plus documentation and support after launch.",
  },
]

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="mb-16 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Services / What I Offer</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I build AI-powered websites, agents, and automation tools that solve real problems — not just prototypes.
          Here&apos;s how I can help.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <div
              key={service.title}
              className="rounded-xl border border-border bg-card p-8 hover:border-primary transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                <Icon size={24} />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-3">{service.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      {/* Process */}
      <div className="mb-20">
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">How I Work</h2>
          <p className="text-muted-foreground">A simple, transparent process from first message to launch.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {process.map((item) => (
            <div key={item.step} className="rounded-xl border border-border bg-card p-6">
              <div className="text-3xl font-bold text-primary/40 mb-3">{item.step}</div>
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-8 md:p-12 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Have a project in mind?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Tell me what you&apos;re trying to build, and I&apos;ll help you figure out the right approach.
        </p>
        <Link href="/contact">
          <Button size="lg" className="gap-2">
            Start a Conversation
            <ArrowRight size={20} />
          </Button>
        </Link>
      </div>
    </div>
  )
}
