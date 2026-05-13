import type { ServicesContent } from "@/core/types";
import { ServiceCard } from "./ServiceCard";

interface ServicesProps {
  content: ServicesContent;
}

export function Services({ content }: ServicesProps) {
  return (
    <section className="section-padding bg-slate-50/50" id="servicos">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-slate-900 mb-4">{content.title}</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">{content.subtitle}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.items.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
