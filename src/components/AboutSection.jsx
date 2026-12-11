import React from "react";
import { Palette, Code, Workflow, ArrowRight, Download } from "lucide-react";

export const AboutSection = () => {
  const pillars = [
    {
      title: "Design-to-Code Systems",
      description:
        "Automating Figma Variables and W3C tokens into native Tailwind CSS v4 themes for zero-drift handoffs.",
      icon: Workflow
    },
    {
      title: "Frontend Engineering",
      description:
        "Building reactive, accessible React & Vite web apps with live REST APIs, data charts, and clean state architecture.",
      icon: Code
    },
    {
      title: "UI/UX & Print Precision",
      description:
        "Applying 10+ years of prepress grid math, typography, and preflight QA to digital component libraries.",
      icon: Palette
    }
  ];

  return (
    <section id="about" className="py-24 px-4 relative w-full bg-background">
      <div className="container mx-auto max-w-5xl">
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-foreground">
          About <span className="text-primary">Me</span>
        </h2>

        {/* 1. TOP LAYOUT: Two-Column Narrative Bio */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12 text-left">
          <div className="space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary">
              Prepress Precision ➔ Production Code
            </span>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-snug">
              Design Engineering &amp; Frontend Architecture
            </h3>
            <p className="text-foreground/75 leading-relaxed">
              I am a Design Engineer and Frontend Developer holding a{" "}
              <span className="font-semibold text-foreground">
                BSc (Hons) in Computing &amp; IT
              </span>{" "}
              with <span className="font-semibold text-foreground">10+ years of DTP prepress</span>{" "}
              production experience. I specialize in eliminating the translation gap between UI
              design systems and production React code.
            </p>
          </div>

          <div className="space-y-4 text-foreground/75 leading-relaxed md:pt-7">
            <p>
              In print production, I led prepress workflow upgrades and preflight automation that
              cut plate turnaround time by <span className="font-semibold text-foreground">50%</span>{" "}
              and reduced material waste by <span className="font-semibold text-foreground">90%</span>.
            </p>
            <p>
              Today, I bring that exact same systems discipline to digital products—engineering
              custom Node.js compilers (<code className="text-xs">build-tokens.js</code>) that turn
              Figma Component Libraries into multi-theme{" "}
              <span className="font-semibold text-foreground">React &amp; Tailwind CSS v4</span>{" "}
              applications.
            </p>
          </div>
        </div>

        {/* 2. CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-primary text-white font-semibold transition-all duration-300 hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:scale-105 active:scale-95"
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/Ernest Jere_Design Engineer_Frontend Developer_CV"
            download="Ernest Jere_Design Engineer_Frontend Developer_CV"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-card border border-primary text-primary font-semibold transition-all duration-300 hover:bg-primary/10 active:scale-95"
          >
            <span>Download CV</span>
            <Download className="w-4 h-4" />
          </a>
        </div>

        {/* 3. BOTTOM LAYOUT: Theme-Adaptive Core Pillars Grid */}
        <div>
          <h3 className="font-semibold mb-6 text-center text-foreground/60 uppercase text-xs tracking-widest">
            What I Do Best
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {pillars.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group p-6 rounded-2xl bg-card border border-border card-hover flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-primary/60"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold tracking-tight text-foreground">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
