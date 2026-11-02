import Image from "next/image";
import {
  Code,
  Cpu,
  Database,
  Cloud,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  Workflow,
  Search,
} from "lucide-react";

export default function SkillsSection() {
  // Ordered sequence requested by user
  const primarySkillsSequence = [
    { name: "Python", category: "Backend Core", highlight: "Core Language" },
    { name: "Django", category: "Framework", highlight: "High-Throughput APIs" },
    { name: "SQL Databases (MySQL / PostgreSQL)", category: "Database", highlight: "Query Tuning & Indexing" },
    { name: "Next.js", category: "Frontend & Fullstack", highlight: "App Router & SSR" },
    { name: "Node.js", category: "Runtime", highlight: "Low-Latency Event Loop" },
    { name: "JavaScript", category: "Language", highlight: "ESNext & Async Flow" },
    { name: "MongoDB", category: "Database", highlight: "Document Store" },
    { name: "WebSockets", category: "Real-Time", highlight: "Bi-directional Messaging" },
    { name: "RAG", category: "AI Architecture", highlight: "Retrieval & Grounding" },
    { name: "AI Agents", category: "AI Systems", highlight: "Autonomous Tool Use" },
    { name: "LangChain", category: "AI Library", highlight: "LLM Orchestration" },
    { name: "LangGraph", category: "AI Graph", highlight: "Stateful Multi-Agent Flow" },
    { name: "AWS Services (EC2, Lambda, S3)", category: "Cloud Infrastructure", highlight: "Compute, Serverless & Storage" },
  ];

  const skillGroups = [
    {
      title: "AI & Autonomous Architectures",
      icon: <Cpu className="w-5 h-5 text-indigo-700" />,
      description: "Building production-grade cognitive workflows, stateful multi-agent graphs, and grounded retrieval engines.",
      skills: ["RAG (Retrieval-Augmented Generation)", "AI Agents", "LangGraph", "LangChain", "LLM Fine-Tuning", "Model Routing & Fallbacks"],
    },
    {
      title: "Backend & Systems Engineering",
      icon: <Code className="w-5 h-5 text-amber-700" />,
      description: "Engineering scalable microservices, low-latency APIs, and hardened authorization architectures.",
      skills: ["Python", "Django & Django REST Framework", "FastAPI", "Node.js", "WebSockets & WebRTC Signaling", "Secured Webhooks (HMAC)"],
    },
    {
      title: "Databases & Storage",
      icon: <Database className="w-5 h-5 text-emerald-700" />,
      description: "Data modeling, relational indexing, high-performance caching layers, and document stores.",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis Caching", "Query Optimization (60%+ latency drop)"],
    },
    {
      title: "Cloud & Web Runtime",
      icon: <Cloud className="w-5 h-5 text-sky-700" />,
      description: "Elastic infrastructure, compute provisioning, and modern full-stack integrations.",
      skills: ["AWS EC2", "AWS Lambda", "AWS S3", "Next.js", "JavaScript (ESNext)"],
    },
  ];

  const engineeringStrengths = [
    {
      title: "First-Principles Problem Solving",
      desc: "Deconstructing complex distributed issues into fundamental components to eliminate root bottlenecks rather than patching symptoms.",
      icon: <Lightbulb className="w-4 h-4 text-amber-600" />,
    },
    {
      title: "Smart & Hard Working Execution",
      desc: "Relentless work ethic paired with intelligent automation—designing systems that operate autonomously with minimal operational toil.",
      icon: <Workflow className="w-4 h-4 text-indigo-600" />,
    },
    {
      title: "Self-Directed Deep Research",
      desc: "Demonstrated ability to master cutting-edge paradigms (e.g. DNS protocol internals, LangGraph cycles, model fine-tuning) autonomously.",
      icon: <Search className="w-4 h-4 text-emerald-600" />,
    },
  ];

  return (
    <section id="skills" className="py-24 border-b border-[#E8E2D5] bg-[#FAF7F2]/80 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            Core Skills &amp; Systems Expertise
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 font-normal">
            Specialized in backend resilience, high-speed data access, and autonomous agentic AI systems.
          </p>
        </div>

        {/* Sequential Skill Strip (Exact requested order) */}
        <div className="mb-16 rounded-3xl border border-[#E8E2D5] bg-white/90 backdrop-blur-md p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Ordered Tech Stack Progression
            </span>
            <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
              13 Core Competencies
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {primarySkillsSequence.map((skill, idx) => (
              <div
                key={skill.name}
                className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-200 bg-[#FAF7F2] hover:bg-white hover:border-amber-300 hover:shadow-sm transition-all"
              >
                <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-100/60 rounded px-1.5 py-0.5">
                  0{idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1C1917]">
                  {skill.name}
                </span>
                <span className="text-[10px] text-stone-500 hidden sm:inline-block">
                  &bull; {skill.highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Grouped Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-[#E8E2D5] bg-white/90 backdrop-blur-md p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-amber-50">
                    {group.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1917]">
                    {group.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 mb-6 leading-relaxed">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#FAF7F2] text-stone-800 border border-stone-200/80"
                    >
                      <CheckCircle2 className="w-3 h-3 text-amber-600" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills & Problem Solving Feature Card with Illustration */}
        <div className="rounded-3xl border border-[#E8E2D5] bg-white/90 backdrop-blur-md p-6 sm:p-10 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Problem Solving Traits */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                  Engineering Mindset
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] mt-3">
                  Problem Solving &amp; Self-Directed Engineering
                </h3>
                <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                  Beyond languages and frameworks, engineering excellence comes down to how quickly you diagnose unknown errors, optimize system architecture, and turn complex specifications into resilient software.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {engineeringStrengths.map((strength) => (
                  <div
                    key={strength.title}
                    className="rounded-2xl border border-stone-100 bg-[#FAF7F2]/80 p-4 flex items-start gap-3.5"
                  >
                    <div className="p-2 rounded-xl bg-white shadow-2xs border border-stone-200 shrink-0 mt-0.5">
                      {strength.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1C1917]">
                        {strength.title}
                      </h4>
                      <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                        {strength.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Problem Solving Illustration */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square flex items-center justify-center p-4">
                <Image
                  src="/illustrations/Collab-bro-problemsolving.svg"
                  alt="Problem Solving and Engineering Mindset"
                  width={380}
                  height={380}
                  className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

