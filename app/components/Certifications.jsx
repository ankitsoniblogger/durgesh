"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "@/lib/site";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 pb-16 md:pb-24"
      aria-labelledby="certifications-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={container}
      >
        <h2
          id="certifications-title"
          className="text-2xl font-bold tracking-tight md:text-3xl"
        >
          Certifications
        </h2>
        <ul className="mt-6 divide-y divide-red-100 rounded-2xl border border-red-100 bg-white shadow-sm">
          {certifications.map((c) => (
            <li key={c.name} className="flex items-start gap-3 p-4 sm:px-6">
              <Award
                className="mt-0.5 h-5 w-5 flex-none text-red-600"
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-neutral-600">{c.issuer}</p>
              </div>
              <span className="text-sm font-medium text-neutral-600">
                {c.year}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
