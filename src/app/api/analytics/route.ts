import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { AnalyticsEvent } from "@/core/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyticsEvent;

    if (!body.slug || !body.event) {
      return NextResponse.json({ error: "slug e event são obrigatórios" }, { status: 400 });
    }

    await prisma.analyticsEvent.create({
      data: {
        slug: body.slug,
        event: body.event,
        metadata: body.metadata ?? undefined,
      },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
