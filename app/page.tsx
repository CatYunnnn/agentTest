"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import {
  Cpu,
  Code2,
  Monitor,
  Smartphone,
  Wrench,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";

const techStack = [
  {
    name: "Frontend",
    items: "React, Next.js, Tailwind CSS",
    icon: Code2,
    desc: "Building high-performance, responsive web interfaces.",
  },
  {
    name: "Cross-Platform",
    items: "Flutter (Dart)",
    icon: Monitor,
    desc: "Creating seamless mobile experiences with Flutter.",
  },
  {
    name: "Mobile",
    items: "Kotlin, Jetpack Compose",
    icon: Smartphone,
    desc: "Native Android development with modern toolkits.",
  },
  {
    name: "Tools",
    items: "Git, Docker, Figma",
    icon: Wrench,
    desc: "Essential tools for the modern development workflow.",
  },
];

const featuredProjects = [
  {
    title: "Bolting Facte",
    tags: ["React", "Flutter"],
    image: "/project1.jpg",
  },
  {
    title: "Futter Samz",
    tags: ["Flutter", "Firebase"],
    image: "/project2.jpg",
  },
];

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="space-y-16 max-w-7xl mx-auto"
    >
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-gray-400 font-mono tracking-widest uppercase py-2 border-y border-border inline-block">
            Frontend Engineer Portfolio / 01.
          </h2>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Building{" "}
            <span className="gold-text-gradient">digital products</span>,
            brands, and experiences.
          </h1>
          <div className="flex items-center space-x-6">
            <button className="px-8 py-4 bg-accent-gold text-black font-bold rounded-xl hover:bg-accent-goldLight transition-all transform hover:scale-x-105 shadow-gold-glow">
              [View Work]
            </button>
            <div className="flex space-x-4 text-sm font-mono text-gray-500 uppercase tracking-widest">
              <span>Next.js</span>
              <span className="text-accent-gold">•</span>
              <span>KOTLIN</span>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-accent-gold to-yellow-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass rounded-3xl overflow-hidden aspect-video flex items-center justify-center p-8">
            <div className="w-full h-full border border-accent-gold/20 rounded-2xl flex items-center justify-center bg-black/40">
              <Cpu className="text-accent-gold" size={120} />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="space-y-8">
        <h3 className="text-2xl font-bold flex items-center space-x-3">
          <span className="w-8 h-[2px] bg-accent-gold" />
          <span>Tech Stack</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => (
            <GlassCard
              key={tech.name}
              glow
              delay={index * 0.1}
              className="space-y-4 border border-white/5 hover:border-accent-gold/20"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-gold/10 flex items-center justify-center text-accent-gold">
                <tech.icon size={24} />
              </div>
              <div>
                <h4 className="font-bold text-accent-gold">{tech.name}</h4>
                <p className="font-semibold text-lg">{tech.items}</p>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                  {tech.desc}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-8 pb-12">
        <h3 className="text-2xl font-bold flex items-center space-x-3">
          <span className="w-8 h-[2px] bg-accent-gold" />
          <span>Featured Projects</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card"
            >
              <div className="aspect-[16/10] bg-gray-900 flex items-center justify-center overflow-hidden">
                <div className="transform group-hover:scale-110 transition-transform duration-700 w-full h-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                  <Code2 className="text-white/10" size={120} />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 p-8 space-y-4 w-full">
                <h4 className="text-2xl font-bold group-hover:text-accent-gold transition-colors">
                  {project.title}
                </h4>
                <div className="flex space-x-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-mono text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute top-4 right-4 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                <div className="p-3 bg-accent-gold rounded-full text-black">
                  <ExternalLink size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
