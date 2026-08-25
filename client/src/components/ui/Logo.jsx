const Logo = ({ className = "", size = "md" }) => {
  const sizes = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  return (
    <span
      className={`inline-flex items-center justify-center bg-foreground text-surface font-mono font-bold rounded-sm ${sizes[size]} ${className}`}
      aria-hidden="true"
    >
      ⌜B⌟
    </span>
  );
};

export default Logo;