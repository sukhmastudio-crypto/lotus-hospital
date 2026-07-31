"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type OptimizedImageProps = ImageProps & {
  wrapperClassName?: string;
};

/**
 * Wraps next/image with a shimmer skeleton that fades out once the
 * real image has finished loading. `loading="lazy"` is next/image's
 * default for any image without `priority`, so this component keeps
 * that default and only overrides it when the caller passes `priority`.
 */
export default function OptimizedImage({
  className,
  wrapperClassName,
  alt,
  onLoad,
  ...props
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
      <Image
        {...props}
        alt={alt}
        className={cn(
          "transition-opacity duration-700",
          loaded ? "opacity-100" : "opacity-0",
          className
        )}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
      />
    </div>
  );
}
