import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-card-bg backdrop-blur-sm border border-card-border hover:border-accent/20 hover:scale-[1.02] transition-all duration-300 overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}
