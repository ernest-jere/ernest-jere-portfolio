import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Layers,
  Terminal,
  FileCode2,
  Cpu,
  Component,
  PenTool,
  Image,
  BookOpen,
  GitBranch,
  Monitor,
  Rocket,
  BarChart3,
  Braces,
  Workflow
} from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "design", label: "Design & Prepress" },
  { id: "tool", label: "Tools & Automation" }
];

const SKILL_SET = [
  {
    name: "Design-to-Code Automation",
    badge: "Token Pipeline",
    detail: "Node.js build-tokens.js",
    category: "tool",
    icon: Workflow,
    featured: true
  },
  {
    name: "ReactJS",
    badge: "Core Stack",
    detail: "Component Architecture",
    category: "frontend",
    icon: Code2
  },
  {
    name: "JavaScript",
    badge: "Core Stack",
    detail: "ES6+ & Async APIs",
    category: "frontend",
    icon: Braces
  },
  {
    name: "TypeScript",
    badge: "Production",
    detail: "Type-Safe UI",
    category: "frontend",
    icon: FileCode2
  },
  {
    name: "Tailwind CSS",
    badge: "Design Systems",
    detail: "v4 @theme Tokens",
    category: "frontend",
    icon: Palette
  },
  {
    name: "HTML / CSS",
    badge: "Core Stack",
    detail: "Semantic & Grid",
    category: "frontend",
    icon: Layers
  },
  {
    name: "D3.js",
    badge: "Production",
    detail: "Data Visualization",
    category: "frontend",
    icon: BarChart3
  },
  {
    name: "Figma",
    badge: "Design Systems",
    detail: "Variables & Libraries",
    category: "design",
    icon: Component
  },
  {
    name: "DTP / Prepress",
    badge: "Production",
    detail: "Print & Preflight QA",
    category: "design",
    icon: BookOpen
  },
  {
    name: "InDesign",
    badge: "Production",
    detail: "Editorial Layout",
    category: "design",
    icon: BookOpen
  },
  {
    name: "Illustrator",
    badge: "Production",
    detail: "Vector & Branding",
    category: "design",
    icon: PenTool
  },
  {
    name: "Photoshop",
    badge: "Production",
    detail: "Retouching & Assets",
    category: "design",
    icon: Image
  },
  {
    name: "Vite",
    badge: "Core Stack",
    detail: "Fast Build Tooling",
    category: "tool",
    icon: Cpu
  },
  {
    name: "Git / GitHub",
    badge: "Core Stack",
    detail: "Version Control",
    category: "tool",
    icon: GitBranch
  },
  {
    name: "Vercel",
    badge: "Production",
    detail: "CI/CD Deployment",
    category: "tool",
    icon: Rocket
  },
  {
    name: "VS Code",
    badge: "Core Stack",
    detail: "Dev Environment",
    category: "tool",
    icon: Monitor
  }
];

export const SkillSet = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? SKILL_SET
      : SKILL_SET.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-foreground">
          My <span className="text-primary">Skills</span>
        </h2>
        <p className="text-center text-foreground/70 mb-8 max-w-2xl mx-auto text-sm md:text-base">
          Bridging high-precision print production and design systems with modern frontend engineering.
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-card text-foreground/80 border-border hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 16-Card Symmetric Theme-Adaptive Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => {
            const IconComponent = skill.icon || Terminal;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                viewport={{ once: true }}
                className={`group p-5 rounded-xl bg-card border card-hover flex flex-col items-center text-center justify-between gap-3 transition-colors duration-200 hover:border-primary/60 ${
                  skill.featured ? "border-primary/50" : "border-border"
                }`}
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                  <IconComponent size={22} />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-semibold text-sm md:text-base text-foreground leading-snug">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-foreground/65">{skill.detail}</p>
                  <span
                    className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      skill.featured
                        ? "bg-primary/15 text-primary border-primary/30"
                        : "bg-background text-foreground/75 border-border"
                    }`}
                  >
                    {skill.badge}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
