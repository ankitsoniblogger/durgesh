"use client";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import Image from "next/image";

export default function HeroClient() {
  return (
    <section className="relative flex flex-col items-center justify-center px-6 py-20 text-center md:py-28">
      {/* Background Artwork */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/placify-artwork.jpg" // replace with your artwork image
          alt="Career mentorship illustration"
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>

      {/* 🚀 Launch Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-semibold text-red-700 shadow-sm"
      >
        <Zap className="h-4 w-4 text-red-500" />
        Launch Your Career
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-extrabold text-red-600 md:text-5xl"
      >
        Pay After Placement
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 max-w-2xl text-base text-neutral-700 md:text-lg"
      >
        We guide you through every online interview — from preparation to your
        final offer. Pay only <strong>after you get the job.</strong>
      </motion.p>

      {/* WhatsApp CTA */}
      <motion.a
        href="https://wa.me/917652013781?text=I'm%20interested%20in%20your%20interview%20package%20program"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md transition hover:scale-105 hover:shadow-lg"
      >
        Chat on WhatsApp
      </motion.a>
    </section>
  );
}
