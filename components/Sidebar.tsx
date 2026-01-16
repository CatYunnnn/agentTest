"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  User,
  Linkedin,
  Twitter,
  Github,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "/", icon: LayoutDashboard },
  { name: "Projects", href: "/projects", icon: Briefcase },
  { name: "Articles", href: "/articles", icon: FileText },
  { name: "About", href: "/about", icon: User },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-border flex flex-col p-8 z-50">
      <div className="mb-12">
        <h1 className="text-3xl font-bold gold-text-gradient italic">Y.L</h1>
      </div>

      <nav className="flex-1 space-y-4">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "group relative flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ease-out border border-transparent",
              pathname === item.href
                ? "bg-accent-gold/10 text-accent-gold border-accent-gold/20 shadow-gold-glow"
                : "text-gray-400 hover:text-white/90 hover:bg-white/5"
            )}
          >
            <item.icon
              size={20}
              className={cn(
                "transition-transform duration-200",
                pathname === item.href ? "scale-110" : "group-hover:scale-110"
              )}
            />
            <span className="font-medium">{item.name}</span>
            {pathname === item.href && (
              <motion.div
                layoutId="active-pill"
                className="absolute left-0 w-1 h-6 bg-accent-gold rounded-r-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-8 border-t border-border flex items-center space-x-4">
        <a
          href="#"
          className="p-2 rounded-lg bg-card hover:bg-accent-gold/10 hover:text-accent-gold transition-all cursor-pointer"
        >
          <Linkedin size={20} />
        </a>
        <a
          href="#"
          className="p-2 rounded-lg bg-card hover:bg-accent-gold/10 hover:text-accent-gold transition-all cursor-pointer"
        >
          <Twitter size={20} />
        </a>
        <a
          href="#"
          className="p-2 rounded-lg bg-card hover:bg-accent-gold/10 hover:text-accent-gold transition-all cursor-pointer"
        >
          <Github size={20} />
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
