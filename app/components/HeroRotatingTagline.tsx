"use client";

import { useEffect, useState } from "react";

const DYNAMIC_PHRASES = [
  "AI Based Webapp Development",
  "Full Stack Development",
  "Django Development",
  "MERN Web Development",
];

export default function HeroRotatingTagline() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      setFadeState("out");
      timeoutId = setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % DYNAMIC_PHRASES.length);
        setFadeState("in");
      }, 350);
    }, 2800);

    return () => {
      clearInterval(interval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <span
      className={`inline-block font-mono text-sm sm:text-base font-extrabold text-amber-800 bg-amber-100/70 border border-amber-300 px-3 py-1 rounded-lg transition-all duration-300 ${
        fadeState === "in"
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 -translate-y-1 scale-95"
      }`}
    >
      {DYNAMIC_PHRASES[phraseIndex]}
    </span>
  );
}
