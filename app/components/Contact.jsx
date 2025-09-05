"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { site } from "@/lib/site";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${site.name} — Contact`,
    url: site.portfolioURL ? `${site.portfolioURL}#contact` : undefined,
    mainEntity: {
      "@type": "Person",
      name: site.name,
      email: site.email,
      sameAs: [site.github, site.linkedin].filter(Boolean),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Job Opportunities / Project Enquiries",
        email: site.email,
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
    },
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-red-50/40 py-16 md:py-24"
      aria-label="Contact"
    >
      <div className={container}>
        {/* JSON-LD for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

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
            me directly using the form or email below. Let's work together to
            build something great.
          </p>
        </motion.header>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          {/* === Form === */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm"
            // --- ACTION HOOKS ---
            // action="https://formspree.io/f/xxxxxxx" method="POST"
            // onSubmit={async (e)=>{/* call /api/contact */}}
            onSubmit={(e) => {
              e.preventDefault();
              // simulate success UI (replace with real submit)
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
          >
            {/* honeypot (spam guard) */}
            <input
              type="text"
              name="company_website"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1 text-sm">
                <span className="font-medium">Name</span>
                <input
                  name="name"
                  required
                  type="text"
                  className="rounded-xl border border-red-200 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/40"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-1 text-sm">
                <span className="font-medium">Email</span>
                <input
                  name="email"
                  required
                  type="email"
                  className="rounded-xl border border-red-200 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/40"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="grid gap-1 text-sm">
                <span className="font-medium">Subject</span>
                <input
                  name="subject"
                  type="text"
                  className="rounded-xl border border-red-200 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/40"
                  placeholder="Project, role, consulting…"
                />
              </label>
              <label className="grid gap-1 text-sm">
                <span className="font-medium">Budget / Range (optional)</span>
                <select
                  name="budget"
                  className="rounded-xl border border-red-200 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/40"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a rough range
                  </option>
                  <option value="tbd">TBD</option>
                  <option value="1k-3k">$1k – $3k</option>
                  <option value="3k-10k">$3k – $10k</option>
                  <option value="10k+">$10k+</option>
                </select>
              </label>
            </div>

            <label className="mt-4 grid gap-1 text-sm">
              <span className="font-medium">Message</span>
              <textarea
                name="message"
                rows="5"
                required
                className="rounded-xl border border-red-200 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/40"
                placeholder="Tell me about your project, timeline, and goals…"
              />
            </label>

            <label className="mt-4 flex items-start gap-2 text-xs text-neutral-600">
              <input type="checkbox" required className="mt-0.5" /> I agree to
              be contacted back about this inquiry.
            </label>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow"
                aria-live="polite"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Sent!
                  </>
                ) : (
                  <>
                    Request a Consultation <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                Email directly
              </a>
            </div>
          </motion.form>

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
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-red-600" />
                  <span>Open to Backend roles (India / Remote / Global).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-red-600" />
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
