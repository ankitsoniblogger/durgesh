"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is Pay After Placement?",
    a: "You join our training program for free. Once you get placed successfully, you pay the agreed success fee.",
  },
  {
    q: "Who can apply?",
    a: "Final-year students, fresh graduates, or working professionals looking for a better role.",
  },
  {
    q: "What if I don’t get a job?",
    a: "You don’t pay anything. Placify only succeeds when you do.",
  },
  {
    q: "Is it an online or offline program?",
    a: "Completely online with live sessions, mock interviews, and mentor feedback.",
  },
];

export default function FAQClient() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="bg-red-50/40 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-2xl font-bold md:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 divide-y divide-red-100 rounded-2xl border border-red-100 bg-white shadow-sm">
          {faqs.map((item, i) => (
            <div key={i} className="p-4">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between text-left text-sm font-semibold text-neutral-900"
              >
                {item.q}
                <ChevronDown
                  className={`h-4 w-4 transform transition ${
                    open === i ? "rotate-180 text-red-600" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden text-sm text-neutral-700"
                  >
                    <p className="mt-2">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
