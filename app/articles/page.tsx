"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const articles = [
  {
    title: "The Future of Frontend: Server Components and Beyond",
    excerpt:
      "Exploring the shift towards server-side rendering and its impact on the modern web ecosystem.",
    date: "Dec 12, 2025",
    readTime: "8 min read",
    tag: "Next.js",
  },
  {
    title: "Mastering Flutter Micro-animations",
    excerpt:
      "How to breathe life into your mobile applications using Flutter's powerful animation controllers.",
    date: "Nov 28, 2025",
    readTime: "12 min read",
    tag: "Flutter",
  },
  {
    title: "Building Scalable Architecture with Kotlin",
    excerpt:
      "Deep dive into clean architecture principles applied to native Android development.",
    date: "Oct 15, 2025",
    readTime: "15 min read",
    tag: "Android",
  },
];

export default function ArticlesPage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      <div className="space-y-4">
        <h1 className="text-4xl font-bold gold-text-gradient">Articles</h1>
        <p className="text-gray-400 max-w-2xl">
          Thoughts on software engineering, UI design, and the latest trends in
          technology.
        </p>
      </div>

      <div className="space-y-6">
        {articles.map((article, index) => (
          <GlassCard
            key={article.title}
            delay={index * 0.1}
            className="group hover:border-accent-gold/20"
            glow
          >
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center space-x-4 text-xs font-mono text-gray-500 uppercase tracking-widest">
                  <span className="text-accent-gold">{article.tag}</span>
                  <span className="flex items-center">
                    <Calendar size={12} className="mr-1" /> {article.date}
                  </span>
                  <span className="flex items-center">
                    <Clock size={12} className="mr-1" /> {article.readTime}
                  </span>
                </div>
                <h3 className="text-2xl font-bold group-hover:text-accent-gold transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-sm">{article.excerpt}</p>
              </div>
              <button className="flex items-center space-x-2 text-accent-gold font-bold group-hover:translate-x-2 transition-transform">
                <span>Read More</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </motion.div>
  );
}
