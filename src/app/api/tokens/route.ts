import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { validateCreateTokenInput } from "@/lib/validation";
import crypto from "crypto";
import { TokenResponse } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const input = validateCreateTokenInput(body);

    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + input.expiresInMinutes * 60 * 1000);
    const token = crypto.randomBytes(24).toString("hex");

    const created = await prisma.token.create({
      data: {
        userId: input.userId,
        scopes: input.scopes.join(","),
        createdAt,
        expiresAt,
        token,
      },
    });

    const resp: TokenResponse = {
      id: created.id,
      userId: created.userId,
      scopes: created.scopes.split(","),
      createdAt: created.createdAt.toISOString(),
      expiresAt: created.expiresAt.toISOString(),
      token: created.token,
    };

    return NextResponse.json(resp, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId || userId.trim() === "") {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const now = new Date();

    const tokens = await prisma.token.findMany({
      where: {
        userId,
        expiresAt: { gt: now },
      },
      orderBy: { createdAt: "desc" },
    });

    const resp: TokenResponse[] = tokens.map(t => ({
      id: t.id,
      userId: t.userId,
      scopes: t.scopes.split(","),
      createdAt: t.createdAt.toISOString(),
      expiresAt: t.expiresAt.toISOString(),
      token: t.token,
    }));

    return NextResponse.json(resp);
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
