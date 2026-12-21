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

const SITE_URL = "https://bodhixtech.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Narayan Dewasi | GenAI Full Stack Developer — BodhiXTech",
    template: "%s | Narayan Dewasi — BodhiXTech",
  },
  description:
    "Narayan Dewasi (bodhixtech.in) — GenAI Full Stack Developer in Pune, India. Building production RAG, LangGraph agents, Django, FastAPI, Next.js & backend systems.",
  keywords: [
    "Narayan Dewasi",
    "Narayan Dewasi Portfolio",
    "BodhiXTech",
    "bodhixtech.in",
    "GenAI Full Stack Developer",
    "Generative AI Developer",
    "GenAI Developer Pune",
    "AI Systems Engineer",
    "Backend Developer",
    "Full Stack Developer",
    "Python AI Engineer",
    "Django Developer",
    "Django Developer Pune",
    "FastAPI Developer",
    "MERN Stack Developer",
    "Node.js Developer",
    "Next.js Developer",
    "LangGraph Multi-Agent",
    "LangChain",
    "RAG Architecture",
    "Retrieval-Augmented Generation",
    "LLM Fine-Tuning",
    "Qwen-3 Fine-Tuning",
    "Autonomous AI Agents",
    "Django REST Framework",
    "WebSockets",
    "WebRTC",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis Caching",
    "AWS EC2 Lambda S3",
    "Distributed Systems",
    "Freelance AI Developer India",
    "Freelance Backend Developer Pune",
  ],
  applicationName: "BodhiXTech",
  authors: [{ name: "Narayan Dewasi", url: SITE_URL }],
  creator: "Narayan Dewasi",
  publisher: "Narayan Dewasi",
  category: "technology",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon-bodhixtech.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon-bodhixtech.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "BodhiXTech | Narayan Dewasi",
    title: "Narayan Dewasi | GenAI Full Stack Developer — BodhiXTech",
    description:
      "Portfolio of Narayan Dewasi (bodhixtech.in), GenAI Full Stack Developer. 3+ years building high-throughput Django & FastAPI backends, Next.js apps, RAG pipelines, and LangGraph multi-agent workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Narayan Dewasi | GenAI Full Stack Developer — BodhiXTech",
    description:
      "GenAI Full Stack Developer (bodhixtech.in). Specialized in Django, FastAPI, Next.js, RAG pipelines & LangGraph multi-agent workflows.",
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
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "BodhiXTech | Narayan Dewasi",
        alternateName: ["BodhiXTech", "bodhixtech.in", "Narayan Dewasi Portfolio"],
        description:
          "Portfolio of Narayan Dewasi, AI Systems, Backend & Full Stack Engineer specializing in Django, FastAPI, Next.js, RAG, and LangGraph multi-agent workflows.",
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Narayan Dewasi | GenAI Full Stack Developer — BodhiXTech",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Narayan Dewasi",
        alternateName: ["BodhiXTech", "naraina20"],
        jobTitle: "GenAI Full Stack Developer",
        description:
          "AI Systems & Backend Engineer with 3+ years of experience building high-throughput Django/FastAPI APIs, Next.js & MERN applications, production RAG pipelines, and stateful LangGraph multi-agent workflows.",
        url: SITE_URL,
        email: "mailto:narainad308@gmail.com",
        telephone: "+91-9468579471",
        sameAs: [
          "https://github.com/naraina20",
          "https://customaitools.bodhixtech.in/",
          "https://aiproctor.bodhixtech.in/",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Wadgaon Sheri, Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Python",
          "Django",
          "Django REST Framework",
          "FastAPI",
          "Next.js",
          "React",
          "MERN Stack",
          "LangGraph",
          "LangChain",
          "Retrieval-Augmented Generation (RAG)",
          "Autonomous AI Agents",
          "LLM Fine-Tuning",
          "Qwen-3",
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Redis",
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
      },
      {
        "@type": "SoftwareApplication",
        name: "Custom AI Tool Builder & Indian Tax Chatbot",
        url: "https://customaitools.bodhixtech.in/",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        author: { "@id": `${SITE_URL}/#person` },
        description:
          "Autonomous tool generation engine and fine-tuned Qwen-3 Indian Income Tax & GST chatbot with dynamic RAG and model fallback routing.",
      },
      {
        "@type": "SoftwareApplication",
        name: "Real-Time AI Interview Proctoring System",
        url: "https://aiproctor.bodhixtech.in/",
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        author: { "@id": `${SITE_URL}/#person` },
        description:
          "Low-latency WebRTC mesh interview proctoring platform with client-side MediaPipe Vision distraction detection and Socket.IO audit telemetry.",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1C1917]">
        {children}
      </body>
    </html>
  );
}
