# White Label Landing Pages — Documentação Completa

Sistema White Label de Landing Pages PWA com foco em performance extrema (Core Web Vitals), SEO e conversão. Cada cliente possui uma landing page personalizada com tema dinâmico, calculadoras interativas, prova social e dashboard de métricas.

---

## Índice

1. [Visão Geral](#visão-geral)
2. [Stack Técnica](#stack-técnica)
3. [Arquitetura do Projeto](#arquitetura-do-projeto)
4. [Instalação e Setup](#instalação-e-setup)
5. [Variáveis de Ambiente](#variáveis-de-ambiente)
6. [Banco de Dados (Schema)](#banco-de-dados-schema)
7. [Sistema de Temas](#sistema-de-temas)
8. [Roteamento Dinâmico](#roteamento-dinâmico)
9. [Componentes](#componentes)
10. [APIs](#apis)
11. [PWA](#pwa)
12. [Dashboard de Métricas](#dashboard-de-métricas)
13. [SEO e Performance](#seo-e-performance)
14. [Como Criar um Novo Cliente](#como-criar-um-novo-cliente)
15. [Deploy](#deploy)

---

## Visão Geral

O sistema lê configurações de um banco de dados Neon (Postgres) para renderizar temas e conteúdos dinâmicos para diferentes clientes. Cada cliente é identificado por um `slug` único na URL.

**Fluxo:**
```
Usuário acessa /{slug} → Next.js busca dados no Neon → Renderiza LP com tema do cliente → PWA instalável
```

**URLs do sistema:**
| Rota | Função |
|------|--------|
| `/{slug}` | Landing page pública do cliente |
| `/dashboard/{slug}` | Painel de métricas e leads |
| `/api/leads` | Recebe formulários de contato |
| `/api/analytics` | Registra eventos de conversão |
| `/{slug}/manifest.json` | Manifest PWA dinâmico |

---

## Stack Técnica

| Tecnologia | Versão | Função |
|---|---|---|
| Next.js | 16+ | Framework (App Router) |
| TypeScript | 5+ | Linguagem (Strict Mode, zero `any`) |
| Tailwind CSS | 4+ | Estilização + variáveis CSS dinâmicas |
| Prisma ORM | 6+ | Acesso ao banco de dados |
| Neon | — | Postgres serverless |
| next-pwa | 10+ | Progressive Web App |
| Lucide React | 0.511+ | Ícones (tree-shakeable) |

---

## Arquitetura do Projeto

```
white-label/
├── prisma/
│   ├── schema.prisma          # Schema do banco (LandingPage, Lead, AnalyticsEvent)
│   └── seed.ts                # Dados de exemplo (contabilidade-smart)
├── public/
│   └── icons/                 # Ícones PWA (192x192, 512x512)
├── src/
│   ├── app/
│   │   ├── [slug]/
│   │   │   ├── manifest.json/
│   │   │   │   └── route.ts  # Manifest PWA dinâmico por cliente
│   │   │   ├── layout.tsx     # Injeta tema CSS (--primary, --secondary, --radius)
│   │   │   ├── loading.tsx    # Skeleton screen
│   │   │   └── page.tsx       # Renderiza todas as seções
│   │   ├── api/
│   │   │   ├── analytics/
│   │   │   │   └── route.ts  # POST - registra eventos
│   │   │   └── leads/
│   │   │       └── route.ts  # POST - salva leads
│   │   ├── dashboard/
│   │   │   └── [slug]/
│   │   │       └── page.tsx   # Painel de métricas
│   │   ├── globals.css        # Variáveis CSS, glass, animações
│   │   ├── layout.tsx         # Root layout (font Geist, viewport)
│   │   └── page.tsx           # Página raiz
│   ├── components/
│   │   ├── sections/
│   │   │   ├── ContactForm.tsx      # Formulário com POST + redirect WhatsApp
│   │   │   ├── Faq.tsx              # FAQ accordion + Schema Markup JSON-LD
│   │   │   ├── Features.tsx         # Grid de diferenciais com GlassCard
│   │   │   ├── Footer.tsx           # Footer corporativo com CTA banner
│   │   │   ├── GlassCard.tsx        # Card reutilizável com glassmorphism
│   │   │   ├── Header.tsx           # Navbar fixa com glass-dark + mobile menu
│   │   │   ├── Hero.tsx             # Hero dark gradient + stats + badge
│   │   │   ├── ImpactCounters.tsx   # Contadores animados (IntersectionObserver)
│   │   │   ├── ServiceCard.tsx      # Card de serviço com ícone Lucide
│   │   │   ├── Services.tsx         # Grid de serviços
│   │   │   ├── SmartCta.tsx         # CTA inteligente (horário comercial)
│   │   │   ├── TaxCalculator.tsx    # Calculadora PJ vs PF
│   │   │   ├── Testimonials.tsx     # Depoimentos com estrelas
│   │   │   └── WhatsAppFloating.tsx # Botão flutuante WhatsApp
│   │   └── ui/
│   │       └── Skeleton.tsx         # Skeleton screens para loading
│   ├── core/
│   │   ├── templates/
│   │   │   └── accounting.ts        # Template de dados (contabilidade)
│   │   └── types.ts                 # Todas as interfaces TypeScript
│   ├── lib/
│   │   └── prisma.ts                # Singleton Prisma Client
│   └── services/
│       └── landing-page.service.ts  # Busca dados do Neon
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Instalação e Setup

### Pré-requisitos

- Node.js 18+
- Conta no [Neon](https://console.neon.tech) (plano gratuito)

### Passo a passo

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais do Neon

# 3. Gerar Prisma Client
npx prisma generate

# 4. Criar tabelas no banco
npx prisma db push

# 5. Popular com dados de exemplo
npm run db:seed

# 6. Iniciar servidor de desenvolvimento
npm run dev
```

### Scripts disponíveis

| Script | Comando | Função |
|---|---|---|
| `dev` | `next dev` | Servidor de desenvolvimento |
| `build` | `next build` | Build de produção |
| `start` | `next start` | Servidor de produção |
| `lint` | `eslint` | Verificação de código |
| `db:generate` | `prisma generate` | Gera Prisma Client |
| `db:push` | `prisma db push` | Sincroniza schema com banco |
| `db:seed` | `tsx prisma/seed.ts` | Popula banco com dados de exemplo |

---

## Variáveis de Ambiente

```env
# Neon Postgres - Connection pooling (runtime)
DATABASE_URL="postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require"

# Neon Postgres - Direct connection (migrations/seed)
DIRECT_URL="postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require"
```

**Onde obter:**
1. Acesse [console.neon.tech](https://console.neon.tech)
2. Crie um projeto → copie as connection strings
3. `DATABASE_URL` = pooled connection
4. `DIRECT_URL` = direct connection

---

## Banco de Dados (Schema)

### Model: LandingPage

Armazena toda a configuração de uma landing page.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | String (cuid) | Identificador único |
| `slug` | String (unique) | URL do cliente (ex: `contabilidade-smart`) |
| `title` | String | Título para SEO |
| `description` | String | Meta description |
| `colors` | JSON | `{ primary, secondary, radius }` |
| `content` | JSON | Todas as seções (hero, services, faq, etc.) |
| `pwaSettings` | JSON | `{ name, shortName, themeColor, backgroundColor }` |
| `contactWhatsApp` | String | Número com DDI (ex: `+5511999999999`) |

### Model: Lead

Armazena contatos recebidos pelo formulário.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | String (cuid) | Identificador único |
| `name` | String | Nome do lead |
| `email` | String | E-mail |
| `phone` | String | Telefone |
| `message` | String | Mensagem |
| `slug` | String | De qual LP veio (indexado) |
| `source` | String | Origem: `form`, `calculator`, etc. |

### Model: AnalyticsEvent

Registra eventos de interação para métricas.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | String (cuid) | Identificador único |
| `slug` | String | LP de origem |
| `event` | String | Tipo: `smart_cta_click`, `calculator_used` |
| `metadata` | JSON? | Dados extras (ex: `{ type: "whatsapp" }`) |

**Índices:**
- `Lead` → `[slug]`
- `AnalyticsEvent` → `[slug, event]`

---

## Sistema de Temas

O tema é injetado via CSS Custom Properties no `[slug]/layout.tsx`:

```tsx
<div style={{
  "--primary": "#1e3a8a",
  "--secondary": "#64748b",
  "--radius": "0.375rem",
} as React.CSSProperties}>
  {children}
</div>
```

### Variáveis disponíveis

| Variável | Uso | Exemplo |
|---|---|---|
| `--primary` | Cor principal (botões, headings, links) | `#1e3a8a` |
| `--secondary` | Cor secundária (acentos) | `#64748b` |
| `--radius` | Arredondamento de bordas | `0.375rem` |

### Como usar nos componentes

```tsx
// Inline style
style={{ backgroundColor: "var(--primary)" }}

// Com color-mix para opacidade
style={{ backgroundColor: "color-mix(in srgb, var(--primary) 10%, transparent)" }}

// Tailwind arbitrary
className="focus:ring-[var(--primary)]"
```

---

## Roteamento Dinâmico

### Fluxo de uma requisição

```
GET /contabilidade-smart
    ↓
[slug]/layout.tsx → busca dados → injeta tema CSS
    ↓
[slug]/page.tsx → busca dados → renderiza seções
    ↓
Componentes recebem props tipadas → renderizam com variáveis CSS
```

### Metadata dinâmica

O `layout.tsx` exporta `generateMetadata` que define:
- `title` e `description` do banco
- `manifest` apontando para `/{slug}/manifest.json`
- `themeColor` para mobile browsers

---

## Componentes

### Seções de Conversão

#### Hero (`Hero.tsx`)
- Layout dark gradient com grid pattern sutil
- Badge animado com dot pulsante
- Dois CTAs: primário (WhatsApp) + ghost (âncora)
- Stats de credibilidade (500+ empresas, 12+ anos, 0 multas)
- Imagem opcional com `next/image` + `priority` (LCP otimizado)

#### TaxCalculator (`TaxCalculator.tsx`)
- Calculadora interativa PJ vs PF
- Máscara de moeda em tempo real
- Resultado com comparativo visual (vermelho PF / verde PJ)
- CTA contextual: "Quero abrir minha PJ" → WhatsApp com valor preenchido
- Registra evento `calculator_used` no analytics

#### SmartCta (`SmartCta.tsx`)
- **8h–18h**: Botão verde "Fale agora" → WhatsApp
- **18h–8h**: Botão azul "Ligamos amanhã" → âncora para formulário
- Registra evento `smart_cta_click` com tipo

#### ContactForm (`ContactForm.tsx`)
- Layout 2 colunas: copy com checkmarks + form card
- Campos: nome, email, telefone, mensagem
- POST para `/api/leads` → salva no banco
- Após sucesso: abre WhatsApp com mensagem personalizada
- Feedback visual: success/error com ícones

### Prova Social

#### ImpactCounters (`ImpactCounters.tsx`)
- Números animam de 0 até o valor final
- Animação com `easeOutCubic` (2s de duração)
- Dispara apenas quando visível (IntersectionObserver)
- Background dark para contraste

#### Testimonials (`Testimonials.tsx`)
- Grid 3 colunas com cards hover
- Estrelas com preenchimento dinâmico
- Nome + cargo do depoente

#### Faq (`Faq.tsx`)
- Accordion com animação de altura
- **Schema Markup JSON-LD** (FAQPage) injetado automaticamente
- Melhora CTR no Google com rich snippets

### Layout

#### Header (`Header.tsx`)
- Fixo no topo com `glass-dark` (blur escuro)
- Navegação: Serviços, Diferenciais, Contato
- CTA "Fale conosco" com cor primária
- Menu mobile com toggle (hamburger/X)

#### Footer (`Footer.tsx`)
- CTA banner: "Pronto para simplificar sua contabilidade?"
- 3 colunas: Brand + Serviços + Contato
- Ícones sociais (LinkedIn, Instagram)
- Barra inferior: copyright + links legais

#### GlassCard (`GlassCard.tsx`)
- Componente reutilizável com glassmorphism
- `backdrop-filter: blur(16px) saturate(180%)`
- Hover: `translateY(-4px)` + `shadow-xl`

### UI

#### Skeleton (`Skeleton.tsx`)
- `HeroSkeleton`: placeholder do hero com dimensões fixas (previne CLS)
- `ServicesSkeleton`: grid de cards placeholder
- `PageSkeleton`: composição completa para `loading.tsx`

---

## APIs

### POST /api/leads

Recebe dados do formulário de contato.

**Request:**
```json
{
  "name": "João Silva",
  "email": "joao@empresa.com",
  "phone": "+5511999999999",
  "message": "Gostaria de abrir minha empresa",
  "slug": "contabilidade-smart"
}
```

**Response (201):**
```json
{ "id": "clx..." }
```

**Validação:** `name`, `email` e `slug` são obrigatórios.

---

### POST /api/analytics

Registra eventos de interação para métricas.

**Request:**
```json
{
  "slug": "contabilidade-smart",
  "event": "calculator_used",
  "metadata": { "revenue": "15000" }
}
```

**Response (201):**
```json
{ "ok": true }
```

**Eventos rastreados:**
| Evento | Quando dispara |
|---|---|
| `smart_cta_click` | Clique no CTA flutuante |
| `calculator_used` | Usuário calcula economia PJ vs PF |

---

## PWA

Cada slug gera um manifest dinâmico via Route Handler:

**Rota:** `GET /{slug}/manifest.json`

**Response:**
```json
{
  "name": "Contabilidade Smart",
  "short_name": "ContSmart",
  "start_url": "/contabilidade-smart",
  "display": "standalone",
  "theme_color": "#1e3a8a",
  "background_color": "#f8fafc",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

**Configuração PWA (`next.config.ts`):**
- Service Worker gerado automaticamente em produção
- Desabilitado em desenvolvimento (`disable: process.env.NODE_ENV === "development"`)
- Destino: `public/`

**Para funcionar em produção:**
1. Adicione ícones em `public/icons/` (192x192 e 512x512 PNG)
2. Faça build: `npm run build`
3. O SW será registrado automaticamente

---

## Dashboard de Métricas

**Rota:** `/dashboard/{slug}`

**Métricas exibidas:**
- Total de leads capturados
- Total de eventos rastreados
- Cliques no CTA inteligente
- Usos da calculadora

**Tabela de leads recentes:**
- Nome, e-mail, telefone, data
- Últimos 10 leads ordenados por data

> ⚠️ **Nota:** Em produção, proteja esta rota com autenticação (ex: NextAuth.js ou middleware com token).

---

## SEO e Performance

### Core Web Vitals

| Métrica | Otimização aplicada |
|---|---|
| **LCP** | `next/image` com `priority` no Hero, font `display: swap` |
| **CLS** | Skeleton com dimensões fixas, sem inserções dinâmicas |
| **INP** | Transições CSS (sem JS pesado), componentes client mínimos |

### SEO

- `generateMetadata` dinâmico por slug (title, description, themeColor)
- Schema Markup JSON-LD (FAQPage) no componente FAQ
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`
- `aria-label` em botões de ação

### Performance

- Ícones Lucide importados individualmente (tree-shaking)
- Zero dependências pesadas (sem Framer Motion)
- Animações 100% CSS (`@keyframes`, `transition`)
- Font Geist com `display: swap`
- Prisma Client singleton (evita conexões duplicadas)

---

## Como Criar um Novo Cliente

### 1. Defina os dados

Crie um objeto seguindo a interface `PageContent`:

```typescript
const novoCliente = {
  slug: "meu-cliente",
  title: "Meu Cliente | Descrição",
  description: "Meta description para SEO",
  colors: {
    primary: "#dc2626",    // Cor principal
    secondary: "#f97316",  // Cor secundária
    radius: "0.5rem",      // Arredondamento
  },
  content: {
    hero: { headline: "...", subheadline: "...", ctaText: "...", ctaLink: "#contato" },
    services: { title: "...", subtitle: "...", items: [...] },        // Opcional
    features: { title: "...", items: [...] },
    testimonials: { title: "...", items: [...] },                     // Opcional
    impactCounters: { items: [...] },                                 // Opcional
    faq: { title: "...", items: [...] },                              // Opcional
    calculator: { title: "...", subtitle: "..." },                    // Opcional
    contactForm: { title: "...", subtitle: "...", fields: [...] },
  },
  pwaSettings: { name: "...", shortName: "...", themeColor: "#dc2626", backgroundColor: "#fff" },
  contactWhatsApp: "+5511999999999",
};
```

### 2. Insira no banco

Via seed ou diretamente:

```bash
# Adicione ao seed.ts e rode:
npm run db:seed
```

Ou via Prisma Studio:
```bash
npx prisma studio
```

### 3. Acesse

```
http://localhost:3000/meu-cliente
```

### Seções opcionais

Todas as seções marcadas com `?` no tipo são renderizadas condicionalmente:

```tsx
{services && <Services content={services} />}
{calculator && <TaxCalculator content={calculator} ... />}
{testimonials && <Testimonials content={testimonials} />}
{faq && <Faq content={faq} />}
{impactCounters && <ImpactCounters content={impactCounters} />}
```

Se não incluir no JSON, a seção simplesmente não aparece.

---

## Deploy

### Vercel (Recomendado)

```bash
# 1. Push para GitHub
git push origin main

# 2. Conecte no Vercel
# vercel.com → Import Project → Selecione o repo

# 3. Configure variáveis de ambiente
# DATABASE_URL e DIRECT_URL no painel do Vercel

# 4. Deploy automático a cada push
```

### Build manual

```bash
npm run build
npm start
```

### Checklist de produção

- [ ] Variáveis de ambiente configuradas
- [ ] `npx prisma db push` executado no banco de produção
- [ ] Ícones PWA em `public/icons/` (192x192 e 512x512)
- [ ] Seed executado com dados reais do cliente
- [ ] Dashboard protegido com autenticação
- [ ] Domínio customizado configurado

---

## Estrutura de Dados (Referência Rápida)

### PageContent (JSON completo)

```typescript
interface PageContent {
  hero: {
    headline: string;
    subheadline: string;
    ctaText: string;
    ctaLink: string;
    imageUrl?: string;
  };
  features: {
    title: string;
    items: { title: string; description: string; icon: string }[];
  };
  services?: {
    title: string;
    subtitle: string;
    items: { title: string; description: string; icon: string }[];
  };
  contactForm: {
    title: string;
    subtitle: string;
    fields: string[];
  };
  testimonials?: {
    title: string;
    items: { name: string; role: string; content: string; rating: number }[];
  };
  impactCounters?: {
    items: { value: number; suffix: string; label: string }[];
  };
  faq?: {
    title: string;
    items: { question: string; answer: string }[];
  };
  calculator?: {
    title: string;
    subtitle: string;
  };
}
```

### Ícones disponíveis para Services

| Chave | Ícone Lucide |
|---|---|
| `building` | Building2 |
| `calculator` | Calculator |
| `fileText` | FileText |
| `trending` | TrendingUp |

Para adicionar novos ícones, edite o `iconMap` em `ServiceCard.tsx`.

---

## Licença

Projeto privado. Todos os direitos reservados.
