import GlassCard from "@/components/GlassCard";
import { ExternalLink, Github, Code2 } from "lucide-react";

const projects = [
  {
    title: "Quantum Dashboard",
    desc: "A high-performance analytics dashboard for quantum computing simulations.",
    tech: ["React", "TypeScript", "D3.js", "Tailwind"],
    repo: "#",
    demo: "#",
  },
  {
    title: "EcoTrack Mobile",
    desc: "Cross-platform mobile app for tracking personal carbon footprint with real-time data.",
    tech: ["Flutter", "Firebase", "Google Maps API"],
    repo: "#",
    demo: "#",
  },
  {
    title: "Native Tasker",
    desc: "Fully native Android task management app with Jetpack Compose.",
    tech: ["Kotlin", "Jetpack Compose", "Room DB"],
    repo: "#",
    demo: "#",
  },
  {
    title: "Aura AI",
    desc: "Generative AI interface for creative writing and brainstorming.",
    tech: ["Next.js", "OpenAI API", "Framer Motion"],
    repo: "#",
    demo: "#",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold gold-text-gradient">Projects</h1>
        <p className="text-gray-400 max-w-2xl">
          A collection of my work spanning web, mobile, and cross-platform
          development. Each project represents a unique challenge and a
          solution-oriented approach.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <GlassCard
            key={project.title}
            className="flex flex-col h-full border border-white/5 hover:border-accent-gold/20"
            glow
          >
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-white/5 rounded-2xl text-accent-gold">
                  <Code2 size={24} />
                </div>
                <div className="flex space-x-2">
                  <a
                    href={project.repo}
                    className="p-2 hover:text-accent-gold transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.demo}
                    className="p-2 hover:text-accent-gold transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-accent-gold/5 border border-accent-gold/10 rounded-full text-[10px] font-mono uppercase tracking-wider text-accent-gold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
