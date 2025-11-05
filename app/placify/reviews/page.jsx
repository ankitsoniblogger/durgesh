import ReviewCard from "../components/ReviewCard";

export const metadata = {
  title: "Placify Reviews & Success Stories",
  description:
    "Hear from candidates who cracked their dream jobs with Placify. 4.9/5 average rating from 500+ students worldwide.",
  alternates: { canonical: "https://your-domain.com/placify/reviews" },
  openGraph: {
    title: "Placify Reviews & Success Stories",
    description: "4.9/5 average rating from 500+ students placed globally.",
    url: "https://your-domain.com/placify/reviews",
    type: "website",
    images: [{ url: "/placify-reviews-og.jpg", width: 1200, height: 630 }],
  },
};

export default function ReviewsPage() {
  const reviews = [
    {
      name: "Rahul Mehta",
      title: "Software Engineer at Amazon",
      rating: 5,
      text: "Placify transformed my preparation. The mentors guided me through real coding rounds and behavioral interviews.",
    },
    {
      name: "Sara Khan",
      title: "Data Analyst at TCS",
      rating: 5,
      text: "I joined without paying anything. After placement, paying was a pleasure — they truly deliver results.",
    },
    {
      name: "Aditya Verma",
      title: "Backend Developer at Zomato",
      rating: 4.8,
      text: "The mock sessions felt like real interviews. The feedback helped me improve every week.",
    },
  ];

  // Review Schema for Google
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Placify Interview Program",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "500",
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewBody: r.text,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-red-50 text-neutral-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h1 className="text-center text-3xl font-bold md:text-4xl">
          Student Reviews & Success Stories
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-neutral-700">
          Real feedback from professionals who trusted Placify and landed jobs
          in top companies.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <ReviewCard key={i} r={r} />
          ))}
        </div>
      </section>
    </main>
  );
}
