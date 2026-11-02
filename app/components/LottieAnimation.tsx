"use client";

import { useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";

interface LottieAnimationProps {
  animationPath: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function LottieAnimation({
  animationPath,
  className = "",
  loop = true,
  autoplay = true,
}: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadAnimation() {
      if (!containerRef.current) return;

      try {
        const lottieModule = await import("lottie-web");
        const lottie = lottieModule.default;

        if (!isMounted || !containerRef.current) return;

        if (animRef.current) {
          animRef.current.destroy();
          animRef.current = null;
        }

        const anim = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop,
          autoplay,
          path: animationPath,
        });

        anim.addEventListener("DOMLoaded", () => {
          if (isMounted) {
            setIsLoaded(true);
          }
        });

        animRef.current = anim;
      } catch (err: unknown) {
        console.error("Failed to load Lottie animation:", err);
      }
    }

    loadAnimation();

    return () => {
      isMounted = false;
      if (animRef.current) {
        animRef.current.destroy();
        animRef.current = null;
      }
    };
  }, [animationPath, loop, autoplay]);

  return (
    <div
      ref={containerRef}
      className={`relative transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"} ${className}`}
      aria-hidden="true"
    />
  );
}

