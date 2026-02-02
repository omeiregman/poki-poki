"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...rest }, ref) => {
    return (
      <div className="relative">
        <input
          ref={ref}
          className={cn(
            "w-full rounded-full bg-white/5 border border-card-border px-5 py-2.5 text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/30 transition-all duration-200",
            error && "border-error ring-1 ring-error/30",
            className
          )}
          {...rest}
        />
        {error && <p className="absolute left-2 top-full mt-1 text-error-text text-sm">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
