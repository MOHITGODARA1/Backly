import { Logo } from "../ui";

const footerLinks = [
  { label: "Docs", href: "#docs" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Security", href: "#security" },
  { label: "Changelog", href: "#changelog" },
  { label: "License", href: "#license" },
  { label: "GitHub", href: "https://github.com", external: true },
];

function Footer() {
  return (
    <footer className="bg-foreground text-surface" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-12">
          <div className="flex items-center gap-2">
            <Logo size="lg" />
            <span className="font-mono font-bold text-xl tracking-tight">
              BACKLY
            </span>
          </div>
          <p className="font-body text-sm text-surface/60 max-w-xs">
            Gives your AI backend expertise. An open-source skill for coding agents.
          </p>
        </div>

        <div className="border-t border-white/10 pt-8">
          <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-8" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="font-mono text-xs uppercase tracking-widest text-surface/60 hover:text-surface transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="font-body text-xs text-surface/40 text-center">
            © {new Date().getFullYear()} Backly. Released under Apache 2.0.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;