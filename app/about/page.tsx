"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import { Mail, MapPin, Download } from "lucide-react";

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      <div className="space-y-4">
        <h1 className="text-4xl font-bold gold-text-gradient">About Me</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-accent-gold underline underline-offset-8">
              My Journey
            </h2>
            <p className="text-gray-300 leading-relaxed">
              I am a passionate Frontend Engineer with a focus on creating
              immersive digital experiences. With a background in both web and
              mobile development, I strive to bridge the gap between design and
              technology.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My philosophy is centered around user-centric design and
              high-performance code. I believe that every interaction should be
              meaningful and every line of code should be purposeful.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-accent-gold underline underline-offset-8">
              Experience
            </h2>
            <div className="space-y-6">
              {[
                {
                  role: "Senior Frontend Engineer",
                  company: "TechNova Solutions",
                  period: "2022 - Present",
                },
                {
                  role: "Product Developer",
                  company: "Aura Design Studio",
                  period: "2020 - 2022",
                },
                {
                  role: "Junior Developer",
                  company: "WebCraft Apps",
                  period: "2018 - 2020",
                },
              ].map((exp) => (
                <div
                  key={exp.role}
                  className="flex justify-between items-start border-l-2 border-accent-gold/20 pl-6 relative"
                >
                  <div className="absolute w-3 h-3 bg-accent-gold rounded-full -left-[7px] top-1" />
                  <div>
                    <h4 className="font-bold text-xl">{exp.role}</h4>
                    <p className="text-gray-400">{exp.company}</p>
                  </div>
                  <span className="text-sm font-mono text-gray-500">
                    {exp.period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <GlassCard className="space-y-6">
            <div className="aspect-square bg-gray-900 rounded-2xl overflow-hidden flex items-center justify-center">
              <div className="w-24 h-24 bg-accent-gold/20 rounded-full flex items-center justify-center border-2 border-accent-gold/40">
                <span className="text-4xl font-bold gold-text-gradient">
                  Y.L
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail size={18} className="text-accent-gold" />
                <span>contact@yl.dev</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin size={18} className="text-accent-gold" />
                <span>Taipei, Taiwan</span>
              </div>
            </div>
            <button className="w-full py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-accent-gold/10 hover:border-accent-gold/30 hover:text-accent-gold transition-all flex items-center justify-center space-x-2">
              <Download size={18} />
              <span>Download CV</span>
            </button>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
}
