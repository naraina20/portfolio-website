import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Narayan Dewasi | AI Systems & Backend Engineer",
  description:
    "Portfolio of Narayan Dewasi, an AI Systems and Backend Engineer with 3+ years experience engineering resilient microservices, production RAG pipelines, and stateful LangGraph multi-agent workflows.",
  keywords: [
    "Narayan Dewasi",
    "AI Systems Engineer",
    "Backend Developer",
    "Django Developer Pune",
    "Python AI Engineer",
    "LangGraph Multi-Agent",
    "RAG Architecture",
    "FastAPI",
    "WebSockets",
    "Distributed Systems",
    "Next.js",
  ],
  authors: [{ name: "Narayan Dewasi", url: "https://github.com/naraina20" }],
  creator: "Narayan Dewasi",
  metadataBase: new URL("https://narayan-dewasi.dev"),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://narayan-dewasi.dev",
    siteName: "Narayan Dewasi Portfolio",
    title: "Narayan Dewasi | AI Systems & Backend Engineer",
    description:
      "Specialized in high-throughput backends (Django/FastAPI) and autonomous agentic workflows (LangGraph, RAG). 3+ years of battle-tested engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Narayan Dewasi | AI Systems & Backend Engineer",
    description:
      "Specialized in high-throughput backends (Django/FastAPI) and autonomous agentic workflows (LangGraph, RAG).",
    creator: "@naraina20",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Narayan Dewasi",
    jobTitle: "AI Systems & Backend Engineer",
    url: "https://narayan-dewasi.dev",
    sameAs: ["https://github.com/naraina20"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Wadgaon Sheri, Pune",
      addressRegion: "Maharashtra",
      addressCountry: "India",
    },
    knowsAbout: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Retrieval-Augmented Generation (RAG)",
      "Autonomous AI Agents",
      "LLM Fine-Tuning",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Node.js",
      "WebSockets",
      "WebRTC",
      "AWS (EC2, Lambda, S3)",
    ],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Mangalayatan University",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1C1917]">
        {children}
      </body>
    </html>
  );
}
