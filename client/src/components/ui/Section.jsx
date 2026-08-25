const Section = ({
  children,
  className = "",
  id,
  background = "default",
  padding = "py-16 md:py-24 lg:py-32",
}) => {
  const backgrounds = {
    default: "bg-background",
    alt: "bg-background-alt",
    dark: "bg-foreground text-surface",
  };

  return (
    <section
      id={id}
      className={`${backgrounds[background]} ${padding} ${className}`}
      aria-labelledby={id ? `${id}-heading` : undefined}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {children}
      </div>
    </section>
  );
};

export default Section;