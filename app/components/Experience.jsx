"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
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
      title: "SDE 2 | Java Backend Developer",
      company: "Capillary Technologies",
      type: "Full-time",
      location: "Bangalore, India",
      period: "Dec 2025 — Present",
      highlights: [
        "Led brand migration and onboarding initiatives, successfully integrating multiple brands into the platform by designing scalable onboarding workflows, reducing onboarding time and ensuring seamless data transition across systems.",
        "Engineered and optimized a high-performance promotion engine, enabling real-time coupon evaluation and validation for every cart, improving checkout efficiency and enhancing customer experience across high-traffic systems.",
        "Refactored and enhanced the coupon evaluation logic using scalable microservices architecture, ensuring accurate pricing, discount application, and handling of complex business rules under heavy load.",
        "Strengthened system security by migrating cluster and database access from root to non-root users, aligning with security best practices, reducing vulnerability risks, and improving compliance across distributed environments.",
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
      title: "SDE | Java Backend Developer",
      company: "NoBroker",
      type: "Full-time",
      location: "Bangalore, India",
      period: "Jul 2022 — Dec 2025",
      highlights: [
        "Built Workflow Automation tool that automated ~70% of CRM tasks, reducing manual effort and increasing operational efficiency by ~40%.",
        "Optimized notification systems, boosting user engagement by ~25%.",
        "Improved deep-linking functionality, reducing user navigation time by ~30%.",
        "Designed and built approval systems, improving process accuracy by ~35%.",
        "Created a reusable notes module for internal services, enabling multiple teams to integrate via a unified solution.",
        "Collaborated with cross-functional teams in distributed environments, leveraging Slack and Jira for asynchronous coordination.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "Microservices",
        "AWS",
        "MySQL",
        "API Design",
      ],
    }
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
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-700">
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
                <h5 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-700">
                  <Cpu className="h-4 w-4 text-red-600" />
                  Technologies & Skills
                </h5>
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
            { value: 4, suffix: "+", label: "Years Experience" },
            { value: 70, suffix: "%", label: "Task Automation" },
            { value: 40, suffix: "%", label: "Efficiency Increase" },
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
          <Highlight
            key={idx}
            value={it.value}
            suffix={it.suffix}
            label={it.label}
          />
        ))}
      </div>
    </motion.aside>
  );
}

function Highlight({ value, suffix = "", label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [num, setNum] = useState(0);

  // simple count-up when visible
  useEffect(() => {
    if (!inView) return;
    let frame;
    const start = performance.now();
    const duration = 900;
    const step = (t) => {
      const p = Math.min(1, (t - start) / duration);
      setNum(Math.floor(value * (0.2 + 0.8 * p))); // ease in a bit
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  const display = useMemo(() => `${num}${suffix}`, [num, suffix]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-xl font-extrabold tracking-tight sm:text-2xl">
        <span className="bg-red-500 bg-clip-text text-transparent">
          {display}
        </span>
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
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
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
