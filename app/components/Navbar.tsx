import Link from "next/link";
import { Download, ArrowUpRight } from "lucide-react";
import MobileNavMenu from "./MobileNavMenu";

export default function Navbar() {
  const resumeViewUrl =
    "https://1drv.ms/b/c/e14b4d42bee1fb46/IQB_st1JWtixRq2vEMxdrGMVAQs-oKcB6rI0G7MXYQI3sDo?e=LWnCnl";
  const resumeDownloadUrl = `${resumeViewUrl}&download=1`;

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E8E2D5] bg-[#FAF7F2]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Name / Title with AI, Backend & Full Stack/UI info */}
        <Link href="#about" className="group flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#1C1917] text-[#FAF7F2] font-semibold flex items-center justify-center text-sm shadow-sm group-hover:scale-105 transition-transform">
            ND
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-lg text-[#1C1917] tracking-tight group-hover:text-amber-800 transition-colors">
              Narayan Dewasi
            </span>
            <span className="text-xs text-stone-500 flex items-center gap-1.5 font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              GenAI Full Stack Developer &bull; AI &amp; Backend Systems
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hover:text-[#1C1917] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-600 hover:after:w-full after:transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Action: Merged Split Resume Button (Download + Open in new tab) & Contact */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Split Pill Button */}
          <div className="inline-flex items-center rounded-full border border-[#D5CEBF] bg-white/90 shadow-sm hover:border-stone-400 transition-all overflow-hidden">
            <a
              href={resumeDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pl-3.5 pr-2.5 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#F3EFE6] transition-colors active:scale-95"
              title="Download GenAI Full Stack Developer Resume (Narayan_fsd_resume.pdf)"
              aria-label="Download GenAI Full Stack Developer Resume"
            >
              <Download className="w-3.5 h-3.5 text-amber-600" />
              <span>Resume</span>
            </a>
          </div>

          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1C1917] text-[#FAF7F2] hover:bg-stone-800 shadow-sm transition-all active:scale-95"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <MobileNavMenu navLinks={navLinks} resumeDownloadUrl={resumeDownloadUrl} />
      </div>
    </header>
  );
}
