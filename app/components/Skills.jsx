"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Cloud,
  Database,
  FlaskConical,
  Layers,
  Monitor,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Skills() {
  const groups = [
    {
      title: "Languages & Frameworks",
      icon: Server,
      desc: "Reliable services on the modern Java and Spring stack.",
      items: [
        "Java",
        "Spring Boot",
        "Spring MVC",
        "Spring Security",
        "Spring Cloud",
        "Spring Batch",
        "WebFlux",
        "JavaScript",
      ],
    },
    {
      title: "API Development",
      icon: Braces,
      desc: "Clear contracts, from design through versioning.",
      items: [
        "RESTful APIs",
        "gRPC",
        "OpenAPI / Swagger",
        "API Gateway",
        "Rate Limiting",
        "API Versioning",
        "Webhooks",
        "Third-party API Orchestration",
      ],
    },
    {
      title: "Databases & Caching",
      icon: Database,
      desc: "Persistence, search, and caching for scalable systems.",
      items: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Elasticsearch",
        "Hibernate",
      ],
    },
    {
      title: "Messaging & Data Processing",
      icon: Workflow,
      desc: "Event streams and large-scale batch pipelines.",
      items: [
        "Apache Kafka",
        "Event-Driven Architecture",
        "Async Processing",
        "Batch Processing",
        "Data Synchronization",
        "Multi-source Data Integration",
      ],
    },
    {
      title: "DevOps & Cloud",
      icon: Cloud,
      desc: "Automated delivery and monitoring in the cloud.",
      items: [
        "AWS (EC2, S3, RDS)",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "GitHub Actions",
        "CI/CD",
        "Grafana",
      ],
    },
    {
      title: "Architecture & Patterns",
      icon: Layers,
      desc: "Designs that stay maintainable as systems grow.",
      items: [
        "Microservices",
        "System Design",
        "Distributed Systems",
        "SOLID Principles",
        "Design Patterns",
        "Domain-Driven Design",
        "Agile / Scrum",
      ],
    },
    {
      title: "AI & Dev Automation",
      icon: Sparkles,
      desc: "LLMs in products and in the development workflow.",
      items: [
        "LLM API Integration",
        "GitHub Copilot",
        "AI-Powered Code Review",
        "Code Automation",
        "Onboarding Automation",
      ],
    },
    {
      title: "Testing & Quality",
      icon: FlaskConical,
      desc: "Confidence at every level of the test pyramid.",
      items: [
        "JUnit",
        "Mockito",
        "TDD",
        "Integration Testing",
        "Contract Testing",
        "Jest",
      ],
    },
    {
      title: "Web & Tools",
      icon: Monitor,
      desc: "Frontend and everyday collaboration tools.",
      items: [
        "Next.js",
        "React",
        "Tailwind",
        "Git",
        "Maven",
        "Jira",
        "Trello",
        "Slack",
        "IntelliJ IDEA",
        "Postman",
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
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((g, idx) => (
              <motion.article
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.05 }}
                className="relative rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                {/* Header */}
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-red-50 text-red-700">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{g.title}</h3>
                    <p className="text-xs text-neutral-600">{g.desc}</p>
                  </div>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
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
