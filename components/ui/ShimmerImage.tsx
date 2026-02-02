"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ShimmerImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

export default function ShimmerImage({
  src,
  alt,
  width,
  height,
  priority,
  className,
}: ShimmerImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      {!loaded && (
        <div className="absolute inset-0 rounded-lg animate-shimmer" />
      )}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="relative"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
