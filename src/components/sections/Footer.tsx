import { Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  title: string;
  whatsApp: string;
}

export function Footer({ title, whatsApp }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* CTA Banner */}
      <div className="border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Pronto para simplificar sua contabilidade?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Fale com nossa equipe e descubra como podemos ajudar sua empresa a crescer com segurança fiscal.
          </p>
          <a
            href="#contato"
            className="inline-flex items-center justify-center px-8 py-4 text-white font-semibold transition-all duration-300 hover:scale-[1.03]"
            style={{
              backgroundColor: "var(--primary)",
              borderRadius: "var(--radius)",
              boxShadow: "0 4px 20px color-mix(in srgb, var(--primary) 40%, transparent)",
            }}
          >
            Solicitar proposta gratuita
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Soluções contábeis inteligentes para empresas que buscam crescimento sustentável e conformidade fiscal.
            </p>
            <div className="flex gap-3 pt-2">
              <div
                className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-slate-700"
                style={{ borderRadius: "var(--radius)", backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <span className="text-xs text-slate-400">in</span>
              </div>
              <div
                className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-slate-700"
                style={{ borderRadius: "var(--radius)", backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <span className="text-xs text-slate-400">ig</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Serviços</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#servicos" className="hover:text-white transition-colors">Abertura de Empresas</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Gestão Contábil Mensal</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Imposto de Renda</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Consultoria Tributária</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-500" />
                <span>{whatsApp}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-500" />
                <span>contato@empresa.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-500 mt-0.5" />
                <span>São Paulo, SP — Brasil</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <span>© {year} {title}. Todos os direitos reservados.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
