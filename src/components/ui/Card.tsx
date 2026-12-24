import React, { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}

/**
 * Editorial Paper Card Primitive
 */
export function Card({
  children,
  className,
  as: Component = "div",
  style,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(className)}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        padding: "var(--space-6, 1.5rem)",
        backgroundColor: "var(--paper-card)",
        border: "1px solid var(--line-strong)",
        borderRadius: "var(--radius-xs)",
        boxShadow: "var(--shadow-paper)",
        ...style,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
