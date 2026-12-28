import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

function isAuthorizedCronRequest(req: NextRequest): "ok" | "unconfigured" | "unauthorized" {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || secret.length < 16) {
    return "unconfigured";
  }

  const authHeader = req.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const provided = match?.[1]?.trim();
  if (!provided) {
    return "unauthorized";
  }

  const expectedBuf = Buffer.from(secret, "utf8");
  const providedBuf = Buffer.from(provided, "utf8");
  if (expectedBuf.length !== providedBuf.length) {
    return "unauthorized";
  }

  return crypto.timingSafeEqual(expectedBuf, providedBuf)
    ? "ok"
    : "unauthorized";
}

/**
 * Protected keep-alive probe triggered by Vercel Cron (Authorization: Bearer $CRON_SECRET).
 * Performs one minimal read-only query to reset Supabase Free Tier inactivity timers.
 * Cannot wake an already-paused project; returns no internal DB details or error text.
 */
export async function GET(req: NextRequest) {
  const auth = isAuthorizedCronRequest(req);
  if (auth === "unconfigured") {
    return NextResponse.json(
      { ok: false },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }
  if (auth === "unauthorized") {
    return NextResponse.json(
      { ok: false },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  try {
    const supabase = createServerSupabaseClient();
    const { error } = await supabase
      .from("knowledge_chunks")
      .select("id")
      .limit(1);

    if (error) {
      console.error("[keepalive] DB ping failed:", error.code ?? "unknown");
      return NextResponse.json(
        { ok: false, db: "unavailable" },
        { status: 503, headers: NO_STORE_HEADERS },
      );
    }

    return NextResponse.json(
      { ok: true, db: "reachable" },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  } catch (err) {
    console.error(
      "[keepalive] Unexpected error:",
      err instanceof Error ? err.name : "unknown",
    );
    return NextResponse.json(
      { ok: false, db: "unavailable" },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }
}
