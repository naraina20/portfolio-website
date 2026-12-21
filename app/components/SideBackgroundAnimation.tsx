"use client";

import { useEffect, useState } from "react";
import {
  Bot,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Laptop,
  Monitor,
  Network,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";

type FloatingItem = {
  id: string;
  top: string;
  edgeOffset: string;
  rotate: string;
  colorClass: string;
  blurClass: string;
  sizeClass: string;
  phase: number;
  amplitude: number;
  hideOnMobile?: boolean;
  render: () => React.ReactNode;
};

const LEFT_ITEMS: FloatingItem[] = [
  {
    id: "left-code-glyph",
    top: "6%",
    edgeOffset: "left-2 sm:left-4 lg:left-6",
    rotate: "-rotate-6",
    colorClass: "text-amber-800/25",
    blurClass: "blur-[1.2px]",
    sizeClass: "text-2xl sm:text-3xl font-mono font-bold tracking-tighter",
    phase: 0.2,
    amplitude: 14,
    render: () => <span>&lt;/&gt;</span>,
  },
  {
    id: "left-cpu",
    top: "19%",
    edgeOffset: "left-10 sm:left-16 lg:left-24",
    rotate: "rotate-12",
    colorClass: "text-indigo-800/20",
    blurClass: "blur-[1.6px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 1.1,
    amplitude: 18,
    hideOnMobile: true,
    render: () => <Cpu className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "left-terminal",
    top: "33%",
    edgeOffset: "left-2 sm:left-5 lg:left-7",
    rotate: "-rotate-8",
    colorClass: "text-stone-600/25",
    blurClass: "blur-[1.4px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 2.0,
    amplitude: 16,
    render: () => <Terminal className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "left-bot",
    top: "47%",
    edgeOffset: "left-10 sm:left-16 lg:left-24",
    rotate: "rotate-6",
    colorClass: "text-amber-700/25",
    blurClass: "blur-[1.6px]",
    sizeClass: "w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11",
    phase: 2.9,
    amplitude: 20,
    hideOnMobile: true,
    render: () => <Bot className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "left-monitor",
    top: "61%",
    edgeOffset: "left-2 sm:left-4 lg:left-6",
    rotate: "-rotate-10",
    colorClass: "text-stone-700/20",
    blurClass: "blur-[1.5px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 3.7,
    amplitude: 15,
    render: () => <Monitor className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "left-database",
    top: "75%",
    edgeOffset: "left-10 sm:left-16 lg:left-24",
    rotate: "rotate-9",
    colorClass: "text-emerald-800/20",
    blurClass: "blur-[1.7px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 4.5,
    amplitude: 18,
    hideOnMobile: true,
    render: () => <Database className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "left-braces",
    top: "89%",
    edgeOffset: "left-2 sm:left-5 lg:left-8",
    rotate: "-rotate-6",
    colorClass: "text-amber-800/25",
    blurClass: "blur-[1.3px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9",
    phase: 5.2,
    amplitude: 14,
    render: () => <Braces className="w-full h-full" strokeWidth={1.7} />,
  },
];

const RIGHT_ITEMS: FloatingItem[] = [
  {
    id: "right-brain-ai",
    top: "11%",
    edgeOffset: "right-2 sm:right-5 lg:right-8",
    rotate: "rotate-8",
    colorClass: "text-indigo-800/25",
    blurClass: "blur-[1.4px]",
    sizeClass: "w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11",
    phase: 0.7,
    amplitude: 18,
    render: () => <BrainCircuit className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "right-code",
    top: "25%",
    edgeOffset: "right-10 sm:right-16 lg:right-24",
    rotate: "-rotate-10",
    colorClass: "text-amber-800/25",
    blurClass: "blur-[1.5px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 1.5,
    amplitude: 15,
    hideOnMobile: true,
    render: () => <Code2 className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "right-laptop",
    top: "39%",
    edgeOffset: "right-2 sm:right-4 lg:right-6",
    rotate: "rotate-6",
    colorClass: "text-stone-600/25",
    blurClass: "blur-[1.5px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 2.4,
    amplitude: 19,
    render: () => <Laptop className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "right-sparkles",
    top: "53%",
    edgeOffset: "right-10 sm:right-16 lg:right-24",
    rotate: "-rotate-12",
    colorClass: "text-amber-700/25",
    blurClass: "blur-[1.4px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9",
    phase: 3.3,
    amplitude: 16,
    hideOnMobile: true,
    render: () => <Sparkles className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "right-server",
    top: "67%",
    edgeOffset: "right-2 sm:right-5 lg:right-7",
    rotate: "rotate-7",
    colorClass: "text-emerald-800/20",
    blurClass: "blur-[1.6px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 4.1,
    amplitude: 17,
    render: () => <Server className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "right-cloud",
    top: "80%",
    edgeOffset: "right-10 sm:right-16 lg:right-24",
    rotate: "-rotate-8",
    colorClass: "text-sky-800/20",
    blurClass: "blur-[1.6px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 4.9,
    amplitude: 15,
    hideOnMobile: true,
    render: () => <Cloud className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "right-network",
    top: "92%",
    edgeOffset: "right-3 sm:right-6 lg:right-9",
    rotate: "rotate-10",
    colorClass: "text-stone-700/20",
    blurClass: "blur-[1.5px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9",
    phase: 5.7,
    amplitude: 13,
    render: () => <Network className="w-full h-full" strokeWidth={1.6} />,
  },
];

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

  const getParallaxOffset = (phase: number, amplitude: number) =>
    Math.sin(scrollY * 0.002 + phase) * amplitude;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* LEFT SIDE EDGE GUTTER (ZIGZAG) */}
      <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 lg:w-44 opacity-90">
        {/* Blurry Zigzag Icons on Left Edge */}
        {LEFT_ITEMS.map((item) => (
          <div
            key={item.id}
            style={{
              top: item.top,
              transform: `translateY(${getParallaxOffset(item.phase, item.amplitude)}px)`,
            }}
            className={`absolute ${item.edgeOffset} ${item.rotate} ${item.colorClass} ${item.blurClass} ${item.sizeClass} ${
              item.hideOnMobile ? "hidden sm:flex" : "flex"
            } items-center justify-center will-change-transform transition-transform duration-500 ease-out`}
          >
            {item.render()}
          </div>
        ))}

        {/* Small extra Git accent tucked into lower-left inner zigzag */}
        <div
          style={{
            top: "54%",
            transform: `translateY(${getParallaxOffset(3.2, 12)}px)`,
          }}
          className="hidden lg:flex absolute left-4 rotate-12 text-stone-500/20 blur-[1.6px] w-7 h-7 will-change-transform transition-transform duration-500 ease-out"
        >
          <GitBranch className="w-full h-full" strokeWidth={1.6} />
        </div>

        {/* Subtle Vertical Decorative Dotted Line */}
        <div className="absolute right-2 top-0 bottom-0 w-px border-r border-dashed border-amber-900/10 hidden sm:block" />
      </div>

      {/* RIGHT SIDE EDGE GUTTER (ZIGZAG) */}
      <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 lg:w-44 opacity-90">
        {/* Blurry Zigzag Icons on Right Edge */}
        {RIGHT_ITEMS.map((item) => (
          <div
            key={item.id}
            style={{
              top: item.top,
              transform: `translateY(${getParallaxOffset(item.phase, item.amplitude)}px)`,
            }}
            className={`absolute ${item.edgeOffset} ${item.rotate} ${item.colorClass} ${item.blurClass} ${item.sizeClass} ${
              item.hideOnMobile ? "hidden sm:flex" : "flex"
            } items-center justify-center will-change-transform transition-transform duration-500 ease-out`}
          >
            {item.render()}
          </div>
        ))}

        {/* Subtle Vertical Decorative Dotted Line */}
        <div className="absolute left-2 top-0 bottom-0 w-px border-l border-dashed border-amber-900/10 hidden sm:block" />
      </div>
    </div>
  );
}
