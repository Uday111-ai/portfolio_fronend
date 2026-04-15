export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="mb-16 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">About Me</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Passionate technologist focused on building intelligent systems and solving complex problems through code.
        </p>
      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-3 gap-12 mb-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Education & Background</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm pursuing a B.Tech in Computer Science with specialization in AI & ML, building strong foundations in
              data structures, algorithms, and machine learning. My journey combines academic rigor with practical
              engineering experience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Technical Philosophy</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I believe in the intersection of scientific rigor and practical engineering—building systems that not only
              work well but scale effectively. I'm focused on understanding production ML systems and deploying models
              at scale.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">What I'm Seeking</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm actively looking for internship or entry-level positions in machine learning, data engineering, or
              software development. I'm eager to contribute to meaningful projects while learning from experienced teams
              and growing as both developer and problem-solver.
            </p>
          </section>
        </div>

        {/* Quick Facts Sidebar */}
        <div className="rounded-xl border border-border bg-card p-8 h-fit">
          <h3 className="text-xl font-bold text-foreground mb-6">Quick Facts</h3>
          <ul className="space-y-4">
            <li>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-semibold text-lg text-foreground">Gorakhpur, India</p>
            </li>
            <li>
              <p className="text-sm text-muted-foreground">Graduation</p>
              <p className="font-semibold text-lg text-foreground">B.Tech CSE (AI & ML) 2027</p>
            </li>
            <li>
              <p className="text-sm text-muted-foreground">Experience</p>
              <p className="font-semibold text-lg text-foreground">2+ years with ML projects</p>
            </li>
            <li>
              <p className="text-sm text-muted-foreground">Open To</p>
              <p className="font-semibold text-lg text-foreground">Relocation & Opportunities</p>
            </li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-8 md:p-10 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-3">Let's Work Together</h2>
        <p className="text-muted-foreground mb-6 text-lg">
          Interested in discussing projects, opportunities, or tech? Feel free to reach out.
        </p>
        <a href="/contact" className="text-primary hover:text-primary/80 transition-colors font-semibold">
          Send me a message →
        </a>
      </div>
    </div>
  )
}
