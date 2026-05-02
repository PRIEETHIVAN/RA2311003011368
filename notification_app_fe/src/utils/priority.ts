import type { Notification } from "@/types/notification";

function typeWeight(type: Notification["Type"]) {
  if (type === "Placement") return 60;
  if (type === "Result") return 40;
  return 25;
}

function minutesSince(ts: string) {
  const t = new Date(ts).getTime();
  if (!Number.isFinite(t)) return 10_000;
  return Math.max(0, (Date.now() - t) / 60000);
}

export function scoreNotification(n: Notification, viewed: boolean) {
  const base = typeWeight(n.Type);
  const ageMin = minutesSince(n.Timestamp);
  const recency = 50 / (1 + ageMin / 30);
  const unreadBoost = viewed ? -30 : 25;
  return base + recency + unreadBoost;
}

export function sortByScoreDesc(a: { score: number }, b: { score: number }) {
  return b.score - a.score;
}

