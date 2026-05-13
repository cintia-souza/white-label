"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

interface SmartCtaProps {
  phone: string;
  slug: string;
}

export function SmartCta({ phone, slug }: SmartCtaProps) {
  const [isBusinessHours, setIsBusinessHours] = useState(true);

  useEffect(() => {
    const hour = new Date().getHours();
    setIsBusinessHours(hour >= 8 && hour < 18);
  }, []);

  function trackClick() {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, event: "smart_cta_click", metadata: { type: isBusinessHours ? "whatsapp" : "callback" } }),
    });
  }

  if (isBusinessHours) {
    return (
      <a
        href={`https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent("Olá! Gostaria de falar com um contador.")}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackClick}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 bg-[#25D366] text-white font-semibold shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
        style={{ borderRadius: "var(--radius)" }}
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">Fale agora</span>
      </a>
    );
  }

  return (
    <a
      href="#contato"
      onClick={trackClick}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 text-white font-semibold shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
      style={{ borderRadius: "var(--radius)", backgroundColor: "var(--primary)", boxShadow: "0 4px 20px color-mix(in srgb, var(--primary) 30%, transparent)" }}
    >
      <Phone className="w-5 h-5" />
      <span className="hidden sm:inline text-sm">Ligamos amanhã</span>
    </a>
  );
}
