
import React, { useState, useRef, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);

  const projects = [
    {
      title: "PredictPD+",
      description: "Engineered an ML research system (Final Year Project) to forecast Parkinson's disease progression from longitudinal proteomic/peptidomic biomarkers. Built a heterogeneous ensemble (Elastic Net, Random Forest, XGBoost) achieving 34.61% SMAPE on short-term UPDRS-III motor score prediction. Integrated SHAP-based Explainable AI (XAI) for clinical interpretability and biomarker identification.",
      technologies: ["Python", "LightGBM", "XGBoost", "SHAP", "Scikit-learn"],
      links: {
        github: "",
        external: "#"
      },
      date: "Sep 2025 – May 2026",
      type: "Featured Project"
    },
    {
      title: "Redactor",
      description: "Built an offline desktop GUI application using PyQt6 to automate PII detection and redaction in PDF and DOCX files at 0.5 pages/second with 85% entity-level recall. Integrated Microsoft Presidio and spaCy NLP models for identifying sensitive entities (SSNs, IBANs, names). Implemented format-specific redaction pipelines and JSON audit logs for compliance tracking.",
      technologies: ["Python", "PyQt6", "spaCy", "Microsoft Presidio", "Document Pipelines"],
      links: {
        github: "https://github.com/m-umer-mustafa/redactor",
        external: "#"
      },
      date: "Feb 2026 – Mar 2026",
      type: "Featured Project"
    },
    {
      title: "ReConnect",
      description: "Architected a full-stack lost-and-found web platform with secure authentication, real-time data sync, and a complex claim-workflow backend via Supabase. Managed relational database schemas across 4 tables with asynchronous state transitions. Built a responsive, mobile-first frontend with a unified token-driven theme system.",
      technologies: ["React 18", "TypeScript", "Tailwind CSS", "Supabase", "REST API"],
      links: {
        github: "https://github.com/m-umer-mustafa/ReConnect-lost-and-found",
        external: "https://re-connect-lost-and-found.vercel.app"
      },
      date: "Jan 2026 – Feb 2026",
      type: "Featured Project"
    },
    {
      title: "Multimodal RAG & Semantic Search Engine",
      description: "Developed a multimodal Retrieval-Augmented Generation (RAG) pipeline using FAISS, Sentence-BERT, and CLIP achieving MAP of 0.847 and Recall@5 of 0.91. Trained a BERT Cross-Encoder on Amazon ESCI dataset for semantic product ranking with NDCG@5 of 0.940. Integrated a 4-bit quantized Phi-3.5-mini LLM with Chain-of-Thought prompting for context-aware multimodal responses.",
      technologies: ["Python", "PyTorch", "FAISS", "Sentence-BERT", "CLIP", "RAG"],
      links: {
        github: "",
        external: "#"
      },
      date: "Oct 2025 – Nov 2025",
      type: "AI/ML Project"
    },
    {
      title: "Multilingual Conversational Commerce LLM",
      description: "Designed a scalable conversational backend for live e-commerce, integrating Llama-3.2 and Alif 1.0 LLMs with a RAG pipeline for real-time product retrieval. Built a FAISS-based vector memory layer for multi-turn dialogue in Roman Urdu and English. Exposed an async API interface enabling admins to generate automation scripts via a natural language coding agent.",
      technologies: ["Python", "Llama-3.2", "RAG", "FAISS", "LangChain"],
      links: {
        github: "https://github.com/m-umer-mustafa/ecommerce_chatbot",
        external: "#"
      },
      date: "Oct 2025 – Nov 2025",
      type: "Personal Project"
    },
    {
      title: "Pakistan Pulse News",
      description: "Built a high-performance news aggregator using React 18 and TanStack Query for advanced server-state management and efficient data caching. Engineered complex UI components including infinite scrolling and category-based filtering. Implemented robust frontend error handling and fallback mechanisms for API outage resilience.",
      technologies: ["React 18", "TypeScript", "TanStack Query", "HTML5", "CSS3"],
      links: {
        github: "https://github.com/m-umer-mustafa/pulse-report",
        external: "https://pulse-report-five.vercel.app"
      },
      date: "Jun 2025 – Jul 2025",
      type: "Personal Project"
    },
    {
      title: "Low-Resource Language LLM Research",
      description: "Conducted a comparative analysis of sequence-to-sequence architectures (RNN, LSTM, Transformer) for Urdu poetry generation across 121,716 training sequences. Ran ablation studies across 9 model-optimizer configurations, achieving minimum perplexity of 496.69 and peak accuracy of 11.57%. Evaluated performance-speed tradeoffs, balancing training convergence against validation loss.",
      technologies: ["Python", "PyTorch", "TensorFlow", "Transformers", "LSTM", "NLP"],
      links: {
        github: "",
        external: "#"
      },
      date: "Sep 2025 – Oct 2025",
      type: "Personal Project"
    },
    {
      title: "Gym Manager System",
      description: "Developed a comprehensive gym management application using C#, .NET framework, and MySQL database. Implemented features for membership tracking, class scheduling, and payment processing. Designed a user-friendly interface for both staff and clients.",
      technologies: ["C#", ".NET", "MySQL", "Windows Forms", "Database Design"],
      links: {
        github: "",
        external: "#"
      },
      type: "Academic Project"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = projectRefs.current.findIndex(ref => ref === entry.target);
            if (index !== -1) {
              setActiveProject(index);
            }
          }
        });
      },
      { threshold: 0.95 }
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full mx-auto lg:ml-80">
        <div className="space-y-16">
          {/* Section Header */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold portfolio-heading">
              <span className="text-portfolio-accent font-mono text-base sm:text-lg md:text-xl mr-2 sm:mr-4">03.</span>
              Some Things I've Built
            </h2>
            <div className="w-32 h-px bg-portfolio-border"></div>
          </div>

          {/* Projects List */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <div 
                key={index}
                ref={(el) => projectRefs.current[index] = el}
                className={`transition-all duration-500 ease-out ${
                  activeProject === index 
                    ? 'project-card-active' 
                    : 'project-card-inactive'
                }`}
              >
                <div className="portfolio-card group cursor-pointer">
                  <div className="space-y-6">
                    <div>
                      <p className="text-portfolio-accent font-mono text-sm mb-2">
                        {project.type || "Featured Project"}
                      </p>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold portfolio-heading mb-4 group-hover:text-portfolio-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      {project.date && (
                        <p className="text-portfolio-text-muted font-mono text-xs mb-2">
                          {project.date}
                        </p>
                      )}
                    </div>

                    <p className="portfolio-text text-base sm:text-lg leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge 
                          key={tech} 
                          variant="outline"
                          className="border-portfolio-border text-portfolio-text-muted font-mono text-xs hover:border-portfolio-accent hover:text-portfolio-accent transition-colors duration-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex space-x-4 pt-4">
                      {project.links.github && project.links.github !== "" && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-portfolio-text-muted hover:text-portfolio-accent transition-all duration-300 hover:scale-110"
                          aria-label="GitHub Repository"
                        >
                          <Github className="w-6 h-6" />
                        </a>
                      )}

                      {project.links.external !== "#" && (
                        <a
                          href={project.links.external}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-portfolio-text-muted hover:text-portfolio-accent transition-all duration-300 hover:scale-110"
                          aria-label="External Link"
                        >
                          <ExternalLink className="w-6 h-6" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* More Projects CTA */}
          <div className="text-center pt-16">
            <a
              href="https://github.com/m-umer-mustafa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-portfolio-accent hover:text-portfolio-accent-dim font-mono border border-portfolio-accent hover:border-portfolio-accent-dim px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              <span>View More Projects</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
