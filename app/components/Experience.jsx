"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Calendar,
  MapPin,
  Award,
  BadgeCheck,
  CheckCircle2,
  Layers,
  Cpu,
  Database,
  Cloud,
  Network,
  TrendingUp,
} from "lucide-react";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

/* -------------------------------------------------------------------------- */
/*                               Experience Page                               */
/* -------------------------------------------------------------------------- */
export default function Experience() {
  const roles = [
    {
      title: "Senior Software Engineer",
      company: "Capillary Technologies",
      type: "Full-time",
      location: "Bangalore, India",
      period: "Nov 2025 — Oct 2026",
      highlights: [
        "Led brand migration and onboarding automation, integrating multiple enterprise brands into the platform through scalable onboarding workflows that reduced onboarding time and ensured seamless data transition across distributed systems.",
        "Engineered a high-performance promotion engine for real-time coupon evaluation and validation on every cart transaction, processing millions of validations daily with sub-100ms response time.",
        "Refactored coupon evaluation logic into a scalable microservices architecture, ensuring accurate pricing, discount application, and complex business-rule handling under heavy production load.",
        "Hardened system security by migrating cluster and database access from root to non-root users, reducing vulnerability risks and achieving compliance across all distributed environments.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "Microservices",
        "AWS",
        "MySQL",
        "API Design",
      ],
    },
    {
      title: "Software Development Engineer, Java Backend",
      company: "NoBroker Technologies",
      type: "Full-time",
      location: "Bangalore, India",
      period: "Jul 2022 — Oct 2025",
      highlights: [
        "Designed and delivered highly scalable backend systems using Java, Spring Boot, and microservices, supporting millions of daily transactions with zero-downtime deployments.",
        "Built AI-integrated automation pipelines that eliminated 70% of manual CRM operations and increased operational efficiency by 40%.",
        "Optimized KYC and onboarding automation workflows, reducing verification turnaround time while ensuring full regulatory compliance.",
        "Architected distributed lead-approval and real-time notification systems on Apache Kafka, improving approval accuracy by 20% and customer engagement by 25%.",
        "Integrated Spring Batch pipelines for large-scale data synchronization across 5+ sources, enabling near-real-time processing.",
        "Delivered a Customer 360 platform consolidating multi-source data into a unified backend, giving business teams richer customer insights.",
        "Improved deep-linking functionality, reducing user navigation time by ~30%.",
        "Created a reusable notes module that multiple internal teams integrate through one unified solution.",
        "Collaborated with product managers, data engineers, and data scientists to align API design and technical architecture with product goals.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Apache Kafka",
        "Spring Batch",
        "AWS",
        "MySQL",
        "API Design",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="scroll-mt-20 py-16 md:py-24"
      aria-label="Professional experience"
    >
      <div className={container}>
        <header className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Professional Experience
          </h2>
          <p className="mt-3 text-neutral-700">
            Impactful backend engineering across{" "}
            <strong className="text-red-700">microservices</strong>,{" "}
            <strong className="text-red-700">performance optimization</strong>,
            and <strong className="text-red-700">cloud-native</strong>{" "}
            deployments.
          </p>
        </header>

        <div className="mt-8 grid gap-8">
          {roles.map((r, i) => (
            <motion.article
              key={r.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative overflow-hidden rounded-2xl border border-red-100 bg-white p-6 shadow-sm"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1 rounded-l-2xl bg-gradient-to-b from-red-500 via-red-400 to-red-600"
              />

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-red-50 text-red-700">
                    <Layers className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">
                      {r.title}{" "}
                      <span className="text-red-600">@ {r.company}</span>
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-4 w-4" /> {r.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> {r.location}
                      </span>
                    </div>
                  </div>
                </div>

                <TypeBadge type={r.type} />
              </div>

              <div className="mt-4">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-700">
                  <Award className="h-4 w-4 text-red-600" />
                  Key Achievements
                </h4>
                <ul className="mt-2 space-y-2">
                  {r.highlights.map((h, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-neutral-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-red-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-red-100 pt-4">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-700">
                  <Cpu className="h-4 w-4 text-red-600" />
                  Technologies & Skills
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                    >
                      {iconFor(t)}
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {/* === Career Highlights Strip (new) === */}
        <CareerHighlights
          items={[
            { value: "4.5+", label: "Years Experience" },
            { value: "70%", label: "CRM Tasks Automated" },
            { value: "40%", label: "Efficiency Increase" },
          ]}
        />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Career Highlights                              */
/* -------------------------------------------------------------------------- */
function CareerHighlights({ items }) {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="mt-6 rounded-3xl border border-red-100 bg-white/90 p-5 shadow-sm"
      aria-label="Career highlights summary"
    >
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-red-50 text-red-700">
          <TrendingUp className="h-5 w-5" />
        </span>
        <h3 className="text-base font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-red-500 via-fuchsia-500 to-emerald-500 bg-clip-text text-transparent">
            Career Highlights
          </span>
        </h3>
      </div>

      <div className="mt-4 grid gap-6 sm:grid-cols-3">
        {items.map((it, idx) => (
          <Highlight key={idx} value={it.value} label={it.label} />
        ))}
      </div>
    </motion.aside>
  );
}

function Highlight({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-xl font-extrabold tracking-tight text-red-600 sm:text-2xl">
        {value}
      </div>
      <div className="mt-1 text-xs text-neutral-600">{label}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */
function TypeBadge({ type }) {
  const isFullTime = /full/i.test(type);
  return (
    <span
      className={[
        "inline-flex flex-none items-center self-start whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold",
        isFullTime
          ? "bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white"
          : "bg-gradient-to-r from-emerald-500 to-lime-500 text-white",
      ].join(" ")}
      title={type}
    >
      <BadgeCheck className="mr-1 h-3.5 w-3.5" />
      {type}
    </span>
  );
}

function iconFor(label) {
  const l = label.toLowerCase();
  if (l.includes("java")) return <Cpu className="h-3.5 w-3.5" />;
  if (l.includes("spring")) return <Building2 className="h-3.5 w-3.5" />;
  if (l.includes("micro")) return <Network className="h-3.5 w-3.5" />;
  if (l.includes("aws")) return <Cloud className="h-3.5 w-3.5" />;
  if (l.includes("mysql") || l.includes("rest") || l.includes("api"))
    return <Database className="h-3.5 w-3.5" />;
  if (l.includes("architecture") || l.includes("performance"))
    return <Cpu className="h-3.5 w-3.5" />;
  return null;
}
