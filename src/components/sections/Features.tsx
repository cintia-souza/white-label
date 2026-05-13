import type { FeaturesContent } from "@/core/types";
import { GlassCard } from "./GlassCard";

interface FeaturesProps {
  content: FeaturesContent;
}

export function Features({ content }: FeaturesProps) {
  return (
    <section className="section-padding" id="diferenciais">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl text-slate-900">{content.title}</h2>
          <div
            className="w-12 h-1 mx-auto"
            style={{ backgroundColor: "var(--primary)", borderRadius: "var(--radius)" }}
          />
          <p className="text-slate-500 max-w-md mx-auto">
            Compromisso com excelência em cada detalhe do seu negócio
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {content.items.map((item) => (
            <GlassCard key={item.title} className="text-center">
              <div className="space-y-5">
                <span className="text-5xl block">{item.icon}</span>
                <h3 className="text-xl text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
