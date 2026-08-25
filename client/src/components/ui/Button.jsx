import { forwardRef } from "react";

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      className = "",
      disabled = false,
      onClick,
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "font-body font-medium border-structural rounded-card inline-flex items-center justify-center gap-2 transition-snappy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-40 disabled:cursor-not-allowed active-press";

    const variantStyles = {
      primary:
        "bg-foreground text-surface border-foreground shadow-button hover:bg-accent hover:border-accent hover:text-surface hover:shadow-button-sm",
      secondary:
        "bg-transparent text-foreground border-foreground hover:bg-foreground hover:text-surface hover:shadow-button-sm",
      ghost:
        "bg-transparent text-foreground border-transparent hover:bg-background-alt hover:border-hairline hover:shadow-none",
    };

    const sizeStyles = {
      sm: "px-3 py-1.5 text-sm min-h-[40px]",
      md: "px-4 py-2 text-base min-h-[44px]",
      lg: "px-6 py-3 text-lg min-h-[52px]",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;