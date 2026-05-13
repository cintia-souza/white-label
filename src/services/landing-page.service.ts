import { prisma } from "@/lib/prisma";
import type { LandingPageData, PageContent, PwaSettings, ThemeColors } from "@/core/types";

export async function getLandingPageBySlug(slug: string): Promise<LandingPageData | null> {
  const page = await prisma.landingPage.findUnique({
    where: { slug },
  });

  if (!page) return null;

  return {
    id: page.id,
    slug: page.slug,
    title: page.title,
    description: page.description,
    colors: page.colors as ThemeColors,
    content: page.content as PageContent,
    pwaSettings: page.pwaSettings as PwaSettings,
    contactWhatsApp: page.contactWhatsApp,
  };
}
