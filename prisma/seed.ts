import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.landingPage.upsert({
    where: { slug: "contabilidade-smart" },
    update: {
      content: getContent(),
    },
    create: {
      slug: "contabilidade-smart",
      title: "Contabilidade Smart | Gestão Contábil Inteligente",
      description:
        "Escritório de contabilidade especializado em empresas e MEIs. Abertura de empresas, gestão mensal, IRPF e consultoria tributária com atendimento humanizado.",
      colors: {
        primary: "#1e3a8a",
        secondary: "#64748b",
        radius: "0.375rem",
      },
      content: getContent(),
      pwaSettings: {
        name: "Contabilidade Smart",
        shortName: "ContSmart",
        themeColor: "#1e3a8a",
        backgroundColor: "#f8fafc",
      },
      contactWhatsApp: "+5511999999999",
    },
  });

  console.log("Seed: contabilidade-smart criado/atualizado com sucesso.");
}

function getContent() {
  return {
    hero: {
      headline: "Contabilidade Inteligente para sua Empresa Decolar",
      subheadline:
        "Cuide do que importa — seu negócio. Nós cuidamos da sua saúde fiscal com tecnologia, agilidade e atendimento humanizado.",
      ctaText: "Fale com um Especialista",
      ctaLink: "#contato",
    },
    impactCounters: {
      items: [
        { value: 500, suffix: "+", label: "Empresas atendidas" },
        { value: 12, suffix: "+", label: "Anos de mercado" },
        { value: 0, suffix: "", label: "Multas fiscais" },
        { value: 98, suffix: "%", label: "Satisfação dos clientes" },
      ],
    },
    services: {
      title: "Nossos Serviços",
      subtitle: "Soluções contábeis completas para cada fase do seu negócio",
      items: [
        {
          title: "Abertura de Empresas",
          description:
            "Constituição societária, escolha do regime tributário ideal e registro em todos os órgãos competentes em até 7 dias úteis.",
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
    calculator: {
      title: "Quanto você economizaria como PJ?",
      subtitle: "Simule agora e descubra quanto pode deixar de pagar em impostos migrando de Pessoa Física para Pessoa Jurídica.",
    },
    features: {
      title: "Por que nos escolher?",
      items: [
        {
          title: "Atendimento Humanizado",
          description:
            "Você fala com pessoas reais que entendem seu negócio. Sem robôs, sem filas, sem burocracia.",
          icon: "🤝",
        },
        {
          title: "Tecnologia de Ponta",
          description:
            "Plataforma digital para acompanhar seus números em tempo real, de qualquer lugar, a qualquer hora.",
          icon: "💻",
        },
        {
          title: "Agilidade nas Entregas",
          description:
            "Processos otimizados para que você nunca perca um prazo fiscal ou oportunidade de economia.",
          icon: "⚡",
        },
      ],
    },
    testimonials: {
      title: "O que nossos clientes dizem",
      items: [
        {
          name: "Ricardo Mendes",
          role: "CEO — TechFlow Soluções",
          content:
            "Desde que migramos para a Contabilidade Smart, economizamos mais de R$ 40 mil por ano em impostos. O atendimento é excepcional.",
          rating: 5,
        },
        {
          name: "Camila Ferreira",
          role: "Fundadora — Studio Camila",
          content:
            "Abriram minha empresa em 5 dias. Nunca tive problema com prazo ou documentação. Recomendo de olhos fechados.",
          rating: 5,
        },
        {
          name: "André Oliveira",
          role: "Diretor — Oliveira & Associados",
          content:
            "A consultoria tributária nos fez repensar toda a estrutura fiscal. Resultado: 30% menos impostos pagos legalmente.",
          rating: 5,
        },
      ],
    },
    faq: {
      title: "Perguntas Frequentes",
      items: [
        {
          question: "Quanto tempo leva para abrir uma empresa?",
          answer:
            "Em média, o processo completo leva de 5 a 10 dias úteis, dependendo do estado e da complexidade societária. Cuidamos de toda a burocracia para você.",
        },
        {
          question: "Vocês atendem MEI?",
          answer:
            "Sim! Atendemos desde MEIs até empresas de médio porte. Temos planos específicos para cada perfil de negócio.",
        },
        {
          question: "Como funciona a gestão mensal?",
          answer:
            "Você nos envia os documentos pela plataforma digital (notas, extratos) e nós cuidamos de toda a escrituração, impostos e obrigações acessórias. Você recebe relatórios mensais claros.",
        },
        {
          question: "Qual o investimento para os serviços?",
          answer:
            "Os valores variam conforme o porte da empresa e serviços contratados. Oferecemos uma consultoria inicial gratuita para entender sua necessidade e apresentar a melhor proposta.",
        },
        {
          question: "Posso migrar de outro contador?",
          answer:
            "Claro! Fazemos toda a transição de forma segura e sem interrupções. Cuidamos da comunicação com o contador anterior e da transferência de documentos.",
        },
      ],
    },
    contactForm: {
      title: "Solicite uma Proposta",
      subtitle:
        "Preencha o formulário e um de nossos contadores entrará em contato em até 24h.",
      fields: ["name", "email", "phone", "message"],
    },
  };
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
