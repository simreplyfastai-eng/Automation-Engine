import { useRef, useEffect } from "react";

const reviews = [
  {
    stars: 5,
    text: "Sim built us an email automation system that saved us hours every single week. Replies go out instantly and we never miss an enquiry now. Genuinely impressive work.",
    name: "Sarah M.",
    role: "Aesthetics Clinic Owner",
  },
  {
    stars: 5,
    text: "Our lead gen workflow went from manual spreadsheets to fully automated in 48 hours. The ROI was immediate. Would recommend to any business serious about scaling.",
    name: "James T.",
    role: "Marketing Agency",
  },
  {
    stars: 5,
    text: "We had no idea how much time we were wasting on repetitive tasks. The n8n workflow Sim built runs silently in the background and everything just works.",
    name: "Priya K.",
    role: "E-commerce Brand",
  },
  {
    stars: 5,
    text: "Fast, professional and knows exactly what he's doing. Delivered ahead of schedule and the system hasn't had a single issue since launch.",
    name: "Daniel R.",
    role: "Dental Practice Manager",
  },
  {
    stars: 5,
    text: "The content repurposing pipeline has completely transformed how we distribute video content. What used to take a full day now takes zero effort.",
    name: "Marcus L.",
    role: "Content Agency",
  },
];

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="flex-shrink-0 w-80 bg-white border border-black rounded-xl p-6 flex flex-col justify-between mx-3">
      <div>
        <div className="flex gap-0.5 mb-4">
          {Array.from({ length: review.stars }).map((_, i) => (
            <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">"{review.text}"</p>
      </div>
      <div className="mt-5 pt-4 border-t border-gray-100">
        <p className="text-sm font-bold text-black">{review.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">{review.role}</p>
      </div>
    </div>
  );
}

export default function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-16 px-0 bg-[#F5F5F5] border-t border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 mb-10">
        <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-black mb-1">What Clients Say</h2>
        <p className="text-sm text-gray-400">Trusted by businesses across the UK.</p>
      </div>

      {/* Carousel track */}
      <div className="relative">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#F5F5F5] to-transparent" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#F5F5F5] to-transparent" />

        <div className="flex animate-marquee-slow" ref={trackRef}>
          {reviews.map((r, i) => <ReviewCard key={`a-${i}`} review={r} />)}
          {reviews.map((r, i) => <ReviewCard key={`b-${i}`} review={r} />)}
        </div>
      </div>
    </section>
  );
}
