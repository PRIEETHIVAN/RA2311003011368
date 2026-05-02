import { NextResponse } from "next/server";

type Body = {
  stack: "frontend" | "backend";
  level: "debug" | "info" | "warn" | "error" | "fatal";
  package:
    | "api"
    | "component"
    | "hook"
    | "page"
    | "state"
    | "style"
    | "auth"
    | "config"
    | "middleware"
    | "utils"
    | "cache"
    | "controller"
    | "cron_job"
    | "db"
    | "domain"
    | "handler"
    | "repository"
    | "route"
    | "service";
  message: string;
};

const LOG_URL = "http://20.207.122.201/evaluation-service/logs";

export async function POST(req: Request) {
  const token = process.env.ACCESS_TOKEN;
  if (!token) return NextResponse.json({ ok: false }, { status: 500 });

  const body = (await req.json()) as Body;

  try {
    const r = await fetch(LOG_URL, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const json = await r.json().catch(() => ({}));
    return NextResponse.json(json, { status: r.status });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
