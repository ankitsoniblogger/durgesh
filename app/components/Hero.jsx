import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";
import Image from "next/image";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Hero() {
  return (
    <section id="hero" className="relative">
      <div
        className={`${container} grid items-center gap-10 py-16 md:grid-cols-2 md:py-24`}
      >
        <div>
          <span className="inline-block rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold tracking-wide text-red-700">
            Immediate joiner · Open to Senior Backend roles
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            <span className="mb-2 block text-base font-semibold leading-normal tracking-normal text-neutral-700 sm:text-lg">
              {site.name}, Senior Java Backend Engineer
            </span>
            Building reliable, scalable{" "}
            <span className="text-red-600">microservices</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-neutral-700">
            Senior Software Engineer with {site.experience} of experience
            building scalable, high-performance distributed systems and
            cloud-native backends with Java, Spring Boot, Kafka, Redis, Docker,
            Kubernetes, and AWS. Most recently at Capillary Technologies,
            working on promotion engines and loyalty platforms.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
            >
              Contact Me{" "}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.resumeURL}
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-sm text-neutral-700 hover:text-red-600"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
            <a
              href={site.github}
              target="_blank"
              className="inline-flex items-center gap-2 text-sm text-neutral-700 hover:text-red-600"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              className="inline-flex items-center gap-2 text-sm text-neutral-700 hover:text-red-600"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-square w-full max-w-sm mx-auto overflow-hidden rounded-3xl border border-red-100 bg-white p-4 shadow-sm md:me-0">
            <div className="absolute inset-0 -z-10 bg-[conic-gradient(from_90deg_at_50%_50%,theme(colors.red.500/5%)_0deg,transparent_60deg)]" />
            <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-white to-red-50">
              <Image
                src="/hero.jpg"
                alt="Durgesh Soni, Senior Java Backend Engineer"
                fill
                priority
                sizes="(min-width: 432px) 350px, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
