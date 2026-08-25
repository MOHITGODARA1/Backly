import { forwardRef } from "react";

const Card = forwardRef(
  (
    {
      children,
      className = "",
      hover = false,
      padding = "p-6",
      ...props
    },
    ref
  ) => {
    const baseStyles = "bg-surface border-structural rounded-card shadow-card";

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${padding} ${hover ? "hover-lift transition-snappy" : ""} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;