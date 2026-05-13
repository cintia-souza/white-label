import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ContactLead } from "@/core/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactLead;

    if (!body.name || !body.email || !body.slug) {
      return NextResponse.json({ error: "Campos obrigatórios: name, email, slug" }, { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone || "",
        message: body.message || "",
        slug: body.slug,
      },
    });

    return NextResponse.json({ id: lead.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
