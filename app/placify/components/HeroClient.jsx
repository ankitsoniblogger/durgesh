"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroClient() {
  return (
    <section className="relative flex flex-col items-center justify-center px-6 py-20 text-center md:py-28">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/placify-artwork.jpg" // 👈 add this artistic illustration to /public
          alt="Interview preparation artwork"
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
          Pay After Placement
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 max-w-2xl text-base text-neutral-700 md:text-lg"
      >
        We guide you through every online interview — from preparation to your
        final offer. Pay only <strong>after you get the job</strong>.
      </motion.p>
      <motion.a
        href="https://wa.me/917652013781?text=I'm%20interested%20in%20your%20interview%20package%20program"
        target="_blank"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md transition hover:scale-105 hover:shadow-lg"
      >
        Chat on WhatsApp
      </motion.a>
    </section>
  );
}
