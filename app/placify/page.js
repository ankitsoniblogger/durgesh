import Header from "./components/Header";
import HeroClient from "./components/HeroClient";
import FAQClient from "./components/FAQClient";
import {
  MessageCircle,
  Star,
  Briefcase,
  CheckCircle2,
  ShieldCheck,
  Clock,
} from "lucide-react";

export const metadata = {
  title: "Placify — Pay After Placement | Crack Your Dream Job",
  description:
    "Placify helps students and professionals crack interviews with mentorship, mock sessions, and guaranteed placement support. Pay only after you get the job!",
  alternates: { canonical: "https://durgeshsoni.com/placify" },
  openGraph: {
    title: "Placify — Pay After Placement",
    description:
      "Pay only when you get placed. 1-on-1 mentorship & job interview training program.",
    url: "https://durgeshsoni.com/placify",
    type: "website",
    images: [{ url: "/placify-og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Placify — Pay After Placement",
    description:
      "We guide you through every online interview. Pay only when you get placed.",
    images: ["/placify-og.jpg"],
  },
  keywords: [
    "Placify",
    "Pay After Placement",
    "Interview Training",
    "Job Preparation Program",
    "Mock Interviews",
    "Career Coaching",
  ],
  robots: { index: true, follow: true },
};

export default function PlacifyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-red-50 to-white text-neutral-900">
      <Header />

      <HeroClient />

      {/* Why Placify */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="text-center text-2xl font-bold md:text-3xl">
          Why <span className="text-red-600">Placify</span> Works
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-neutral-700">
          Our proven Pay-After-Placement model helps you grow faster, prepare
          smarter, and get hired sooner.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Star,
              title: "Top-rated Mentors",
              desc: "Learn directly from working professionals from top companies like Google, Amazon, and startups.",
            },
            {
              icon: CheckCircle2,
              title: "Mock Interview Practice",
              desc: "Get real interview experience and detailed feedback after every session.",
            },
            {
              icon: Briefcase,
              title: "Guaranteed Placement",
              desc: "You pay nothing until you get a job offer. 100% risk-free enrollment.",
            },
            {
              icon: ShieldCheck,
              title: "Verified Companies",
              desc: "We partner only with trusted hiring firms and verified recruiters.",
            },
            {
              icon: Clock,
              title: "Flexible Schedule",
              desc: "Evening/weekend sessions to suit your academic or work hours.",
            },
            {
              icon: MessageCircle,
              title: "24/7 WhatsApp Support",
              desc: "Our placement team is just a message away whenever you need help.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              <f.icon className="h-8 w-8 text-red-600" />
              <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-neutral-700">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <FAQClient />

      {/* CTA */}
      <section className="bg-gradient-to-r from-red-600 to-rose-600 py-16 text-center text-white">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Ready to Start Your Journey?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm md:text-base">
          Join thousands of job seekers placed through Placify’s mentorship
          program.
        </p>
        <a
          href="https://wa.me/917652013781?text=I'm%20interested%20in%20your%20interview%20package%20program"
          target="_blank"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-base font-semibold text-red-700 shadow-md transition hover:scale-105 hover:shadow-lg"
        >
          Chat on WhatsApp
        </a>
      </section>
    </main>
  );
}
