import { NextResponse } from "next/server";

const NOTIF_URL = "http://20.207.122.201/evaluation-service/notifications";

export async function GET(req: Request) {
  const token = process.env.ACCESS_TOKEN;
  if (!token) return NextResponse.json({ notifications: [] }, { status: 500 });

  const { searchParams } = new URL(req.url);

  const url = new URL(NOTIF_URL);
  const limitRaw = searchParams.get("limit");
  const pageRaw = searchParams.get("page");
  const typeRaw = searchParams.get("notification_type");

  const limit = Math.min(20, Math.max(1, Number(limitRaw ?? 10) || 10));
  const page = Math.max(1, Number(pageRaw ?? 1) || 1);

  url.searchParams.set("limit", String(limit));
  url.searchParams.set("page", String(page));

  if (typeRaw === "Event" || typeRaw === "Result" || typeRaw === "Placement") {
    url.searchParams.set("notification_type", typeRaw);
  }

  try {
    const r = await fetch(url.toString(), {
      method: "GET",
      headers: { authorization: `Bearer ${token}` }
    });
    const json = await r.json().catch(() => ({ notifications: [] }));
    return NextResponse.json(json, { status: r.status });
  } catch {
    return NextResponse.json({ notifications: [] }, { status: 502 });
  }
}
