import { Star } from "lucide-react";
import type { TestimonialsContent } from "@/core/types";

interface TestimonialsProps {
  content: TestimonialsContent;
}

export function Testimonials({ content }: TestimonialsProps) {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl text-slate-900">{content.title}</h2>
          <div
            className="w-12 h-1 mx-auto"
            style={{ backgroundColor: "var(--primary)", borderRadius: "var(--radius)" }}
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {content.items.map((item) => (
            <div
              key={item.name}
              className="p-8 bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{ borderRadius: "calc(var(--radius) * 2)" }}
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4"
                    fill={i < item.rating ? "#f59e0b" : "none"}
                    stroke={i < item.rating ? "#f59e0b" : "#d1d5db"}
                  />
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                &ldquo;{item.content}&rdquo;
              </p>
              <div className="border-t border-slate-100 pt-4">
                <p className="font-semibold text-slate-900 text-sm">{item.name}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
