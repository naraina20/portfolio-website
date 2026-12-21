"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, Menu, Sparkles, X } from "lucide-react";

interface NavLinkItem {
  label: string;
  href: string;
}

interface MobileNavMenuProps {
  navLinks: NavLinkItem[];
  resumeDownloadUrl: string;
}

export default function MobileNavMenu({
  navLinks,
  resumeDownloadUrl,
}: MobileNavMenuProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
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
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="p-2 rounded-lg border border-[#D5CEBF] bg-white text-stone-700 hover:text-stone-900"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute inset-x-0 top-full z-40 border-t border-b border-[#E8E2D5] bg-[#FAF7F2]/95 backdrop-blur-md px-6 py-5 space-y-3 shadow-lg">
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
    </>
  );
}
