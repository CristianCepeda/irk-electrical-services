import { Star } from "lucide-react";
import { testimonials } from "@/lib/electrician/testimonials";

export function TestimonialsSection() {
  return (
    <section className="bg-[#F8F9FB] py-20 md:py-24">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Customer Reviews</p>
          <h2 className="heading-md text-[#1C2B3A]">Trusted by Orlando Homeowners</h2>
          <p className="text-[#6B7280] mt-3 max-w-md mx-auto">
            Our reputation is built on honest work and happy customers. See what
            Orlando residents have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#E0E4EA] rounded-md p-7 flex flex-col gap-4 shadow-sm"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#08CA09] text-[#08CA09]" />
                ))}
              </div>

              <blockquote className="text-[#1C2B3A]/75 text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <div className="border-t border-[#E0E4EA] pt-4">
                <p className="font-semibold text-[#1C2B3A] text-sm">{t.name}</p>
                <p className="text-[#6B7280] text-xs mt-0.5">{t.neighborhood} · {t.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
