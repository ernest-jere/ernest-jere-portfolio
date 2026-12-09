export const Footer = () => {
  return (
    <footer className="relative z-10 mt-20 border-t border-border bg-card px-6 py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row max-w-5xl">
        {/* Left Side: Copyright & Role */}
        <p className="text-sm text-foreground/70">
          &copy; {new Date().getFullYear()} Ernest Jere &bull; Design Engineer &amp; Frontend Developer
        </p>

        {/* Right Side: Quick Navigation */}
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <a href="#about" className="text-foreground/70 hover:text-primary transition-colors">
            About
          </a>
          <a href="#skills" className="text-foreground/70 hover:text-primary transition-colors">
            Skills
          </a>
          <a href="#projects" className="text-foreground/70 hover:text-primary transition-colors">
            Projects
          </a>
          <a href="#main" className="text-primary font-semibold hover:underline transition-all">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
