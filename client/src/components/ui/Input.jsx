import { forwardRef } from "react";

const Input = forwardRef(
  ({ className = "", id, label, error, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block mb-2 font-body text-sm text-fg/80"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full bg-card border-wobbly wobbly-sm border-fg font-body text-fg placeholder:text-fg/40
            px-4 py-3 text-base
            focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors duration-100
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm text-accent font-body">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;