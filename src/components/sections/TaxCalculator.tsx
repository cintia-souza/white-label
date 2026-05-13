"use client";

import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import type { CalculatorContent } from "@/core/types";

interface TaxCalculatorProps {
  content: CalculatorContent;
  whatsApp: string;
  slug: string;
}

interface CalcResult {
  pfTax: number;
  pjTax: number;
  savings: number;
}

function calculateSavings(revenue: number): CalcResult {
  // Simplificação: PF com tabela progressiva vs PJ Simples Nacional
  const pfTax = revenue * 0.275; // ~27.5% alíquota efetiva alta
  const pjTax = revenue * 0.09; // ~9% Simples Nacional faixa inicial
  return { pfTax, pjTax, savings: pfTax - pjTax };
}

export function TaxCalculator({ content, whatsApp, slug }: TaxCalculatorProps) {
  const [revenue, setRevenue] = useState("");
  const [result, setResult] = useState<CalcResult | null>(null);

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    const value = parseFloat(revenue.replace(/\D/g, "")) / 100;
    if (value > 0) {
      setResult(calculateSavings(value));
      // Track event
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, event: "calculator_used", metadata: { revenue: String(value) } }),
      });
    }
  }

  function formatCurrency(value: number): string {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function handleMask(value: string): string {
    const digits = value.replace(/\D/g, "");
    const number = (parseInt(digits || "0") / 100).toFixed(2);
    return parseFloat(number).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  }

  return (
    <section className="section-padding bg-slate-900 relative overflow-hidden" id="calculadora">
      {/* Glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] opacity-10"
        style={{ backgroundColor: "var(--primary)" }}
      />

      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-white mb-4">{content.title}</h2>
          <p className="text-slate-400 text-lg">{content.subtitle}</p>
        </div>

        <div
          className="bg-slate-800/50 border border-slate-700/50 p-8 md:p-10"
          style={{ borderRadius: "calc(var(--radius) * 2)" }}
        >
          <form onSubmit={handleCalculate} className="space-y-6">
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Qual seu faturamento mensal como Pessoa Física?
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">R$</span>
                <input
                  type="text"
                  value={revenue}
                  onChange={(e) => setRevenue(handleMask(e.target.value))}
                  placeholder="0,00"
                  className="w-full pl-12 pr-4 py-4 bg-slate-900 border border-slate-700 text-white text-lg focus:outline-none focus:border-[var(--primary)]"
                  style={{ borderRadius: "var(--radius)" }}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              <Calculator className="w-4 h-4" />
              Calcular economia
            </button>
          </form>

          {result && (
            <div className="mt-8 pt-8 border-t border-slate-700 space-y-6 animate-in">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-red-500/10 border border-red-500/20" style={{ borderRadius: "var(--radius)" }}>
                  <p className="text-xs text-slate-400 mb-1">Imposto como PF</p>
                  <p className="text-xl font-bold text-red-400">{formatCurrency(result.pfTax)}</p>
                </div>
                <div className="text-center p-4 bg-green-500/10 border border-green-500/20" style={{ borderRadius: "var(--radius)" }}>
                  <p className="text-xs text-slate-400 mb-1">Imposto como PJ</p>
                  <p className="text-xl font-bold text-green-400">{formatCurrency(result.pjTax)}</p>
                </div>
                <div className="text-center p-4 border" style={{ borderRadius: "var(--radius)", borderColor: "var(--primary)", backgroundColor: "color-mix(in srgb, var(--primary) 10%, transparent)" }}>
                  <p className="text-xs text-slate-400 mb-1">Economia mensal</p>
                  <p className="text-xl font-bold text-white">{formatCurrency(result.savings)}</p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-slate-400 text-sm mb-4">
                  Economia anual estimada: <span className="text-white font-semibold">{formatCurrency(result.savings * 12)}</span>
                </p>
                <a
                  href={`https://wa.me/${whatsApp.replace(/\D/g, "")}?text=${encodeURIComponent(`Olá! Fiz a simulação e meu faturamento é R$ ${revenue}/mês. Gostaria de abrir minha PJ.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Quero abrir minha PJ
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
