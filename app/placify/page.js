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
import ReviewsPage from "./reviews/page";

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

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="text-center text-2xl font-bold md:text-3xl">
          We Help You In Any{" "}
          <span className="text-red-600">Online Interview</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-neutral-700">
          From Technical interviews to HR Interviews — we help you prepare for
          every round across all major companies.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1 */}
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v16h16V4H4zm4 4h8v8H8V8z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">DSA & Coding</h3>
            <p className="mt-2 text-sm text-neutral-700">
              We provide complete assistance with DSA problems, covering
              everything from Arrays to Graphs.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6l4 2"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">System Design</h3>
            <p className="mt-2 text-sm text-neutral-700">
              We’ll guide you through your online System Design interview rounds
              with expert support.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Technical Rounds</h3>
            <p className="mt-2 text-sm text-neutral-700">
              We’ll help you in any technical interview round, for every
              designation.
            </p>
          </div>

          {/* Card 4 */}
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2 12l9 9 9-9-9-9-9 9z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">HR & Soft Skills</h3>
            <p className="mt-2 text-sm text-neutral-700">
              Get personalized answers for behavioral interview questions —
              crafted specifically for each company based on your resume.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQClient />
      <ReviewsPage />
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
