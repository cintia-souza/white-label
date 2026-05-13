import { prisma } from "@/lib/prisma";
import { BarChart3, Users, MousePointerClick, Calculator } from "lucide-react";

interface DashboardProps {
  params: Promise<{ slug: string }>;
}

export default async function Dashboard({ params }: DashboardProps) {
  const { slug } = await params;

  const [leads, events, ctaClicks, calcUses] = await Promise.all([
    prisma.lead.count({ where: { slug } }),
    prisma.analyticsEvent.count({ where: { slug } }),
    prisma.analyticsEvent.count({ where: { slug, event: "smart_cta_click" } }),
    prisma.analyticsEvent.count({ where: { slug, event: "calculator_used" } }),
  ]);

  const recentLeads = await prisma.lead.findMany({
    where: { slug },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const stats = [
    { label: "Total de Leads", value: leads, icon: Users },
    { label: "Eventos Rastreados", value: events, icon: BarChart3 },
    { label: "Cliques no CTA", value: ctaClicks, icon: MousePointerClick },
    { label: "Usos da Calculadora", value: calcUses, icon: Calculator },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard — {slug}</h1>
          <p className="text-slate-500 text-sm mt-1">Métricas de conversão da sua landing page</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white p-6 border border-slate-200 shadow-sm"
              style={{ borderRadius: "var(--radius)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Recent Leads */}
        <div
          className="bg-white border border-slate-200 shadow-sm overflow-hidden"
          style={{ borderRadius: "var(--radius)" }}
        >
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900">Leads Recentes</h2>
          </div>
          {recentLeads.length === 0 ? (
            <p className="px-6 py-8 text-center text-slate-400 text-sm">Nenhum lead ainda.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3 text-left">Nome</th>
                    <th className="px-6 py-3 text-left">E-mail</th>
                    <th className="px-6 py-3 text-left">Telefone</th>
                    <th className="px-6 py-3 text-left">Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50">
                      <td className="px-6 py-3 font-medium text-slate-900">{lead.name}</td>
                      <td className="px-6 py-3 text-slate-600">{lead.email}</td>
                      <td className="px-6 py-3 text-slate-600">{lead.phone || "—"}</td>
                      <td className="px-6 py-3 text-slate-400">
                        {new Date(lead.createdAt).toLocaleDateString("pt-BR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
