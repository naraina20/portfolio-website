import Image from "next/image";
import {
  FolderGit2,
  ExternalLink,
  Cpu,
  Zap,
  ShieldCheck,
} from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

interface GithubSourceLink {
  label: string;
  url: string;
}

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  tags: string[];
  keyArchitecture: string[];
  solvedChallenge: string;
  illustration: string;
  liveUrl: string;
  githubLinks: GithubSourceLink[];
}

export default function ProjectsSection() {
  const projects: ProjectItem[] = [
    {
      id: "ai-tool-builder",
      title: "Custom AI Tool Builder & Indian Tax Chatbot",
      subtitle: "Autonomous Tool Generation Engine & Fine-Tuned Legal Intelligence",
      tagline:
        "Generates dynamic schemas and input forms from plain English descriptions while isolating LLM usage purely to decision-making.",
      category: "AI Systems & Model Routing",
      tags: [
        "Qwen-3 Fine-Tuning",
        "Dynamic RAG",
        "LangChain",
        "Tavily Search API",
        "Hugging Face",
        "Secured Webhooks (HMAC)",
        "Model Fallback Routing",
      ],
      keyArchitecture: [
        "LLM-for-Decisions Architecture: Decoupled reasoning from deterministic execution. All heavy work (HTTP API calls, transactional emails, webhooks) executes through general tools without wasteful token loops.",
        "Cost-Optimized Model Routing: Dynamic heuristic router switching between reasoning models and lite models, backed by automatic failover routing when primary endpoints fail.",
        "Fine-Tuned Qwen-3 Tax Chatbot: Fine-tuned Qwen-3 model trained on Indian Income Tax and GST legislation for individuals and business owners. Deployed on Hugging Face.",
        "Dynamic RAG with Real-Time Search: Augmented with Tavily and Google Search integrations for live grounding against up-to-date tax amendments and circulars.",
        "Secured Webhooks & Integrations: Endpoints protected with cryptographic HMAC signatures for external webhook dispatches and trigger events.",
      ],
      solvedChallenge:
        "Solved the high cost and latency of traditional LLM apps by enforcing deterministic tool execution, caching query embeddings, and implementing automated fallback channels.",
      illustration: "/illustrations/Static assets-pana-app-development.svg",
      liveUrl: "https://customaitools.bodhixtech.in/",
      githubLinks: [
        {
          label: "Backend GitHub",
          url: "https://github.com/naraina20/custom-ai-automation-backend",
        },
        {
          label: "Frontend GitHub",
          url: "https://github.com/naraina20/custom-ai-automation-frontend",
        },
      ],
    },
    {
      id: "interview-proctoring",
      title: "Real-Time AI Interview Proctoring System",
      subtitle: "Low-Latency WebRTC Mesh & Distributed Computer Vision Engine",
      tagline:
        "Decentralized peer-to-peer proctoring pipeline with sub-100ms signaling and client-side distraction detection.",
      category: "Distributed Systems & Vision ML",
      tags: [
        "WebRTC Mesh",
        "MediaPipe Vision",
        "Socket.IO",
        "React",
        "SQLite",
        "Low Latency Signaling",
        "Tamper-Evident Logs",
      ],
      keyArchitecture: [
        "WebRTC Mesh Topology: Optimized P2P request-response signaling handshakes to minimize central relay bandwidth and maintain ultra-low latency audio/video feeds.",
        "MediaPipe Vision Distraction Detection: Embedded computer vision models tracking head yaw/pitch, gaze vectors, and background multi-person detection directly in the browser.",
        "Timestamped Event Recording: Synchronized telemetry and violation alerts streamed via Socket.IO directly to an indexed SQLite audit store.",
        "Resilient Connection Recovery: Automatic ICE restart and signaling reconnect loops that prevent session disconnects over unstable network connections.",
      ],
      solvedChallenge:
        "Eliminated expensive central video transcoding servers by delegating vision inference to client edge devices and orchestrating direct peer-to-peer WebRTC mesh connectivity.",
      illustration: "/illustrations/Static assets-amico-app-development.svg",
      liveUrl: "https://aiproctor.bodhixtech.in/",
      githubLinks: [
        {
          label: "Source on GitHub",
          url: "https://github.com/naraina20/interview-guide",
        },
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 pb-32 border-b border-[#E8E2D5] bg-[#FAF7F2]/80 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold mb-2.5">
            <FolderGit2 className="w-3.5 h-3.5 text-amber-600" />
            <span>Independent Systems &amp; Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1C1917] tracking-tight">
            Personal Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 font-normal">
            Deep-dive implementations highlighting autonomous agents, model fine-tuning, dynamic RAG, and distributed protocols.
          </p>
        </div>

        {/* STACK CARDS DECK CONTAINER */}
        <div className="relative space-y-8 pb-12">
          {projects.map((project, index) => {
            const zIndexClass = index === 0 ? "z-10" : "z-20";
            const topOffset = `calc(5rem + ${index * 1.75}rem)`;

            return (
              <div
                key={project.id}
                className={`sticky rounded-2xl sm:rounded-3xl border border-[#D5CEBF] bg-[#FAF7F2] p-5 sm:p-7 md:p-8 shadow-xl shadow-stone-900/10 transition-transform duration-300 ${zIndexClass}`}
                style={{
                  top: topOffset,
                }}
              >
                {/* Header Line */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200/80 mb-4 text-xs text-stone-500 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
                    <span className="font-bold text-[#1C1917] uppercase tracking-wider text-[11px] sm:text-xs">
                      Project 0{index + 1} of 0{projects.length}
                    </span>
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-100/70 border border-amber-200 px-2 py-0.5 rounded">
                      {project.category}
                    </span>
                  </div>

                  {/* ACTION BUTTONS ON TOP (Live Demo & GitHub Sources) */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-0">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1C1917] text-xs font-semibold text-[#FAF7F2] hover:bg-stone-800 transition-all shadow-xs"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                    </a>

                    {project.githubLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D5CEBF] bg-white text-xs font-semibold text-[#1C1917] hover:bg-[#F3EFE6] hover:border-stone-400 transition-all shadow-2xs"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-stone-700" />
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Card Body Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Content Column */}
                  <div className="lg:col-span-8 space-y-3.5">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#1C1917] tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-amber-800 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                      {project.tagline}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-md bg-white text-stone-700 border border-stone-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Architecture & Problem Solving Points */}
                    <div className="pt-2 border-t border-stone-200/70">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                        <Cpu className="w-3 h-3 text-amber-700" />
                        Key Architecture &amp; Characteristics:
                      </h4>
                      <ul className="space-y-1.5 text-xs text-stone-600">
                        {project.keyArchitecture.map((arch, i) => (
                          <li key={i} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-amber-700 font-bold select-none">&bull;</span>
                            <span>{arch}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Solved Challenge Highlight Box */}
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5 sm:p-3 flex items-start gap-2 text-xs text-emerald-950 font-medium">
                      <Zap className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Complex Problem Solved: </span>
                        <span className="text-emerald-900/90">{project.solvedChallenge}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Illustration Column (Scaled down and compact) */}
                  <div className="lg:col-span-4 flex flex-col justify-center items-center">
                    <div className="relative w-full max-w-[240px] sm:max-w-[270px] rounded-2xl border border-stone-200 bg-white p-4 flex items-center justify-center shadow-inner">
                      <Image
                        src={project.illustration}
                        alt={project.title}
                        width={300}
                        height={240}
                        className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Sub-badge highlighting backend nature */}
                    <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-stone-500 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                      <span>Tested for Zero-Downtime Resilience</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
