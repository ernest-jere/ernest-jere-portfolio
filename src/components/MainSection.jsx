import React from "react";
import { ArrowRight, Workflow } from "lucide-react";

export const MainSection = () => {
  return (
    <section
      id="main"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        {/* Eyebrow Credential Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-border text-xs font-semibold text-foreground/80 mb-6 animate-fade-in">
          <Workflow size={14} className="text-primary" />
          <span>Design Engineer • BSc (Hons) Computing &amp; IT</span>
        </div>

        <div className="space-y-6 mb-9">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
            <span className="opacity-85 animate-fade-in">Hi, I&apos;m </span>
            <span className="text-primary animate-fade-in-delay-1">Ernest</span>
            <span className="opacity-85 animate-fade-in-delay-1"> — </span>
            <span className="animate-fade-in-delay-2">Design Engineer &amp; </span>
            <span className="text-primary animate-fade-in-delay-2">Frontend Developer</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-foreground/75 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay-3">
            Bridging 10+ years of prepress precision with scalable{" "}
            <span className="font-semibold text-foreground">Figma Design Systems</span>, automated{" "}
            <span className="font-semibold text-foreground">W3C Token Pipelines</span>, and
            production <span className="font-semibold text-foreground">React + Tailwind CSS v4</span>{" "}
            applications.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-primary text-white font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.45)] hover:scale-105 active:scale-95"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-card border border-border text-foreground font-semibold transition-all duration-300 hover:border-primary/60 hover:scale-105 active:scale-95"
          >
            <span>Get In Touch</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-xs font-medium tracking-widest uppercase text-foreground/60">
          Scroll
        </span>
        <svg
          className="h-5 w-5 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};
