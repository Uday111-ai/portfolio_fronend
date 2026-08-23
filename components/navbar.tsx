"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "./theme-toggle"

export default function Navbar() {
  const pathname = usePathname()
  const isActive = (path: string) => pathname === path

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-2xl text-foreground hover:text-primary transition-colors">
            Uday Maddheshiya
          </Link>

          <div className="flex items-center gap-1 sm:gap-4">
            <Link
              href="/"
              className={`text-lg font-medium transition-colors px-3 py-2 rounded-md ${isActive("/") ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
            >
              Home
            </Link>
            <Link
              href="/projects"
              className={`text-lg font-medium transition-colors px-3 py-2 rounded-md ${isActive("/projects") ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
            >
              Projects
            </Link>
            <Link
              href="/services"
              className={`text-lg font-medium transition-colors px-3 py-2 rounded-md ${isActive("/services") ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
            >
              Services
            </Link>
            <Link
              href="/skills"
              className={`text-lg font-medium transition-colors px-3 py-2 rounded-md ${isActive("/skills") ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
            >
              Skills
            </Link>
            <Link
              href="/about"
              className={`text-lg font-medium transition-colors px-3 py-2 rounded-md ${isActive("/about") ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`text-lg font-medium transition-colors px-3 py-2 rounded-md ${isActive("/contact") ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
            >
              Contact
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
