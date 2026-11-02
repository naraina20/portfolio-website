"use client";

import { useEffect, useState } from "react";

export default function SideBackgroundAnimation() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* LEFT SIDE GUTTER ANIMATION */}
      <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-44 lg:w-64 opacity-60">
        {/* Soft Warm Ambient Glow */}
        <div
          className="absolute -left-20 w-72 h-72 rounded-full bg-amber-200/30 blur-3xl transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * 0.15}px)`,
          }}
        />
        <div
          className="absolute -left-16 top-1/2 w-64 h-64 rounded-full bg-orange-200/25 blur-3xl transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${-scrollY * 0.12}px)`,
          }}
        />

        {/* Floating Code & Geometric Glyphs */}
        <div
          className="absolute left-6 top-32 text-amber-800/20 font-mono text-2xl font-bold transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        >
          &lt;/&gt;
        </div>

        <div
          className="absolute left-12 top-96 text-stone-500/20 font-mono text-base font-semibold transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.18}px)` }}
        >
          &#123; async &#125;
        </div>

        <div
          className="absolute left-8 top-[650px] text-amber-700/20 font-mono text-lg font-bold transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.05}px)` }}
        >
          def optimize():
        </div>

        <div
          className="absolute left-10 top-[1100px] text-stone-500/20 font-mono text-sm transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          SELECT * FROM...
        </div>

        {/* Vertical subtle decorative dotted line on left */}
        <div className="absolute right-4 top-0 bottom-0 w-px border-r border-dashed border-amber-900/10" />
      </div>

      {/* RIGHT SIDE GUTTER ANIMATION */}
      <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-44 lg:w-64 opacity-60">
        {/* Soft Warm Ambient Glow */}
        <div
          className="absolute -right-20 top-24 w-80 h-80 rounded-full bg-amber-300/20 blur-3xl transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        />
        <div
          className="absolute -right-16 top-2/3 w-72 h-72 rounded-full bg-rose-200/20 blur-3xl transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${-scrollY * 0.14}px)`,
          }}
        />

        {/* Floating Code & AI Symbols on Right */}
        <div
          className="absolute right-8 top-44 text-indigo-800/20 font-mono text-xl font-bold transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.12}px)` }}
        >
          agent.invoke()
        </div>

        <div
          className="absolute right-12 top-[480px] text-amber-800/20 font-mono text-base font-semibold transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.07}px)` }}
        >
          =&gt; LangGraph
        </div>

        <div
          className="absolute right-6 top-[850px] text-emerald-800/20 font-mono text-sm font-semibold transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.16}px)` }}
        >
          latency: 28ms
        </div>

        <div
          className="absolute right-10 top-[1350px] text-stone-600/20 font-mono text-lg font-bold transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.09}px)` }}
        >
          &#91; RAG Engine &#93;
        </div>

        {/* Vertical subtle decorative dotted line on right */}
        <div className="absolute left-4 top-0 bottom-0 w-px border-l border-dashed border-amber-900/10" />
      </div>
    </div>
  );
}

