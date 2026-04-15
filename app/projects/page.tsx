import { Github, ExternalLink } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "RAG-Based Document Q&A System",
    description: "Context-aware chatbot that delivers intelligent responses from user-provided documents",
    problem: "Users needed a way to quickly query and extract insights from uploaded documents without reading through entire files",
    work: "Built a RAG-based chatbot using LangChain and vector databases (FAISS/Chroma) to enable context-aware question answering from user-provided documents. Automates knowledge retrieval for study, research, and support use cases.",
    outcome: "Enables instant, accurate knowledge retrieval from documents for study, research, and support scenarios",
    techStack: ["Python", "LangChain", "FAISS", "Chroma", "LLMs", "RAG"],
    impact: "Context-Aware AI Q&A",
    github: "https://github.com/Uday111-ai/RAG-multi-agent-chatbot",
  },
  {
    id: 2,
    title: "End-to-End ML Pipeline – House Price Prediction",
    description: "Scalable ML pipeline with data preprocessing, feature engineering, and model tuning",
    problem: "Predicting house prices accurately requires a robust, reproducible pipeline with proper experiment tracking",
    work: "Built a scalable ML pipeline covering data preprocessing, feature engineering, and hyperparameter tuning. Used Random Forest as the primary model and tracked all experiments with MLflow for reproducibility.",
    outcome: "Achieved 0.85 R² score using Random Forest with full experiment tracking via MLflow",
    techStack: ["Python", "Scikit-learn", "MLflow", "Pandas", "Streamlit"],
    impact: "0.85 R² Score",
    github: "https://github.com/Uday111-ai/house-price-prediction-streamlit",
    live: "https://yourhousedemand.streamlit.app/",
  },
  {
    id: 3,
    title: "Sales Demand Forecasting",
    description: "Random Forest model to predict monthly sales using historical retail data",
    problem: "Retailers needed accurate monthly sales predictions to optimize inventory and reduce waste",
    work: "Built a Random Forest model to predict monthly sales using historical retail data with time-based and lag features. Performed feature engineering to capture seasonality and trends.",
    outcome: "Achieved ~0.64 R² accuracy on monthly sales predictions using engineered time-series features",
    techStack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Random Forest"],
    impact: "~0.64 R² Accuracy",
    github: "https://github.com/Uday111-ai/FUTURE_ML_01",
  },
]

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="mb-16 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Projects</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          A curated selection of projects demonstrating problem-solving, technical depth, and real-world impact. Each
          project represents a complete journey from problem identification to deployment and measurable outcomes.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group rounded-xl border border-border bg-card hover:border-primary transition-all duration-300 overflow-hidden hover:shadow-lg"
          >
            <div className="p-8 md:p-10">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{project.title}</h2>
                <p className="text-base text-muted-foreground">{project.description}</p>
              </div>

              {/* Impact Badge */}
              <div className="inline-block mb-6 px-4 py-2 bg-primary/10 text-primary rounded-lg font-semibold text-sm">
                {project.impact}
              </div>

              {/* Problem, Work, Outcome */}
              <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-border">
                <div>
                  <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide text-muted-foreground">
                    Problem
                  </h3>
                  <p className="text-muted-foreground text-lg">{project.problem}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide text-muted-foreground">
                    Solution
                  </h3>
                  <p className="text-muted-foreground text-lg">{project.work}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide text-muted-foreground">
                    Outcome
                  </h3>
                  <p className="text-muted-foreground text-lg">{project.outcome}</p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-3 text-base">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium text-lg"
                >
                  <Github size={18} />
                  View Code
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium text-lg"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
