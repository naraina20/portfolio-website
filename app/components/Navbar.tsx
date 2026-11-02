"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const resumeViewUrl =
    "https://1drv.ms/b/c/e14b4d42bee1fb46/IQAljPNRUrykSaMHTxmFiVFzAec0B0pegQSKqkp81dK36as?e=ccC1xO";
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
              AI &amp; Backend Engineer &bull; Full Stack &amp; UI Systems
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
              title="Download Resume directly"
              aria-label="Download Resume directly"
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

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-2">
          <a
            href={resumeDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-[#D5CEBF] bg-white text-[#1C1917]"
            title="View Resume in new tab"
            aria-label="View Resume in new tab"
          >
            <ExternalLink className="w-4 h-4 text-amber-600" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-[#D5CEBF] bg-white text-stone-700 hover:text-stone-900"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E8E2D5] bg-[#FAF7F2]/95 backdrop-blur-md px-6 py-5 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-stone-700 hover:text-[#1C1917] py-2 border-b border-stone-200/60"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            {/* Merged Mobile Resume Button */}
            <div className="w-full flex items-center rounded-xl border border-stone-300 bg-white shadow-2xs overflow-hidden">
              <a
                href={resumeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 font-medium text-sm text-[#1C1917] hover:bg-stone-50 transition-colors"
                title="Download Resume directly"
              >
                <Download className="w-4 h-4 text-amber-600" />
                <span>Download Resume</span>
              </a>
            </div>

            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C1917] font-medium text-sm text-white"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
