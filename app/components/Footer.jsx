"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Footer() {
  return (
    <footer className="border-t border-red-100 bg-white py-10">
      <div
        className={`${container} flex flex-col items-center justify-between gap-4 sm:flex-row`}
      >
        <p className="text-sm text-neutral-600">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={site.github}
            target="_blank"
            className="inline-flex items-center gap-2 text-sm hover:text-red-600"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            className="inline-flex items-center gap-2 text-sm hover:text-red-600"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 text-sm hover:text-red-600"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}
