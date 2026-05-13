export interface ThemeColors {
  primary: string;
  secondary: string;
  radius?: string;
}

export interface PwaSettings {
  name: string;
  shortName: string;
  themeColor: string;
  backgroundColor: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  imageUrl?: string;
}

export interface FeaturesContent {
  title: string;
  items: FeatureItem[];
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface ServicesContent {
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface ContactFormContent {
  title: string;
  subtitle: string;
  fields: string[];
}

export interface ContactLead {
  name: string;
  email: string;
  phone: string;
  message: string;
  slug: string;
}

// Prova Social
export interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface TestimonialsContent {
  title: string;
  items: TestimonialItem[];
}

export interface ImpactCounter {
  value: number;
  suffix: string;
  label: string;
}

export interface ImpactCountersContent {
  items: ImpactCounter[];
}

// FAQ
export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  title: string;
  items: FaqItem[];
}

// Calculadora
export interface CalculatorContent {
  title: string;
  subtitle: string;
}

// Analytics
export interface AnalyticsEvent {
  slug: string;
  event: string;
  metadata?: Record<string, string>;
}

export interface PageContent {
  hero: HeroContent;
  features: FeaturesContent;
  services?: ServicesContent;
  contactForm: ContactFormContent;
  testimonials?: TestimonialsContent;
  impactCounters?: ImpactCountersContent;
  faq?: FaqContent;
  calculator?: CalculatorContent;
}

export interface LandingPageData {
  id: string;
  slug: string;
  title: string;
  description: string;
  colors: ThemeColors;
  content: PageContent;
  pwaSettings: PwaSettings;
  contactWhatsApp: string;
}
