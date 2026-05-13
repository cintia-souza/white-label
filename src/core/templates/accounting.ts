import type { LandingPageData } from "@/core/types";

export const accountingTemplate: Omit<LandingPageData, "id"> = {
  slug: "contabilidade-smart",
  title: "Contabilidade Smart | Gestão Contábil Inteligente",
  description:
    "Escritório de contabilidade especializado em empresas e MEIs. Abertura de empresas, gestão mensal, IRPF e consultoria tributária com atendimento humanizado.",
  colors: {
    primary: "#1e3a8a",
    secondary: "#64748b",
    radius: "0.375rem",
  },
  content: {
    hero: {
      headline: "Contabilidade Inteligente para sua Empresa Decolar",
      subheadline:
        "Cuide do que importa — seu negócio. Nós cuidamos da sua saúde fiscal com tecnologia, agilidade e atendimento humanizado.",
      ctaText: "Fale com um Especialista",
      ctaLink: "#contato",
    },
    services: {
      title: "Nossos Serviços",
      subtitle: "Soluções contábeis completas para cada fase do seu negócio",
      items: [
        {
          title: "Abertura de Empresas",
          description:
            "Constituição societária, escolha do regime tributário ideal e registro em todos os órgãos competentes de forma ágil.",
          icon: "building",
        },
        {
          title: "Gestão Contábil Mensal",
          description:
            "Escrituração, balancetes, folha de pagamento e obrigações acessórias entregues no prazo, sem dor de cabeça.",
          icon: "calculator",
        },
        {
          title: "Imposto de Renda",
          description:
            "Declaração de IRPF e IRPJ com planejamento para maximizar restituições e evitar malha fina.",
          icon: "fileText",
        },
        {
          title: "Consultoria Tributária",
          description:
            "Análise fiscal estratégica para reduzir carga tributária de forma legal e segura para sua empresa.",
          icon: "trending",
        },
      ],
    },
    features: {
      title: "Por que nos escolher?",
      items: [
        {
          title: "Atendimento Humanizado",
          description:
            "Você fala com pessoas reais que entendem seu negócio. Sem robôs, sem filas.",
          icon: "🤝",
        },
        {
          title: "Tecnologia de Ponta",
          description:
            "Plataforma digital para acompanhar seus números em tempo real, de qualquer lugar.",
          icon: "💻",
        },
        {
          title: "Agilidade nas Entregas",
          description:
            "Processos otimizados para que você nunca perca um prazo fiscal ou oportunidade.",
          icon: "⚡",
        },
      ],
    },
    contactForm: {
      title: "Solicite uma Proposta",
      subtitle:
        "Preencha o formulário e um de nossos contadores entrará em contato em até 24h.",
      fields: ["name", "email", "phone", "message"],
    },
  },
  pwaSettings: {
    name: "Contabilidade Smart",
    shortName: "ContSmart",
    themeColor: "#1e3a8a",
    backgroundColor: "#f8fafc",
  },
  contactWhatsApp: "+5511999999999",
};
