"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Log } from "@/lib/log";

const KEY = "viewed_notification_ids_v1";

function readIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x) => typeof x === "string");
  } catch {
    return [];
  }
}

function writeIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    return;
  }
}

export function useViewedNotifications() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(readIds());
  }, []);

  const viewedSet = useMemo(() => new Set(ids), [ids]);

  const markViewed = useCallback((id: string) => {
    setIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [id, ...prev].slice(0, 2000);
      writeIds(next);
      Log("frontend", "info", "state", `mark_viewed=${id}`);
      return next;
    });
  }, []);

  return { viewedSet, markViewed };
}

