import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLandingPageBySlug } from "@/services/landing-page.service";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getLandingPageBySlug(slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    manifest: `/${slug}/manifest.json`,
    themeColor: page.colors.primary,
  };
}

export default async function SlugLayout({ children, params }: LayoutProps) {
  const { slug } = await params;
  const page = await getLandingPageBySlug(slug);
  if (!page) notFound();

  const { primary, secondary, radius = "0.5rem" } = page.colors;

  return (
    <div
      style={{
        "--primary": primary,
        "--secondary": secondary,
        "--radius": radius,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
