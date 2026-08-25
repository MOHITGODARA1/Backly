import { Section, Button } from "../ui";

function OpenSource() {
  return (
    <Section id="contribute" background="default" padding="py-16 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-4">
          Open Source
        </p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
          Built in the open, built to last
        </h2>
        <div className="prose prose-muted max-w-none text-left mb-10">
          <p className="font-body text-lg text-muted leading-relaxed mb-4">
            Backly's philosophy is simple: clear documentation, easy contribution, and human-authored core skill and server code.
          </p>
          <p className="font-body text-lg text-muted leading-relaxed mb-4">
            AI assistance is limited to frontend polish and test generation per project policy. The backend engineering expertise — the skill itself, the server, the analysis logic — is written by engineers who understand what production backends actually need.
          </p>
          <p className="font-body text-lg text-muted leading-relaxed">
            If you care about backend quality, there's a place for you here.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" variant="primary" asChild>
            <a href="#contributing">Read the contribution guide</a>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </Button>
        </div>
      </div>
    </Section>
  );
}

export default OpenSource;