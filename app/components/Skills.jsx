"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Monitor,
  Server,
  Settings,
  Terminal,
} from "lucide-react";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Skills() {
  const groups = [
    {
      title: "Core Backend",
      icon: Server,
      desc: "Building reliable APIs and microservices with modern Java frameworks.",
      items: [
        { label: "Java 17", level: 90 },
        { label: "Spring Boot", level: 90 },
        { label: "Spring Cloud", level: 80 },
        { label: "REST/gRPC", level: 85 },
      ],
    },
    {
      title: "Data & Messaging",
      icon: Database,
      desc: "Streaming, caching, and persistence layers for scalable systems.",
      items: [
        { label: "PostgreSQL", level: 85 },
        { label: "Kafka", level: 80 },
        { label: "Redis", level: 85 },
        { label: "Elasticsearch", level: 75 },
      ],
    },
    {
      title: "DevOps & Cloud",
      icon: Cloud,
      desc: "Infrastructure, monitoring, and deployments across distributed systems.",
      items: [
        { label: "Docker", level: 85 },
        { label: "Kubernetes", level: 80 },
        { label: "AWS", level: 75 },
        { label: "CI/CD", level: 80 },
        { label: "Grafana", level: 70 },
      ],
    },
    {
      title: "Web & Tools",
      icon: Monitor,
      desc: "Frontend frameworks, testing, and developer productivity toolchains.",
      items: [
        { label: "Next.js", level: 75 },
        { label: "React", level: 75 },
        { label: "Tailwind", level: 80 },
        { label: "Git", level: 85 },
        { label: "Jest", level: 70 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-red-50/40 py-16 md:py-24"
      aria-label="Technical skills and expertise"
    >
      <div className={container}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <header className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Skills & Expertise
            </h2>
            <p className="mt-3 text-neutral-700">
              A blend of{" "}
              <strong className="text-red-700">backend engineering</strong>,
              cloud-native deployments, and developer tooling experience. Strong
              focus on <strong className="text-red-700">performance</strong>,
              observability, and developer velocity.
            </p>
          </header>

          {/* Skills grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {groups.map((g, idx) => (
              <motion.article
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                {/* Header */}
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-700">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{g.title}</h3>
                    <p className="text-xs text-neutral-600">{g.desc}</p>
                  </div>
                </div>

                {/* Items with progress bars */}
                <div className="mt-4 space-y-4">
                  {g.items.map((s) => (
                    <div key={s.label}>
                      <div className="flex items-center justify-between text-xs font-medium text-neutral-700">
                        <span>{s.label}</span>
                        <span className="text-neutral-500">{s.level}%</span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-full bg-red-100">
                        <div
                          className="h-2 rounded-full bg-red-600 transition-all"
                          style={{ width: `${s.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* SEO-friendly bottom blurb */}
          <p className="mt-10 text-center text-sm text-neutral-600">
            From <strong>microservices architecture</strong> to{" "}
            <strong>cloud-native deployments</strong>, these skills represent
            the toolkit I use to deliver reliable, scalable, and performant
            software.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
