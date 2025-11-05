"use client";
import { Star } from "lucide-react";

export default function ReviewCard({ r }) {
  return (
    <div
      id="reviews"
      className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-center gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < Math.round(r.rating) ? "text-yellow-500" : "text-neutral-300"
            }`}
            fill="currentColor"
          />
        ))}
        <span className="ml-1 text-xs text-neutral-600">
          {r.rating.toFixed(1)}
        </span>
      </div>
      <p className="mt-3 text-sm text-neutral-700">“{r.text}”</p>
      <div className="mt-4 text-sm font-semibold text-red-700">{r.name}</div>
      <div className="text-xs text-neutral-500">{r.title}</div>
    </div>
  );
}
