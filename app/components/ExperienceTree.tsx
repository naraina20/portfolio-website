"use client";

import LottieAnimation from "./LottieAnimation";
import {
  Briefcase,
  Calendar,
  MapPin,
  Cpu,
  Layers,
  Zap,
  ShieldCheck,
  Code2,
  Share2,
  Sparkles,
  Sprout,
} from "lucide-react";

interface ProjectHighlight {
  name: string;
  badge: string;
  points: string[];
}

interface ExperienceNode {
  company: string;
  role: string;
  period: string;
  location: string;
  isRemote: boolean;
  tagline: string;
  projects: ProjectHighlight[];
  optimizationNote?: string;
  nodeType: "apex" | "trunk" | "root";
}

export default function ExperienceTree() {
  const experiences: ExperienceNode[] = [
    {
      company: "Voxket.ai",
      role: "Fullstack / Django & AI Architecture Developer",
      period: "Jan 2026 – Oct 2026",
      location: "Remote",
      isRemote: true,
      tagline: "Autonomous Agent Systems, LLM Fine-Tuning & High-Throughput APIs",
      nodeType: "apex",
      projects: [
        {
          name: "Pharma-Solver",
          badge: "FastAPI • LLM Fine-Tuning • Next.js",
          points: [
            "Engineered an AI platform around a pharmaceutical fine-tuned LLM that flags flawed scientific processes and infers next actions.",
            "Cut hallucination rates by 40% and reduced inference latency by 70% through optimized token streaming and response caching.",
            "Built a distributed task-graph UI enabling researchers to decompose complex experiments into reviewable checkpoints.",
          ],
        },
        {
          name: "LangGraph Multi-Agent Orchestration",
          badge: "LangGraph • Stateful Graphs • Human-in-the-Loop",
          points: [
            "Architected a production multi-agent pipeline using LangGraph (without LangChain bloat) with stateful cyclic memory.",
            "Integrated real-time human-in-the-loop validation checkpoints for mission-critical automated workflows.",
          ],
        },
        {
          name: "Voxket AI Platform & Voxket Connect",
          badge: "IVR Agents • WhatsApp API • Secured Webhooks",
          points: [
            "Built agent tool-orchestration engines powering IVR conversational voice bots and automated WhatsApp pipelines.",
            "Deployed specialized autonomous workers including client meeting schedulers, real-time note takers, and secured HMAC webhooks.",
          ],
        },
      ],
      optimizationNote:
        "Optimized Django REST Framework APIs for speed and security: improved response times by 60% with query optimization, indexing, and Redis caching. Hardened auth and access control.",
    },
    {
      company: "Slashash Tech LLP",
      role: "Full Stack / Node.js Developer",
      period: "Dec 2022 – Jan 2025",
      location: "In-Office",
      isRemote: false,
      tagline: "Financial RAG, Network Protocols & Secure SaaS Infrastructure",
      nodeType: "trunk",
      projects: [
        {
          name: "FinGPT (Financial RAG Pipeline)",
          badge: "LangChain • OpenAI • Dynamic RAG",
          points: [
            "Built a high-precision RAG pipeline for Indian tax advisory, featuring automated web scraping, data preprocessing, and strict prompt grounding.",
            "Eliminated hallucinations through continuous benchmarking and iterative system prompt engineering.",
          ],
        },
        {
          name: "Onebuck DNS Resolver",
          badge: "Node.js • Networking Protocols • RFC Standards",
          points: [
            "Implemented a custom network-oriented DNS resolver with granular user-level filtering rules.",
            "Built a low-latency centralized URL blacklist engine requiring deep exploration of DNS protocol packet structures.",
          ],
        },
        {
          name: "Fiduciary Works (SaaS)",
          badge: "SaaS Architecture • docx.js • SQL Optimization",
          points: [
            "Engineered core multi-tenant team and fee management modules with optimized relational queries.",
            "Automated programmatic PDF and DOCX financial compliance report generation via docx.js.",
          ],
        },
        {
          name: "CashNGo Loan Engine",
          badge: "Python • Financial Algorithms • Fraud Detection",
          points: [
            "Developed automated income assessment modules, compound interest accrual functions, and internal circular transaction detection.",
          ],
        },
        {
          name: "Secure Share",
          badge: "Hybrid Cryptography • AWS S3 • Ephemeral Access",
          points: [
            "Constructed hybrid-cryptography file encryption storing zero-knowledge chunks on AWS S3 with time-bound signed access tokens.",
          ],
        },
      ],
      optimizationNote:
        "Refactored backend data pipelines and database query plans, reducing complex reporting generation latency by 45% while enforcing zero-trust data access.",
    },
    {
      company: "SharmaStore",
      role: "Frontend Developer",
      period: "Apr 2022 – Jun 2022",
      location: "Remote",
      isRemote: true,
      tagline: "E-Commerce Architecture & Responsive UI Engineering",
      nodeType: "root",
      projects: [
        {
          name: "E-Commerce Platform Core",
          badge: "JavaScript • UI Architecture • Component Optimization",
          points: [
            "Constructed responsive storefront layouts, product filtering logic, and high-conversion checkout flows.",
            "Diagnosed DOM re-render bottlenecks to deliver smooth navigation across mobile and desktop devices.",
          ],
        },
      ],
      optimizationNote:
        "Optimized client-side bundle sizes and critical asset loading paths, laying the foundation for high-performance web systems.",
    },
  ];

  return (
    <section id="experience" className="py-24 border-b border-[#E8E2D5] bg-[#FAF7F2]/80 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold mb-3">
            <Briefcase className="w-3.5 h-3.5 text-amber-600" />
            <span>Career Tree &amp; Progression</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            The Engineering Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 font-normal">
            Rooted in core web engineering, branching into full-stack and distributed backends, and flourishing into production-grade autonomous AI systems.
          </p>
        </div>

        {/* Tree Layout: Sticky Left Tree Graphic + Scrolling Detailed Timeline on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
          {/* Left Column: Virtues Tree with Floating Designation Cards (STAYS STICKY THROUGHOUT EXPERIENCE SECTION) */}
          <div className="lg:col-span-5 self-start lg:sticky lg:top-24 z-20">
            <div className="relative rounded-3xl border border-[#E8E2D5] bg-white/95 backdrop-blur-md p-6 sm:p-7 shadow-lg flex flex-col items-center overflow-visible">
              <span className="text-xs uppercase font-bold tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full mb-1">
                The Tree of Growth
              </span>
              <h3 className="text-xl font-bold text-[#1C1917]">
                Milestones Along the Tree
              </h3>
              <p className="text-xs text-stone-500 mt-0.5 text-center max-w-xs">
                Hover or follow the tree stages from root foundations to canopy AI.
              </p>

              {/* LOTTIE TREE CONTAINER WITH INTEGRATED FLOATING CARDS */}
              <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center my-6 overflow-visible">
                {/* Lottie Animation: virtuesTree.json */}
                <LottieAnimation
                  animationPath="/illustrations/virtuesTree.json"
                  className="w-full h-full"
                  loop={true}
                  autoplay={true}
                />

                {/* Floating Card 1: TOP / CANOPY -> Voxket.ai */}
                <div className="absolute top-0 right-0 sm:-right-4 max-w-[210px] rounded-2xl border border-red-200 bg-white/95 backdrop-blur-md p-2.5 shadow-md hover:scale-105 transition-all text-left animate-bounce [animation-duration:5s] z-30">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                    <span className="text-xs font-bold text-[#1C1917] truncate">Voxket.ai</span>
                    <span className="text-[9px] font-bold uppercase text-red-700 bg-red-50 px-1 rounded ml-auto">Apex</span>
                  </div>
                  <p className="text-[11px] font-semibold text-amber-900 leading-tight">
                    Fullstack / Django &amp; AI Architecture Developer
                  </p>
                  <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                    Jan 2026 – Oct 2026 &bull; Remote
                  </p>
                </div>

                {/* Floating Card 2: MIDDLE / TRUNK -> Slashash Tech */}
                <div className="absolute top-[42%] left-0 sm:-left-4 max-w-[210px] rounded-2xl border border-amber-200 bg-white/95 backdrop-blur-md p-2.5 shadow-md hover:scale-105 transition-all text-left z-30">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span className="text-xs font-bold text-[#1C1917] truncate">Slashash Tech</span>
                    <span className="text-[9px] font-bold uppercase text-amber-700 bg-amber-50 px-1 rounded ml-auto">Trunk</span>
                  </div>
                  <p className="text-[11px] font-semibold text-stone-800 leading-tight">
                    Full Stack / Node.js Developer
                  </p>
                  <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                    Dec 2022 – Jan 2025 &bull; In-Office
                  </p>
                </div>

                {/* Floating Card 3: BOTTOM / ROOTS -> SharmaStore */}
                <div className="absolute bottom-2 right-1 sm:-right-4 max-w-[200px] rounded-2xl border border-stone-300 bg-white/95 backdrop-blur-md p-2.5 shadow-md hover:scale-105 transition-all text-left z-30">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-stone-500 shrink-0" />
                    <span className="text-xs font-bold text-[#1C1917] truncate">SharmaStore</span>
                    <span className="text-[9px] font-bold uppercase text-stone-600 bg-stone-100 px-1 rounded ml-auto">Roots</span>
                  </div>
                  <p className="text-[11px] font-semibold text-stone-800 leading-tight">
                    Frontend Developer
                  </p>
                  <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                    Apr 2022 – Jun 2022 &bull; Remote
                  </p>
                </div>
              </div>

              {/* Tree Stage Indicator Footnote */}
              <div className="w-full pt-3 border-t border-stone-100 flex items-center justify-around text-xs font-medium text-stone-600">
                <div className="flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 mb-1" />
                  <span className="font-semibold text-[#1C1917]">Canopy</span>
                  <span className="text-[10px] text-stone-400">Voxket.ai</span>
                </div>
                <div className="w-8 h-px bg-stone-300" />
                <div className="flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mb-1" />
                  <span className="font-semibold text-[#1C1917]">Trunk</span>
                  <span className="text-[10px] text-stone-400">Slashash</span>
                </div>
                <div className="w-8 h-px bg-stone-300" />
                <div className="flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-500 mb-1" />
                  <span className="font-semibold text-[#1C1917]">Roots</span>
                  <span className="text-[10px] text-stone-400">SharmaStore</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Breakdown (Voxket -> Slashash -> SharmaStore) */}
          <div className="lg:col-span-7 relative">
            {/* The Tree Trunk Spine - Centered at sm:left-8 */}
            <div
              className="absolute left-4 sm:left-8 top-6 bottom-8 w-1 -translate-x-1/2 bg-gradient-to-b from-red-400 via-amber-400 to-stone-400 rounded-full hidden sm:block"
              aria-hidden="true"
            />

            <div className="space-y-12">
              {experiences.map((exp) => (
                <div key={exp.company} className="relative sm:pl-16">
                  {/* Tree Growth Icon Badge - Mathematically Centered at sm:left-8 */}
                  <div
                    className={`hidden sm:flex absolute left-4 sm:left-8 -translate-x-1/2 top-6 w-8 h-8 rounded-full border-2 border-white shadow-md items-center justify-center z-10 transition-transform hover:scale-110 ${
                      exp.nodeType === "apex"
                        ? "bg-red-500 text-white ring-4 ring-red-100"
                        : exp.nodeType === "trunk"
                        ? "bg-amber-500 text-white ring-4 ring-amber-100"
                        : "bg-stone-600 text-white ring-4 ring-stone-100"
                    }`}
                    title="Career Growth Milestone"
                  >
                    <Sprout className="w-4 h-4" />
                  </div>

                  {/* Experience Card */}
                  <div className="rounded-3xl border border-[#E8E2D5] bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                              exp.nodeType === "apex"
                                ? "bg-red-50 text-red-700 border border-red-200"
                                : exp.nodeType === "trunk"
                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                : "bg-stone-100 text-stone-700 border border-stone-200"
                            }`}
                          >
                            {exp.nodeType === "apex"
                              ? "Canopy • Tree Apex"
                              : exp.nodeType === "trunk"
                              ? "Core Trunk"
                              : "Roots"}
                          </span>
                          {exp.isRemote && (
                            <span className="text-[11px] font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-md">
                              Remote
                            </span>
                          )}
                        </div>
                        <h3 className="text-2xl font-bold text-[#1C1917]">
                          {exp.company}
                        </h3>
                        <p className="text-sm font-semibold text-amber-800 mt-0.5">
                          {exp.role}
                        </p>
                      </div>

                      <div className="text-right text-xs text-stone-500 flex flex-col items-end gap-1">
                        <span className="inline-flex items-center gap-1 font-medium bg-[#F5F2EA] px-2.5 py-1 rounded-md text-[#1C1917]">
                          <Calendar className="w-3.5 h-3.5 text-amber-700" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-stone-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs font-medium text-stone-500 my-4 italic">
                      &ldquo;{exp.tagline}&rdquo;
                    </p>

                    {/* Projects Highlight List */}
                    <div className="space-y-4">
                      {exp.projects.map((proj) => (
                        <div
                          key={proj.name}
                          className="rounded-2xl border border-stone-100 bg-[#FAF7F2]/80 p-4 hover:border-amber-200 transition-colors"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <h4 className="text-sm font-bold text-[#1C1917] flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                              {proj.name}
                            </h4>
                            <span className="text-[10px] font-mono font-medium text-stone-600 bg-white border border-stone-200 px-2 py-0.5 rounded-full">
                              {proj.badge}
                            </span>
                          </div>

                          <ul className="space-y-1.5 text-xs text-stone-600">
                            {proj.points.map((pt, i) => (
                              <li key={i} className="flex items-start gap-2 leading-relaxed">
                                <span className="text-amber-700 font-bold select-none">&bull;</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* API Speed & Optimization Callout */}
                    {exp.optimizationNote && (
                      <div className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 flex items-start gap-2.5 text-xs text-amber-950 font-medium">
                        <Zap className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">System Performance: </span>
                          <span className="text-amber-900/90">{exp.optimizationNote}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
