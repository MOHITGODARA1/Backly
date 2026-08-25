import { useEffect, useRef, useState } from "react";

const Terminal = ({
  command,
  showCursor = true,
  typingSpeed = 30,
  startDelay = 0,
  onComplete,
  className = "",
  copyable = true,
}) => {
  const [displayedCommand, setDisplayedCommand] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showBlinkingCursor, setShowBlinkingCursor] = useState(false);
  const timeoutRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const startTyping = setTimeout(() => {
      setIsTyping(true);
      setShowBlinkingCursor(true);
      indexRef.current = 0;
      setDisplayedCommand("");

      const typeNextChar = () => {
        if (indexRef.current < command.length) {
          setDisplayedCommand(command.slice(0, indexRef.current + 1));
          indexRef.current++;
          timeoutRef.current = setTimeout(typeNextChar, typingSpeed);
        } else {
          setIsTyping(false);
          if (onComplete) onComplete();
        }
      };

      typeNextChar();
    }, startDelay);

    return () => {
      clearTimeout(startTyping);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [command, typingSpeed, startDelay, onComplete]);

  // Blinking cursor after typing completes
  useEffect(() => {
    if (!isTyping && showCursor) {
      const interval = setInterval(() => {
        setShowBlinkingCursor((prev) => !prev);
      }, 530);
      return () => clearInterval(interval);
    }
  }, [isTyping, showCursor]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className={`bg-foreground border-structural rounded-card shadow-card font-mono text-sm p-4 overflow-x-auto ${className}`}>
      <div className="flex items-baseline gap-2 text-surface">
        <span className="text-accent">$</span>
        <span className="whitespace-pre">{displayedCommand}</span>
        {showBlinkingCursor && <span className="animate-blink">_</span>}
      </div>
      {copyable && !isTyping && (
        <button
          onClick={copyToClipboard}
          className="mt-3 text-xs text-muted hover:text-foreground transition-colors font-body"
          aria-label="Copy command to clipboard"
        >
          Click to copy
        </button>
      )}
    </div>
  );
};

export default Terminal;