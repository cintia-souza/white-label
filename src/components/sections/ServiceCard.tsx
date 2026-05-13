import { Building2, Calculator, FileText, TrendingUp } from "lucide-react";
import type { ServiceItem } from "@/core/types";
import { GlassCard } from "./GlassCard";

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  building: Building2,
  calculator: Calculator,
  fileText: FileText,
  trending: TrendingUp,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon];

  return (
    <GlassCard>
      <div className="space-y-4">
        <div
          className="w-12 h-12 flex items-center justify-center"
          style={{
            backgroundColor: "color-mix(in srgb, var(--primary) 10%, transparent)",
            borderRadius: "var(--radius)",
          }}
        >
          {Icon && <Icon className="w-6 h-6" style={{ color: "var(--primary)" }} />}
        </div>
        <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
      </div>
    </GlassCard>
  );
}
