import Image from "next/image";
import { ArrowRight, Shield, TrendingUp, Clock } from "lucide-react";
import type { HeroContent } from "@/core/types";

interface HeroProps {
  content: HeroContent;
}

const stats = [
  { icon: Shield, label: "Conformidade", value: "100%" },
  { icon: TrendingUp, label: "Clientes ativos", value: "500+" },
  { icon: Clock, label: "Anos de mercado", value: "12+" },
];

export function Hero({ content }: HeroProps) {
  return (
    <section className="hero-gradient relative overflow-hidden pt-16">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 lg:py-40">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="lg:col-span-3 space-y-8">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider border"
              style={{
                color: "color-mix(in srgb, var(--primary) 80%, white)",
                borderColor: "color-mix(in srgb, var(--primary) 30%, transparent)",
                backgroundColor: "color-mix(in srgb, var(--primary) 8%, transparent)",
                borderRadius: "var(--radius)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "var(--primary)" }} />
              Contabilidade Digital
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] text-white leading-[1.1]">
              {content.headline}
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
              {content.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href={content.ctaLink} className="btn-primary">
                {content.ctaText}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold text-slate-300 border border-slate-700 transition-all duration-300 hover:border-slate-500 hover:text-white"
                style={{ borderRadius: "var(--radius)" }}
              >
                Conheça os serviços
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-slate-800">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <stat.icon className="w-5 h-5 text-slate-500" />
                  <div>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-2 relative hidden lg:block">
            <div
              className="aspect-[4/5] relative overflow-hidden shadow-2xl"
              style={{ borderRadius: "calc(var(--radius) * 3)" }}
            >
              {content.imageUrl ? (
                <Image
                  src={content.imageUrl}
                  alt={content.headline}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                  <div className="space-y-4 text-center p-8">
                    <div
                      className="w-20 h-20 mx-auto flex items-center justify-center"
                      style={{
                        backgroundColor: "color-mix(in srgb, var(--primary) 15%, transparent)",
                        borderRadius: "calc(var(--radius) * 2)",
                      }}
                    >
                      <TrendingUp className="w-10 h-10" style={{ color: "var(--primary)" }} />
                    </div>
                    <p className="text-slate-500 text-sm">Gestão Inteligente</p>
                  </div>
                </div>
              )}
            </div>

            {/* Glow effect */}
            <div
              className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] rounded-full blur-[100px] opacity-20"
              style={{ backgroundColor: "var(--primary)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
