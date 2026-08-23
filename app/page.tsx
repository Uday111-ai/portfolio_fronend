import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Github, FileText, ArrowRight, Mail, ExternalLink, Sparkles, Bot, Workflow } from "lucide-react"

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Uday Maddheshiya
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              B.Tech Computer Science student passionate about machine learning, data science, and full-stack development.
              Transforming complex problems into elegant solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/projects">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  View My Work
                  <ArrowRight size={20} />
                </Button>
              </Link>
              <a href="https://github.com/Uday111-ai" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 bg-transparent">
                  <Github size={20} />
                  GitHub
                </Button>
              </a>
              <a href="https://drive.google.com/file/d/1MrHaYhkupRG9fszDlZqZze9hxpftl9_u/view?usp=drive_link" download>
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 bg-transparent">
                  <FileText size={20} />
                  Resume
                </Button>
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end order-1 md:order-2">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary blur-2xl opacity-20 animate-pulse" />
              <div className="relative w-full h-full rounded-2xl rotate-3 hover:rotate-0 transition-transform duration-300 overflow-hidden border border-border shadow-2xl bg-card">
                <Image
                  src="/profile-pic.jpeg"
                  alt="Uday Maddheshiya"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-20 border-y border-border">
        <div>
          <div className="text-4xl font-bold text-primary mb-3">3+</div>
          <p className="text-muted-foreground">Featured Projects</p>
        </div>
        <div>
          <div className="text-4xl font-bold text-primary mb-3">8+</div>
          <p className="text-muted-foreground">Technical Skills</p>
        </div>
        <div>
          <div className="text-4xl font-bold text-primary mb-3">2+</div>
          <p className="text-muted-foreground">Years Building</p>
        </div>
      </div>

      {/* Featured Projects Preview */}
      <div className="py-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Featured Projects</h2>
            <p className="text-muted-foreground">Showcasing problem-solving and technical depth</p>
          </div>
          <Link
            href="/projects"
            className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
          >
            View all
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Project 1 */}
          <div className="group rounded-xl border border-border bg-card hover:border-primary transition-all duration-300 p-6 hover:shadow-lg">
            <h3 className="text-xl font-bold text-foreground mb-2">RAG-Based Document Q&A System</h3>
            <p className="text-base text-muted-foreground mb-4">
              Context-aware chatbot that delivers intelligent responses from user-provided documents using LangChain and vector databases.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Python</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">LangChain</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">RAG</span>
            </div>
            <a
              href="https://github.com/Uday111-ai/RAG-multi-agent-chatbot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2"
            >
              View Project
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Project 2 */}
          <div className="group rounded-xl border border-border bg-card hover:border-primary transition-all duration-300 p-6 hover:shadow-lg">
            <h3 className="text-xl font-bold text-foreground mb-2">House Price Prediction Pipeline</h3>
            <p className="text-base text-muted-foreground mb-4">
              Scalable ML pipeline with data preprocessing, feature engineering, and model tuning achieving 0.85 R² score.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Python</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Scikit-learn</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">MLflow</span>
            </div>
            <div className="flex items-center justify-between">
              <a
                href="https://github.com/Uday111-ai/house-price-prediction-streamlit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2"
              >
                View Project
                <ArrowRight size={16} />
              </a>
              <a
                href="https://yourhousedemand.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Services Preview */}
      <div className="py-20 border-t border-border">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Services / What I Offer</h2>
            <p className="text-muted-foreground">AI-powered websites, agents, and automation — built to ship</p>
          </div>
          <Link
            href="/services"
            className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
          >
            View all
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-border bg-card p-6 hover:border-primary transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Sparkles size={20} />
            </div>
            <h3 className="font-bold text-foreground mb-2">AI Website Generation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Prompt-to-website builds — responsive, fast, and deployed live on Vercel.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 hover:border-primary transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Bot size={20} />
            </div>
            <h3 className="font-bold text-foreground mb-2">Custom AI Agents</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tool-calling agents and RAG chatbots built for real, production workflows.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 hover:border-primary transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Workflow size={20} />
            </div>
            <h3 className="font-bold text-foreground mb-2">Workflow Automation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Connecting apps and data sources into a single reliable, hands-off pipeline.
            </p>
          </div>
        </div>
      </div>

      {/* Skills Preview */}
      <div className="py-20 border-t border-border">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Skills & Expertise</h2>
            <p className="text-muted-foreground">Technologies and tools I work with</p>
          </div>
          <Link
            href="/skills"
            className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
          >
            View all
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-xl border border-border bg-card p-6 hover:border-primary transition-all duration-300">
            <h3 className="font-bold text-foreground mb-3">Programming</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Python</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">C</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">JavaScript</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 hover:border-primary transition-all duration-300">
            <h3 className="font-bold text-foreground mb-3">DSA</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Trees</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Graphs</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">DP</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Hashing</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 hover:border-primary transition-all duration-300">
            <h3 className="font-bold text-foreground mb-3">AI/ML Tools</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">LLMs</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">RAG</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">LangChain</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 hover:border-primary transition-all duration-300">
            <h3 className="font-bold text-foreground mb-3">Libraries</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Pandas</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">Scikit-learn</span>
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm font-medium rounded">NumPy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="py-20 border-t border-border">
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-8 md:p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Let&apos;s Connect</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Interested in collaborating or have an opportunity? I&apos;m always open to discussing AI/ML projects and new ideas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:guday6296@gmail.com">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                <Mail size={20} />
                Send Email
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 bg-transparent">
                Contact Page
                <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
