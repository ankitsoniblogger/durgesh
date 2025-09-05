"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function FAQ() {
  const faqs = [
    {
      q: "What roles are you targeting?",
      a: "SDE-2 Backend Engineer, Java/Spring Boot microservices, Platform/Infra-adjacent roles.",
    },
    {
      q: "Do you work with frontend?",
      a: "Yes, I dabble with Next.js and React for internal tools and SEO-first landing pages.",
    },
    {
      q: "Preferred stack?",
      a: "Java 17, Spring Boot, Kafka, Redis, Postgres, Docker/K8s on AWS, with OpenTelemetry for tracing.",
    },
  ];

  return (
    <section id="faq" className="scroll-mt-20 py-16 md:py-24">
      <div className={container}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">FAQ</h2>
          <div className="mt-6 divide-y divide-red-100 rounded-2xl border border-red-100 bg-white">
            {faqs.map((f, i) => (
              <details key={i} className="group p-5 open:bg-red-50/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-left">
                  <span className="text-base font-semibold">{f.q}</span>
                  <ChevronDown className="h-5 w-5 transition group-open:rotate-180" />
                </summary>
                <p className="mt-2 max-w-3xl text-sm text-neutral-700">{f.a}</p>
              </details>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
