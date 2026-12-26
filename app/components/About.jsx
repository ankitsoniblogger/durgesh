"use client";

import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  CheckCircle2,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { site } from "@/lib/site";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function About() {
  // Grid stat cards (one is visually highlighted)
  const stats = [
    {
      k: "Experience",
      v: site.experience,
      icon: Award,
      highlight: true,
      desc: "Java, Spring Boot, and event-driven distributed systems.",
    },
    {
      k: "Current Base",
      v: site.location,
      icon: MapPin,
      desc: "Open to India / Remote / Global roles.",
    },
    {
      k: "Specialty",
      v: "Distributed Services",
      icon: Server,
      desc: "Reliability, observability & performance at scale.",
    },
    {
      k: "Focus Areas",
      v: "Latency & Throughput",
      icon: Gauge,
      desc: "Caching, async pipelines, and P99 improvements.",
    },
    {
      k: "Data & Messaging",
      v: "Kafka • Redis • MySQL",
      icon: Database,
      desc: "Event streams, idempotency & saga patterns.",
    },
    {
      k: "Open Source",
      v: "Contributor-friendly",
      icon: GitBranch,
      desc: "Happy to collaborate & review PRs.",
    },
  ];

  // Tech focus chips
  const focus = [
    { label: "Java 17", icon: Cpu },
    { label: "Spring Boot", icon: Server },
    { label: "Kafka", icon: Database },
    { label: "Redis", icon: Database },
    { label: "Docker/K8s", icon: Server },
    { label: "AWS", icon: CloudIcon },
    { label: "LLM APIs", icon: Sparkles },
    { label: "TDD & CI/CD", icon: Target },
  ];

  // Key bullet points (SEO-leaning but natural)
  const bullets = [
    "Design and evolve microservices with clean contracts and strong SLOs.",
    "Reduce P99 latency using caching, batching, async workers, and backpressure.",
    "Own CI/CD, rollout strategies, and incident response to improve MTTR.",
  ];

  const achievements = [
    {
      title: "40% efficiency gain",
      text: "Automated 70% of CRM operations with intelligent workflow pipelines.",
      icon: Gauge,
    },
    {
      title: "AI-powered dev velocity",
      text: "Brought GitHub Copilot and LLM APIs into development, cutting feature time by ~30%.",
      icon: Sparkles,
    },
    {
      title: "Sub-100ms promotion engine",
      text: "Real-time coupon evaluation handling millions of cart validations daily.",
      icon: Server,
    },
    {
      title: "25% engagement uplift",
      text: "Distributed notification and lead-approval systems, with approval accuracy up 20%.",
      icon: Target,
    },
    {
      title: "Faster brand onboarding",
      text: "End-to-end onboarding automation for enterprise brands with zero data integrity issues.",
      icon: BadgeCheck,
    },
    {
      title: "100% security compliance",
      text: "Led root to non-root access migration across all cluster and database environments.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-16 md:py-24">
      <div className={container}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <header className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              About Me
            </h2>
            <p className="mt-4 text-neutral-700">
              I’m a backend engineer focused on{" "}
              <strong className="font-semibold text-red-700">
                scalable microservices
              </strong>
              , performance, and reliability. I design APIs, break monoliths
              into well-factored services, and bring AI into both products and
              development workflows. I care about TDD, CI/CD, SOLID principles,
              and Agile delivery.
            </p>
          </header>

          {/* Hero highlight strip */}
          <div className="mt-6 rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 to-white p-4 sm:p-5">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-red-600 text-white shadow-sm shadow-red-600/30">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-red-700">
                    Impact Mindset
                  </p>
                  <p className="text-sm text-neutral-700">
                    Ship measurable improvements—latency down, throughput up,
                    incidents fewer.
                  </p>
                </div>
              </div>

              <a
                href="#projects"
                className="mt-2 inline-flex items-center justify-center rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-600 hover:text-white sm:mt-0"
              >
                See Featured Work
              </a>
            </div>
          </div>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          {stats.map(({ k, v, icon: Icon, desc, highlight }, idx) => (
            <article
              key={k}
              className={[
                "relative rounded-2xl border bg-white p-5 shadow-sm",
                highlight
                  ? "border-red-200 ring-1 ring-red-100"
                  : "border-red-100",
              ].join(" ")}
            >
              {highlight && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  <BadgeCheck className="h-3.5 w-3.5" /> Highlight
                </span>
              )}
              <div className="flex items-start gap-3">
                <span
                  className={[
                    "grid h-10 w-10 flex-none place-items-center rounded-xl",
                    highlight
                      ? "bg-red-600 text-white shadow-sm shadow-red-600/30"
                      : "bg-red-50 text-red-700",
                  ].join(" ")}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    {k}
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-neutral-900">
                    {v}
                  </div>
                  {desc && (
                    <p className="mt-1 text-sm text-neutral-700">{desc}</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </motion.div>

        {/* Key bullets */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 grid gap-4 lg:grid-cols-2"
        >
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">What I do best</h3>
            <ul className="mt-3 space-y-2">
              {bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-neutral-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-red-600" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech focus chips */}
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Tech focus</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {focus.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-neutral-600">
              Comfortable across CI/CD, profiling, log aggregation, tracing, and
              dashboards for proactive reliability.
            </p>
          </div>
        </motion.div>

        {/* Credibility bar */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 overflow-hidden rounded-2xl border border-red-100 bg-white p-6 shadow-sm"
          aria-labelledby="achievements-title"
        >
          <h3 id="achievements-title" className="text-lg font-semibold">
            Key achievements
          </h3>
          <ul className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-red-50 text-red-700">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-0.5 text-sm text-neutral-700">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}

/* --------------------------- Small helper icon --------------------------- */
// Minimal cloud icon to keep deps tidy (lucide has Cloud, but we keep style inline)
function CloudIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={props.className}
      aria-hidden="true"
    >
      <path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.5 2" />
      <path d="M5 19h12.5" />
    </svg>
  );
}
