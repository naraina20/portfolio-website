import Link from "next/link";
import { ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-[#E8E2D5] py-12 text-xs text-stone-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
          <span className="font-semibold text-stone-800">
            Narayan Dewasi
          </span>
          <span className="hidden sm:inline-block text-stone-300">&bull;</span>
          <span>AI Systems &amp; Backend Engineer &bull; Pune, India</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <span className="text-[11px] text-stone-400">
            Illustrations by{" "}
            <a
              href="https://storyset.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-600 hover:text-stone-900 underline underline-offset-2"
            >
              Storyset
            </a>{" "}
            &amp;{" "}
            <a
              href="https://lottiefiles.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-600 hover:text-stone-900 underline underline-offset-2"
            >
              LottieFiles
            </a>
          </span>

          <Link
            href="#about"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 transition-colors"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

