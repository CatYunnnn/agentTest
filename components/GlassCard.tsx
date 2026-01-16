"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  delay?: number;
}

const GlassCard = ({
  children,
  className,
  glow = false,
  delay = 0,
}: GlassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
      className={cn(
        "glass p-6 rounded-2xl transition-colors duration-300 cursor-pointer",
        glow && "hover:shadow-gold-glow hover:border-accent-gold/30",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
