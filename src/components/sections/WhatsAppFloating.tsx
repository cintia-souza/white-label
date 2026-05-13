import { MessageCircle } from "lucide-react";

interface WhatsAppFloatingProps {
  phone: string;
  message?: string;
}

export function WhatsAppFloating({ phone, message = "Olá! Gostaria de saber mais sobre os serviços contábeis." }: WhatsAppFloatingProps) {
  const url = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contato via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 bg-[#25D366] text-white font-semibold shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/30 hover:-translate-y-0.5"
      style={{ borderRadius: "var(--radius)" }}
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  );
}
