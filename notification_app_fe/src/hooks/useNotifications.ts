"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Notification, NotificationType } from "@/types/notification";
import { Log } from "@/lib/log";

type ApiResponse = { notifications: Notification[] };

type Query = {
  limit: number;
  page: number;
  notification_type?: NotificationType;
};

type State = "idle" | "loading" | "ready" | "error";

export function useNotifications(query: Query) {
  const [state, setState] = useState<State>("idle");
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<unknown>(null);

  const qs = useMemo(() => {
    const sp = new URLSearchParams();
    sp.set("limit", String(query.limit));
    sp.set("page", String(query.page));
    if (query.notification_type) sp.set("notification_type", query.notification_type);
    return sp.toString();
  }, [query.limit, query.page, query.notification_type]);

  const fetchNow = useCallback(async () => {
    setState("loading");
    setError(null);
    try {
      Log("frontend", "debug", "api", `fetch_notifications?${qs}`);
      const r = await fetch(`/api/notifications?${qs}`, { cache: "no-store" });
      if (!r.ok) {
        const text = await r.text().catch(() => "");
        throw new Error(`status=${r.status} body=${text.slice(0, 200)}`);
      }
      const json = (await r.json()) as ApiResponse;
      setData(json);
      setState("ready");
    } catch (e) {
      setState("error");
      setError(e);
      Log("frontend", "error", "api", `fetch_failed?${qs}`);
    }
  }, [qs]);

  useEffect(() => {
    fetchNow();
  }, [fetchNow]);

  return { state, data, error, refetch: fetchNow };
}
