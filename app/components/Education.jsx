"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  MapPin,
  BookOpen,
  CheckCircle2,
  Sparkles,
  BadgeCheck,
} from "lucide-react";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Education() {
  const items = [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "Manipal University Jaipur",
      period: "Aug 2023 — Jul 2025",
      location: "Jaipur, India",
      status: "Completed",
      expected: "July 2025",
      summary:
        "Advanced study in computer applications with focus on software development, algorithms, and system design.",
      areas: [
        "Advanced Software Development",
        "Algorithm Design & Analysis",
        "Database Management Systems",
        "System Architecture",
        "Project Management",
      ],
    },
    {
      degree: "Bachelor of Arts (BA)",
      institution: "Dr. Ram Manohar Lohia Avadh University",
      period: "Jul 2020 — Jul 2023",
      location: "Faizabad, India",
      status: "Completed",
      expected: "Graduation completed",
      summary:
        "Liberal arts foundation emphasizing analytical thinking and strong communication skills.",
      areas: [
        "Critical Thinking",
        "Communication Skills",
        "Cultural Studies",
        "Research Methodology",
        "Problem Solving",
      ],
    },
  ];

  // JSON-LD for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((e, i) => ({
      "@type": "EducationalOccupationalCredential",
      position: i + 1,
      name: e.degree,
      description: e.summary,
      educationalLevel: e.degree.includes("Master")
        ? "Postgraduate"
        : "Undergraduate",
      recognizedBy: {
        "@type": "CollegeOrUniversity",
        name: e.institution,
        address: e.location,
      },
      validFor: e.status === "In Progress" ? "P2Y" : undefined,
      startDate: e.period.split("—")[0].trim(),
      endDate: e.period.split("—")[1].trim(),
    })),
  };

  return (
    <section
      id="education"
      className="scroll-mt-20 py-16 md:py-24"
      aria-label="Education"
    >
      <div className={container}>
        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            <span className="bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-700">
            Academic foundation and continuous learning shaping strong
            problem-solving and modern engineering skills.
          </p>
        </motion.header>

        {/* Cards */}
        <div className="mt-8 space-y-6">
          {items.map((e, idx) => (
            <motion.article
              key={e.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-[1.5fr_minmax(0,1fr)]">
                {/* Left content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-700">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold leading-tight">
                        {e.degree}
                      </h3>
                      <a
                        href="#education"
                        className="mt-0.5 inline-block text-sm font-semibold text-red-700 hover:underline"
                        aria-label={e.institution}
                      >
                        {e.institution}
                      </a>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-neutral-600">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {e.period}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {e.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-neutral-700">{e.summary}</p>

                  <div className="mt-5">
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-neutral-700">
                      <BookOpen className="h-4 w-4 text-red-600" />
                      Key Areas of Study
                    </h4>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {e.areas.map((a) => (
                        <li
                          key={a}
                          className="flex items-start gap-2 text-sm text-neutral-800"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-red-600" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right status panel */}
                <div className="flex items-center justify-center border-t border-red-100 p-6 md:border-l md:border-t-0">
                  <div className="w-full max-w-xs rounded-xl bg-red-50/40 p-5 text-center">
                    <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-white text-red-600 shadow-sm">
                      <BadgeCheck className="h-5 w-5" />
                    </div>
                    <div className="mt-3 text-sm font-semibold text-neutral-800">
                      Status
                    </div>
                    <StatusPill status={e.status} />
                    <div className="mt-3 text-xs text-neutral-600">
                      {e.status === "In Progress"
                        ? "Expected Graduation"
                        : "Graduation"}
                    </div>
                    <div className="text-sm font-medium text-neutral-900">
                      {e.expected}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Learning Philosophy */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:p-8"
          aria-label="Learning philosophy"
        >
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-50 text-red-700">
              <Sparkles className="h-5 w-5" />
            </span>
            <h3 className="text-base font-extrabold tracking-tight">
              Learning Philosophy
            </h3>
          </div>
          <p className="mt-3 max-w-3xl text-sm text-neutral-700">
            I value{" "}
            <strong className="text-red-700">continuous learning</strong> and
            applying theory to practical systems. From liberal arts to computer
            applications, every step sharpened my analytical thinking and
            engineering discipline.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-red-50/40 p-4">
              <div className="text-sm font-semibold">Continuous Learning</div>
              <p className="mt-1 text-xs text-neutral-700">
                Always evolving with technology through projects, papers, and
                hands-on practice.
              </p>
            </div>
            <div className="rounded-xl border border-red-100 bg-red-50/40 p-4">
              <div className="text-sm font-semibold">Practical Application</div>
              <p className="mt-1 text-xs text-neutral-700">
                Translate concepts into resilient, scalable services and
                developer-friendly APIs.
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

/* ------------------------------- Helpers -------------------------------- */

function StatusPill({ status }) {
  const isDone = /complete/i.test(status);
  return (
    <span
      className={[
        "mt-2 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        isDone
          ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white"
          : "bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white",
      ].join(" ")}
      aria-live="polite"
    >
      {status}
    </span>
  );
}
