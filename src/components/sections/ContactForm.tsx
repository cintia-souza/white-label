"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import type { ContactFormContent } from "@/core/types";

interface ContactFormProps {
  content: ContactFormContent;
  whatsApp: string;
  slug: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactForm({ content, whatsApp, slug }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, slug }),
      });

      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });

      const msg = `Olá! Sou ${form.name}. ${form.message}`;
      window.open(`https://wa.me/${whatsApp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`, "_blank");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section-padding bg-slate-50/80" id="contato">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Copy */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl text-slate-900">{content.title}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{content.subtitle}</p>
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                <p className="text-sm text-slate-600">Resposta em até 24 horas úteis</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                <p className="text-sm text-slate-600">Proposta personalizada sem compromisso</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                <p className="text-sm text-slate-600">Atendimento com contador especialista</p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div
            className="bg-white p-8 shadow-xl shadow-slate-200/50 border border-slate-100"
            style={{ borderRadius: "calc(var(--radius) * 2)" }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                placeholder="Nome completo"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="input-field"
              />
              <input
                type="email"
                placeholder="E-mail corporativo"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="input-field"
              />
              <input
                type="tel"
                placeholder="Telefone / WhatsApp"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="input-field"
              />
              <textarea
                placeholder="Como podemos ajudar sua empresa?"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="input-field resize-none"
              />

              <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
                <Send className="w-4 h-4" />
                {status === "loading" ? "Enviando..." : "Enviar mensagem"}
              </button>

              {status === "success" && (
                <div className="flex items-center gap-2 text-green-700 bg-green-50 px-4 py-3 text-sm" style={{ borderRadius: "var(--radius)" }}>
                  <CheckCircle className="w-4 h-4" />
                  Mensagem enviada com sucesso!
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-2 text-red-700 bg-red-50 px-4 py-3 text-sm" style={{ borderRadius: "var(--radius)" }}>
                  <AlertCircle className="w-4 h-4" />
                  Erro ao enviar. Tente novamente.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
