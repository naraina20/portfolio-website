"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Download,
  ExternalLink,
  Terminal,
  Cpu,
  Layers,
  Zap,
  ShieldCheck,
  ArrowDown,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  const dynamicPhrases = [
    "AI Based Webapp Development",
    "Full Stack Development",
    "Django Development",
    "MERN Web Development",
  ];

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState("out");
      setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % dynamicPhrases.length);
        setFadeState("in");
      }, 350);
    }, 2800);

    return () => clearInterval(interval);
  }, [dynamicPhrases.length]);

  return (
    <section
      id="about"
      className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-visible border-b border-[#E8E2D5] bg-[#FAF7F2]/80 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Minimal Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-300 bg-amber-50/90 text-amber-900 text-xs font-semibold mb-6 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>AI &amp; Backend Systems &bull; Full Stack &bull; 3+ Years Experience</span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bold Typography & Rotating Text Motion */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#1C1917] tracking-tight leading-[1.12]">
              Architecting fast, resilient{" "}
              <span className="text-amber-700">backends</span>, fluid UI &amp;{" "}
              <span className="text-stone-700">production AI</span>.
            </h1>

            {/* Dynamic Rotating Skill Tagline */}
            <div className="flex items-center gap-2.5 py-1">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-500">
                Specialized In:
              </span>
              <span
                className={`inline-block font-mono text-sm sm:text-base font-extrabold text-amber-800 bg-amber-100/70 border border-amber-300 px-3 py-1 rounded-lg transition-all duration-300 ${fadeState === "in"
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 -translate-y-1 scale-95"
                  }`}
              >
                {dynamicPhrases[phraseIndex]}
              </span>
            </div>

            <p className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed">
              I&apos;m <span className="font-semibold text-[#1C1917]">Narayan Dewasi</span>, an AI &amp; Backend Engineer
              with deep Full Stack and UI expertise. Specializing in autonomous multi-agent pipelines (LangGraph),
              ridiculously fast Django &amp; MERN applications, and clean, intuitive user interfaces. Known for
              first-principles problem solving and shipping reliable, end-to-end software.
            </p>

            {/* Quick Metrics / Signals */}
            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold text-stone-600">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available for Full-Time &amp; Freelance</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-stone-700" />
                <span>3+ Years Battle-Tested</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-stone-700" />
                <span>Pune, India</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="#experience"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1C1917] text-[#FAF7F2] font-semibold text-sm hover:bg-stone-800 shadow-sm transition-all active:scale-95"
              >
                <span>View Career Journey</span>
                <ArrowDown className="w-4 h-4" />
              </Link>

              {/* Merged Split Resume Button (Download + View in New Tab) */}
              <div className="inline-flex items-center rounded-xl border border-[#D5CEBF] bg-white/90 shadow-sm hover:border-stone-400 transition-all overflow-hidden">
                <a
                  href="https://1drv.ms/b/c/e14b4d42bee1fb46/IQAljPNRUrykSaMHTxmFiVFzAec0B0pegQSKqkp81dK36as?e=ccC1xO&download=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pl-5 pr-3 py-3.5 text-sm font-semibold text-[#1C1917] hover:bg-[#F3EFE6] transition-colors active:scale-95"
                  title="Download Resume directly"
                  aria-label="Download Resume directly"
                >
                  <Download className="w-4 h-4 text-amber-700" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clear Illustration with Zigzag Floating Expertise Cards */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[460px] sm:min-h-[520px]">
            {/* Soft Warm Halo behind */}
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-100/40 via-orange-50/20 to-transparent rounded-3xl blur-2xl pointer-events-none" />

            {/* Clear Illustration Container */}
            <div className="relative w-full max-w-[440px] aspect-[4/3] flex items-center justify-center">
              <Image
                src="/illustrations/Programming-rafiki.svg"
                alt="Narayan Dewasi - AI & Backend Development"
                width={480}
                height={380}
                priority
                className="w-full h-auto object-contain opacity-85 hover:opacity-100 transition-opacity duration-300 drop-shadow-sm"
              />

              {/* ZIGZAG FLOATING CARD 1: TOP-LEFT (Django Experties) */}
              <div className="absolute -top-4 left-0 sm:-left-4 max-w-[220px] rounded-2xl border border-amber-300 bg-white/95 backdrop-blur-md p-3 shadow-xl hover:scale-105 transition-all text-left animate-bounce [animation-duration:5.5s] z-20">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-xs font-bold text-[#1C1917]">Django Experties</span>
                  <span className="text-[9px] font-bold uppercase text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded ml-auto">
                    60% Fast
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-stone-800 leading-tight">
                  Ridiculously fast Django APIs
                </p>
                <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                  Query optimization &bull; Redis caching
                </p>
              </div>

              {/* ZIGZAG FLOATING CARD 2: MIDDLE-RIGHT (AI Architecture Experties) */}
              <div className="absolute top-[40%] right-0 sm:-right-4 max-w-[220px] rounded-2xl border border-indigo-300 bg-white/95 backdrop-blur-md p-3 shadow-xl hover:scale-105 transition-all text-left animate-bounce [animation-duration:6s] z-20">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                  <span className="text-xs font-bold text-[#1C1917]">AI Architecture Experties</span>
                  <span className="text-[9px] font-bold uppercase text-indigo-800 bg-indigo-100 px-1.5 py-0.5 rounded ml-auto">
                    LangGraph
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-stone-800 leading-tight">
                  Stateful multi-agent workflows
                </p>
                <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                  Dynamic RAG &bull; Tool routing
                </p>
              </div>

              {/* ZIGZAG FLOATING CARD 3: BOTTOM-LEFT (Frontend & MERN Stack Experties) */}
              <div className="absolute -bottom-4 left-1 sm:-left-2 max-w-[220px] rounded-2xl border border-emerald-300 bg-white/95 backdrop-blur-md p-3 shadow-xl hover:scale-105 transition-all text-left animate-bounce [animation-duration:5s] z-20">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-xs font-bold text-[#1C1917]">Frontend &amp; MERN Experties</span>
                  <span className="text-[9px] font-bold uppercase text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded ml-auto">
                    Full Stack
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-stone-800 leading-tight">
                  Next.js App Router &amp; UI Systems
                </p>
                <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                  WebSockets &bull; Responsive layouts
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
