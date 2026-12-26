"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { site } from "@/lib/site";
import {
  Github,
  ExternalLink,
  Globe,
  Star,
  ShieldCheck,
  Rocket,
  Zap,
  BookOpen,
  ServerCog,
  Layers,
  Code2,
  Cpu,
  Database,
  Network,
  Shield,
  Sparkles,
  Timer,
  Users,
  FolderGit2,
} from "lucide-react";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Projects() {
  // === Replace links/images with your real ones ===
  const featured = {
    category: "FinTech",
    title: "Payment Wallet Application",
    desc: "Enterprise-grade digital wallet built by a 6-dev team in 4 days. Secure payments, real-time transaction monitoring, and analytics on a modern microservices backend.",
    image: "/projects/payment-wallet.svg", // leave empty string for gradient fallback
    github: "https://github.com/durgeshsoni/Wallet-app",
    live: "", // optional
    metrics: [
      { label: "Security Score", value: "A+", icon: Shield },
      { label: "Code Quality", value: "95%", icon: Star },
      { label: "API Coverage", value: "100%", icon: BookOpen },
    ],
    features: [
      {
        icon: ShieldCheck,
        text: "Multi-layered security with JWT + encryption",
      },
      { icon: Zap, text: "Real-time transactions & instant notifications" },
      { icon: Rocket, text: "Analytics dashboard with actionable insights" },
      { icon: BookOpen, text: "Swagger UI docs & typed contracts" },
      { icon: ServerCog, text: "Robust error handling and input validation" },
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "MySQL",
      "Swagger",
      "Lombok",
      "JWT",
      "REST APIs",
      "Microservices",
    ],
    lang: "Java",
  };

  const projects = [
    {
      title: "AI-Powered Stock Analyzer Platform",
      desc: "Multi-factor engine combining fundamentals, technical indicators, and sentiment into Buy / Hold / Sell calls, explained in plain language by an LLM layer. Includes an IPO analyzer and real-time Kafka and Redis data pipelines.",
      tags: [
        "Java",
        "Spring Boot",
        "LLM APIs",
        "Apache Kafka",
        "Redis",
        "AWS",
        "REST APIs",
      ],
      github: "", // add the repo link to show the buttons
      image: "/projects/stock-analyzer.svg",
      lang: "Java",
      category: "AI",
    },
    {
      title: "Automatic Trading Platform",
      desc: "Multi-broker auto-trading with subscription scripts, wallets, real-time sockets, and $1/trade fee.",
      tags: ["Node.js", "Postgres", "WebSockets"],
      github: "", // no public repo; buttons stay hidden while empty
      image: "/projects/trading-platform.svg",
      lang: "JavaScript",
      category: "Trading",
    },
    {
      title: "Crypto Futures Bot",
      desc: "Binance testnet bot with ATR SL/TP, MTF signals, VWAP & FVG confirmation, concurrency control.",
      tags: ["Python", "Pandas", "AsyncIO", "Binance API"],
      github: "", // no public repo; buttons stay hidden while empty
      image: "/projects/futures-bot.svg",
      lang: "Python",
      category: "Automation",
    },
    {
      title: "Food Delivery App",
      desc: "Modern food delivery platform inspired by Zomato, featuring advanced restaurant discovery, interactive menu systems, intelligent cart management, and seamless order processing. Built with cutting-edge React technologies for optimal user experience.",
      tags: ["Next.js", "API Integration", "SEO", "Tailwind"],
      github: "https://github.com/durgeshsoni/Food-App",
      image: "/projects/food-delivery.svg",
      lang: "JavaScript",
      category: "Full Stack Project",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [featured, ...projects].map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: p.title,
        description: p.desc,
        programmingLanguage: p.lang,
        codeRepository: p.github || undefined,
        url: p.github || undefined,
        author: { "@id": `${site.portfolioURL}/#person` },
      },
    })),
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-red-50/40 py-16 md:py-24"
      aria-label="Featured projects"
    >
      <div className={container}>
        <header className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-neutral-700">
            Select work across <strong className="text-red-700">fintech</strong>
            , <strong className="text-red-700">AI and trading automation</strong>, and{" "}
            <strong className="text-red-700">SEO-driven web apps</strong>.
          </p>
        </header>

        {/* JSON-LD for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* === Featured Large Card === */}
        <FeaturedProject data={featured} />

        {/* === Rest of projects grid === */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.map((p, idx) => (
            <ProjectCard key={p.title} p={p} idx={idx} />
          ))}
        </div>

        {/* === Bottom CTA === */}
        <div className="mt-12 flex items-center justify-center">
          <a
            href={`${site.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow"
            aria-label="Explore more projects on GitHub"
          >
            <FolderGit2 className="h-4 w-4" />
            Explore more projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Featured Project --------------------------- */

function FeaturedProject({ data }) {
  const {
    category,
    title,
    desc,
    image,
    github,
    live,
    metrics = [],
    features = [],
    stack = [],
  } = data;

  const hasImage = Boolean(image);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-8 overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: media */}
        <div className="relative min-h-[360px] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[420px]">
          {hasImage ? (
            <Image
              src={image}
              alt={`${title} illustration`}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          ) : (
            <div
              className="absolute inset-0 bg-gradient-to-br from-red-200 via-rose-100 to-white"
              aria-hidden="true"
            />
          )}

          {/* category pill */}
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-red-600/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
            {category}
          </span>

          {/* quick metrics chips */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
            {metrics.map((m, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-full bg-neutral-900/90 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur"
              >
                <m.icon className="h-3.5 w-3.5" />
                {m.label}: {m.value}
              </span>
            ))}
          </div>
        </div>

        {/* Right: content */}
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-red-500 via-red-500 to-emerald-600 bg-clip-text text-transparent">
              {title}
            </span>
          </h3>
          <p className="mt-3 text-neutral-700">{desc}</p>

          {/* features */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-700">
              Key Features
            </h4>
            <ul className="mt-2 space-y-2">
              {features.map((f, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-neutral-800"
                >
                  <f.icon className="mt-0.5 h-4 w-4 flex-none text-red-600" />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* stack */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-700">
              Tech Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {stack.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                >
                  {stackIcon(t)}
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA row */}
          <div className="mt-8 flex flex-wrap gap-2">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow"
              aria-label={`View ${title} on GitHub`}
            >
              <Github className="h-4 w-4" />
              View Code
            </a>
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
                aria-label={`Open live demo of ${title}`}
              >
                <Globe className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ----------------------------- Grid Card ----------------------------- */

function ProjectCard({ p, idx }) {
  const hasImage = Boolean(p.image);
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.05 * idx }}
      className="group relative overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        {hasImage ? (
          <Image
            src={p.image}
            alt={`${p.title} illustration`}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className={gradientFor(idx)} aria-hidden="true" />
        )}

        {p.category && (
          <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-neutral-900/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
            {p.category}
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="mt-2 text-sm text-neutral-700">{p.desc}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700"
            >
              {t}
            </span>
          ))}
        </div>

        {p.github && (
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:translate-y-[-1px] hover:shadow"
              aria-label={`View ${p.title} on GitHub`}
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
              aria-label={`Open ${p.title} repository`}
            >
              View repo <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

/* ----------------------------- Utilities ----------------------------- */

function gradientFor(i) {
  return [
    "h-full w-full bg-gradient-to-br from-red-100 via-rose-50 to-white",
    "h-full w-full bg-gradient-to-br from-rose-100 via-red-50 to-white",
    "h-full w-full bg-gradient-to-br from-red-50 via-white to-rose-50",
    "h-full w-full bg-gradient-to-br from-red-200 via-rose-100 to-white",
  ][i % 4];
}

function stackIcon(label) {
  const l = label.toLowerCase();
  if (l.includes("java") || l.includes("jwt"))
    return <Cpu className="h-3.5 w-3.5" />;
  if (l.includes("spring")) return <ServerCog className="h-3.5 w-3.5" />;
  if (l.includes("mysql")) return <Database className="h-3.5 w-3.5" />;
  if (l.includes("rest") || l.includes("api"))
    return <Network className="h-3.5 w-3.5" />;
  if (l.includes("swagger")) return <BookOpen className="h-3.5 w-3.5" />;
  if (l.includes("micro")) return <Layers className="h-3.5 w-3.5" />;
  return <Code2 className="h-3.5 w-3.5" />;
}
