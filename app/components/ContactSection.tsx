"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Copy,
  Check,
  Send,
  Sparkles,
  ArrowUpRight,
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

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 border-b border-[#E8E2D5] bg-[#FAF7F2]/80 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Initiate Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            Let&apos;s Build Resilient Systems Together
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 font-normal">
            Whether you need autonomous AI agents with LangGraph, a hardened Django REST backend, or sub-second API performance tuning, I&apos;m ready to architect solutions.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="rounded-3xl border border-[#E8E2D5] bg-white/90 backdrop-blur-md p-6 sm:p-10 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Direct Contact Methods */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                  Direct Channels
                </span>
                <h3 className="text-2xl font-bold text-[#1C1917] mt-3">
                  Reach Out Directly
                </h3>
                <p className="text-sm text-stone-600 mt-1">
                  Active response time within a few hours. Available for contract consulting, freelance architecture, and full-time engineering roles.
                </p>
              </div>

              {/* Channels Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Email Card */}
                <div className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-amber-100/70 text-amber-800">
                      <Mail className="w-4 h-4" />
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard("narainad308@gmail.com", "email")}
                      className="p-1.5 rounded-md hover:bg-stone-200 text-stone-500 hover:text-stone-800 text-xs flex items-center gap-1 transition-colors"
                      title="Copy email"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 font-medium">Email Address</p>
                    <a
                      href="mailto:narainad308@gmail.com"
                      className="text-sm font-bold text-[#1C1917] hover:text-amber-700 break-all transition-colors"
                    >
                      narainad308@gmail.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
                      <Phone className="w-4 h-4" />
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard("+919468579471", "phone")}
                      className="p-1.5 rounded-md hover:bg-stone-200 text-stone-500 hover:text-stone-800 text-xs flex items-center gap-1 transition-colors"
                      title="Copy phone number"
                    >
                      {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 font-medium">WhatsApp / Phone</p>
                    <a
                      href="https://wa.me/919468579471"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#1C1917] hover:text-emerald-700 transition-colors inline-flex items-center gap-1"
                    >
                      <span>+91 9468579471</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* GitHub Card */}
                <div className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-stone-200 text-stone-800">
                      <GithubIcon className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 font-medium">GitHub Profile</p>
                    <a
                      href="https://github.com/naraina20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#1C1917] hover:text-amber-700 transition-colors inline-flex items-center gap-1"
                    >
                      <span>github.com/naraina20</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                      <MapPin className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 font-medium">Location</p>
                    <p className="text-sm font-bold text-[#1C1917]">
                      Wadgaon Sheri, Pune, India
                    </p>
                    <p className="text-[11px] text-stone-500">Open to Worldwide Remote Roles</p>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp CTA Button */}
              <div className="pt-2">
                <a
                  href="https://wa.me/919468579471?text=Hi%20Narayan,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1C1917] text-[#FAF7F2] font-semibold text-sm hover:bg-stone-800 shadow-sm transition-all active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Start WhatsApp Conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Contact Illustration */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-md aspect-square flex items-center justify-center p-2">
                <Image
                  src="/illustrations/we are open-pana-contact-us.svg"
                  alt="We Are Open - Contact Narayan Dewasi"
                  width={420}
                  height={420}
                  className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-xs text-stone-500 text-center font-medium mt-2">
                Always open for intriguing backend &amp; AI system challenges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
