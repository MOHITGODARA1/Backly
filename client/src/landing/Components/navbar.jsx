import { Button } from "../../components/ui";

function Navbar() {
  const navLinks = [
    { href: "#docs", label: "Docs" },
    { href: "#changelog", label: "Changelog" },
    { href: "#blog", label: "Blog" },
    { href: "#guide", label: "Guide" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-6 py-4 -rotate-1 bg-bg/95 backdrop-blur-sm border-b border-fg/10">
      <nav className="mx-auto max-w-5xl flex items-center justify-between gap-4">
        <a
          href="/"
          className="flex items-center gap-3 shrink-0 -rotate-1 hover:rotate-0 transition-transform duration-100"
          style={{ transformOrigin: "left center" }}
        >
          <div className="w-10 h-10 wobbly-sm border-wobbly border-fg bg-card flex items-center justify-center shadow-hard">
            <img src="/logo.png" alt="Backly Logo" className="w-5 h-5" />
          </div>
          <span className="font-heading text-xl text-fg hidden sm:block">
            Backly
          </span>
        </a>

        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-fg/80 hover:text-accent transition-colors duration-100 relative py-2 px-3 -rotate-1 hover:rotate-1"
              style={{ transformOrigin: "center bottom" }}
            >
              {link.label}
              <span className="absolute bottom-0 left-0 right-0 h-px bg-accent scale-x-0 origin-right transition-transform duration-200 hover:scale-x-100 hover:origin-left" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 wobbly-sm border-wobbly border-fg/30 bg-card hover:border-fg hover:bg-muted transition-all duration-100 -rotate-1 hover:rotate-0"
            aria-label="GitHub"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-fg"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.167 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.455-1.157-1.11-1.465-1.11-1.465-.908-.621.069-.608.069-.608 1.004.071 1.532 1.03 1.532 1.03.892 1.529 2.341 1.087 2.91.831.091-.646.349-1.087.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.6 9.6 0 012.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .269.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>
          <Button size="sm" variant="primary">
            Get Started
          </Button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;