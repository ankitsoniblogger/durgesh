"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cloud,
  Gauge,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  Timer,
  Workflow,
} from "lucide-react";
import { site } from "@/lib/site";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

const services = [
  {
    title: "API & Microservices Development",
    icon: Server,
    desc: "REST and gRPC services in Java and Spring Boot, from new builds to extending an existing platform.",
  },
  {
    title: "Performance Optimization",
    icon: Gauge,
    desc: "Finding and fixing slow paths with query tuning, Redis caching, and Kafka-based async processing.",
  },
  {
    title: "Workflow Automation",
    icon: Workflow,
    desc: "Internal tools, approval systems, and notifications that take manual steps out of daily operations.",
  },
  {
    title: "Cloud & Deployment",
    icon: Cloud,
    desc: "Docker, Kubernetes, and CI/CD on AWS, with monitoring and safer database and cluster access.",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-red-50/40 py-16 md:py-24"
      aria-label="Contact"
    >
      <div className={container}>
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            <span className="bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
              Backend Development & Consulting Services
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-700">
            I read every message. Whether you need a backend developer for a new
            project, are looking to collaborate, or need expert{" "}
            <strong>backend consulting services</strong>, you can reach out to
            me directly by email. Let&apos;s work together to build something
            great.
          </p>
        </motion.header>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          {/* === Services === */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="flex flex-col rounded-2xl border border-red-100 bg-white p-6 shadow-sm"
          >
            <ul className="grid flex-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.title}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-700">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-700">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-red-100 pt-5">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Backend consultation request")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow"
              >
                <Mail className="h-4 w-4" aria-hidden />
                Request a Consultation
              </a>
            </div>
          </motion.div>

          {/* === Sidebar: quick contact + availability === */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid content-start gap-4"
          >
            {/* card: direct contact */}
            <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-50 text-red-700">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="text-base font-extrabold tracking-tight">
                  Reach me
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-sm text-neutral-800">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-red-600" />
                  <a className="hover:underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-red-600" />
                  <span>{site.location}</span>
                </div>
                {/* Optional phone (fill in site.phone to show) */}
                {site.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-red-600" />
                    <a className="hover:underline" href={`tel:${site.phone}`}>
                      {site.phone}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={site.github}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* card: availability */}
            <div className="rounded-2xl border border-red-100 bg-white p-6 text-sm text-neutral-800 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-50 text-red-700">
                  <Timer className="h-5 w-5" />
                </span>
                <h3 className="text-base font-extrabold tracking-tight">
                  Availability
                </h3>
              </div>
              <ul className="mt-3 space-y-2">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-red-600" />
                  <span>Immediate joiner, open to Senior Backend roles (India / Remote / Global).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-red-600" />
                  <span>Typical response within 24 hours.</span>
                </li>
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
