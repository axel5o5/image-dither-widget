import React, { useState } from "react";

interface RetroButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
  label?: string;
}

export function RetroButton({
  children,
  onClick,
  disabled = false,
  className = "",
  style,
  title,
  label,
}: RetroButtonProps) {
  const [isClicking, setIsClicking] = useState(false);

  const handleClick = () => {
    if (disabled) return;

    setIsClicking(true);
    setTimeout(() => setIsClicking(false), 300);

    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      className={`btn ${isClicking ? "clickyblinky" : ""} ${className}`}
      onClick={handleClick}
      disabled={disabled}
      style={{ ...(style || {}) }}
      title={title ?? label}
      aria-label={label ?? (typeof children === "string" ? children : title)}
    >
      {children}
    </button>
  );
}