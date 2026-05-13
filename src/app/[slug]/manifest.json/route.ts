import { NextResponse } from "next/server";
import { getLandingPageBySlug } from "@/services/landing-page.service";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { slug } = await params;
  const page = await getLandingPageBySlug(slug);

  if (!page) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { pwaSettings } = page;

  const manifest = {
    name: pwaSettings.name,
    short_name: pwaSettings.shortName,
    start_url: `/${slug}`,
    display: "standalone",
    theme_color: pwaSettings.themeColor,
    background_color: pwaSettings.backgroundColor,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };

  return NextResponse.json(manifest, {
    headers: { "Content-Type": "application/manifest+json" },
  });
}
