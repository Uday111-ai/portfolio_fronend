const skillCategories = [
  {
    category: "Programming Languages",
    skills: ["Python", "C", "JavaScript"],
  },
  {
    category: "Data Structures & Algorithms",
    skills: ["Arrays", "Strings", "Linked Lists", "Trees", "Graphs", "Recursion", "Dynamic Programming"],
  },
  {
    category: "AI/ML Tools & Libraries",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Django", "Git"],
  },
  {
    category: "Soft Skills",
    skills: ["Leadership", "Communication", "Problem Solving", "Adaptability", "Time Management"],
  },

]

export default function SkillsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="mb-16 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Skills & Expertise</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          A comprehensive overview of technical capabilities across machine learning, software development, and data
          science.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {skillCategories.map((category) => (
          <div
            key={category.category}
            className="rounded-xl border border-border bg-card p-8 hover:border-primary transition-all duration-300"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">{category.category}</h2>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-sm text-sm font-medium border border-primary/20 hover:border-primary transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Currently Learning Section */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-8 md:p-10">
        <h2 className="text-xl font-bold text-foreground mb-3">Currently Learning</h2>
        <p className="text-lg text-muted-foreground">
          LLMs, RAG Pipelines, LangChain, and Vector Databases (FAISS/Chroma) for building scalable AI systems
        </p>
      </div>
    </div>
  )
}
