const StatBlock = ({
  value,
  label,
  description,
  className = "",
}) => {
  return (
    <div className={`flex flex-col items-center text-center border-hairline border-r last:border-r-0 py-8 px-4 ${className}`}>
      <div className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-none mb-2">
        {value}
      </div>
      <div className="font-body text-xs md:text-sm uppercase tracking-widest text-muted">
        {label}
      </div>
      {description && (
        <p className="font-body text-xs text-muted mt-1 max-w-xs">{description}</p>
      )}
    </div>
  );
};

export default StatBlock;