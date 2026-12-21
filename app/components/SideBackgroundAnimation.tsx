"use client";

import { useEffect, useState } from "react";
import {
  Binary,
  Bot,
  Braces,
  BrainCircuit,
  CircuitBoard,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Laptop,
  Monitor,
  Network,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

type FloatingItem = {
  id: string;
  top: string;
  left?: string;
  right?: string;
  rotate: string;
  colorClass: string;
  blurClass: string;
  sizeClass: string;
  phase: number;
  amplitude: number;
  hideOnMobile?: boolean;
  render: () => React.ReactNode;
};

const BACKGROUND_ITEMS: FloatingItem[] = [
  // Row 1 (top band)
  {
    id: "r1-code-glyph",
    top: "6%",
    left: "3%",
    rotate: "-rotate-6",
    colorClass: "text-amber-800/25",
    blurClass: "blur-[1.2px]",
    sizeClass: "text-2xl sm:text-3xl font-mono font-bold tracking-tighter",
    phase: 0.2,
    amplitude: 14,
    render: () => <span>&lt;/&gt;</span>,
  },
  {
    id: "r1-circuit",
    top: "10%",
    left: "24%",
    rotate: "rotate-12",
    colorClass: "text-indigo-800/15",
    blurClass: "blur-[2px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9",
    phase: 0.9,
    amplitude: 12,
    hideOnMobile: true,
    render: () => <CircuitBoard className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r1-sparkles",
    top: "7%",
    left: "49%",
    rotate: "-rotate-12",
    colorClass: "text-amber-700/15",
    blurClass: "blur-[2px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8",
    phase: 1.6,
    amplitude: 15,
    hideOnMobile: true,
    render: () => <Sparkles className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r1-workflow",
    top: "12%",
    left: "72%",
    rotate: "rotate-6",
    colorClass: "text-stone-600/15",
    blurClass: "blur-[2px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9",
    phase: 2.2,
    amplitude: 13,
    hideOnMobile: true,
    render: () => <Workflow className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r1-brain",
    top: "9%",
    right: "3%",
    rotate: "rotate-8",
    colorClass: "text-indigo-800/20",
    blurClass: "blur-[1.4px]",
    sizeClass: "w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11",
    phase: 0.7,
    amplitude: 18,
    render: () => <BrainCircuit className="w-full h-full" strokeWidth={1.6} />,
  },

  // Row 2 (upper-mid band)
  {
    id: "r2-cpu",
    top: "23%",
    left: "11%",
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
    id: "r2-binary",
    top: "27%",
    left: "37%",
    rotate: "-rotate-6",
    colorClass: "text-stone-700/15",
    blurClass: "blur-[2.2px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8",
    phase: 2.5,
    amplitude: 11,
    hideOnMobile: true,
    render: () => <Binary className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r2-filecode",
    top: "22%",
    left: "61%",
    rotate: "rotate-10",
    colorClass: "text-amber-800/15",
    blurClass: "blur-[2px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9",
    phase: 3.0,
    amplitude: 14,
    hideOnMobile: true,
    render: () => <FileCode2 className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r2-code",
    top: "25%",
    left: "84%",
    rotate: "-rotate-10",
    colorClass: "text-amber-800/25",
    blurClass: "blur-[1.5px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 1.5,
    amplitude: 15,
    hideOnMobile: true,
    render: () => <Code2 className="w-full h-full" strokeWidth={1.6} />,
  },

  // Row 3 (center band)
  {
    id: "r3-terminal",
    top: "38%",
    left: "4%",
    rotate: "-rotate-8",
    colorClass: "text-stone-600/25",
    blurClass: "blur-[1.4px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 2.0,
    amplitude: 16,
    render: () => <Terminal className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "r3-database",
    top: "43%",
    left: "28%",
    rotate: "rotate-6",
    colorClass: "text-emerald-800/15",
    blurClass: "blur-[2.2px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9",
    phase: 3.6,
    amplitude: 13,
    hideOnMobile: true,
    render: () => <Database className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r3-bot-center",
    top: "39%",
    left: "52%",
    rotate: "-rotate-6",
    colorClass: "text-amber-700/15",
    blurClass: "blur-[2.2px]",
    sizeClass: "w-8 h-8 sm:w-10 sm:h-10",
    phase: 4.0,
    amplitude: 16,
    hideOnMobile: true,
    render: () => <Bot className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r3-git",
    top: "44%",
    left: "76%",
    rotate: "rotate-12",
    colorClass: "text-stone-600/15",
    blurClass: "blur-[2px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8",
    phase: 1.9,
    amplitude: 12,
    hideOnMobile: true,
    render: () => <GitBranch className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r3-laptop",
    top: "40%",
    right: "3%",
    rotate: "rotate-6",
    colorClass: "text-stone-600/25",
    blurClass: "blur-[1.5px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 2.4,
    amplitude: 19,
    render: () => <Laptop className="w-full h-full" strokeWidth={1.6} />,
  },

  // Row 4 (lower-mid band)
  {
    id: "r4-bot",
    top: "56%",
    left: "13%",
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
    id: "r4-cloud",
    top: "60%",
    left: "39%",
    rotate: "-rotate-8",
    colorClass: "text-sky-800/15",
    blurClass: "blur-[2.2px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9",
    phase: 4.3,
    amplitude: 14,
    hideOnMobile: true,
    render: () => <Cloud className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r4-code-glyph",
    top: "55%",
    left: "64%",
    rotate: "rotate-6",
    colorClass: "text-amber-800/15",
    blurClass: "blur-[1.8px]",
    sizeClass: "text-xl sm:text-2xl font-mono font-bold tracking-tighter",
    phase: 0.5,
    amplitude: 13,
    hideOnMobile: true,
    render: () => <span>&lt;/&gt;</span>,
  },
  {
    id: "r4-sparkles-right",
    top: "58%",
    left: "85%",
    rotate: "-rotate-12",
    colorClass: "text-amber-700/25",
    blurClass: "blur-[1.4px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9",
    phase: 3.3,
    amplitude: 16,
    hideOnMobile: true,
    render: () => <Sparkles className="w-full h-full" strokeWidth={1.6} />,
  },

  // Row 5 (lower band)
  {
    id: "r5-monitor",
    top: "71%",
    left: "3%",
    rotate: "-rotate-10",
    colorClass: "text-stone-700/20",
    blurClass: "blur-[1.5px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 3.7,
    amplitude: 15,
    render: () => <Monitor className="w-full h-full" strokeWidth={1.6} />,
  },
  {
    id: "r5-braces-mid",
    top: "75%",
    left: "25%",
    rotate: "rotate-12",
    colorClass: "text-amber-800/15",
    blurClass: "blur-[2px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8",
    phase: 4.8,
    amplitude: 12,
    hideOnMobile: true,
    render: () => <Braces className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r5-cpu-mid",
    top: "72%",
    left: "50%",
    rotate: "-rotate-6",
    colorClass: "text-indigo-800/15",
    blurClass: "blur-[2.2px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9",
    phase: 2.7,
    amplitude: 14,
    hideOnMobile: true,
    render: () => <Cpu className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r5-server",
    top: "70%",
    right: "3%",
    rotate: "rotate-7",
    colorClass: "text-emerald-800/20",
    blurClass: "blur-[1.6px]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10",
    phase: 4.1,
    amplitude: 17,
    render: () => <Server className="w-full h-full" strokeWidth={1.6} />,
  },

  // Row 6 (bottom band)
  {
    id: "r6-database",
    top: "86%",
    left: "12%",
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
    id: "r6-braces",
    top: "91%",
    left: "3%",
    rotate: "-rotate-6",
    colorClass: "text-amber-800/25",
    blurClass: "blur-[1.3px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9",
    phase: 5.2,
    amplitude: 14,
    render: () => <Braces className="w-full h-full" strokeWidth={1.7} />,
  },
  {
    id: "r6-terminal-mid",
    top: "89%",
    left: "36%",
    rotate: "-rotate-10",
    colorClass: "text-stone-600/15",
    blurClass: "blur-[2px]",
    sizeClass: "w-7 h-7 sm:w-8 sm:h-8",
    phase: 5.4,
    amplitude: 12,
    hideOnMobile: true,
    render: () => <Terminal className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r6-brain-mid",
    top: "87%",
    left: "61%",
    rotate: "rotate-8",
    colorClass: "text-indigo-800/15",
    blurClass: "blur-[2.2px]",
    sizeClass: "w-8 h-8 sm:w-9 sm:h-9",
    phase: 1.3,
    amplitude: 15,
    hideOnMobile: true,
    render: () => <BrainCircuit className="w-full h-full" strokeWidth={1.5} />,
  },
  {
    id: "r6-cloud",
    top: "84%",
    left: "81%",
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
    id: "r6-network",
    top: "92%",
    right: "3%",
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
      {BACKGROUND_ITEMS.map((item) => (
        <div
          key={item.id}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            transform: `translateY(${getParallaxOffset(item.phase, item.amplitude)}px)`,
          }}
          className={`absolute ${item.rotate} ${item.colorClass} ${item.blurClass} ${item.sizeClass} ${
            item.hideOnMobile ? "hidden sm:flex" : "flex"
          } items-center justify-center will-change-transform transition-transform duration-500 ease-out`}
        >
          {item.render()}
        </div>
      ))}
    </div>
  );
}
