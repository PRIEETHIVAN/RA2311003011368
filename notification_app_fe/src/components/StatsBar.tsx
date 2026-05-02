"use client";

import { Chip, Stack } from "@mui/material";
import type { Notification } from "@/types/notification";

function countType(items: Notification[], type: Notification["Type"]) {
  let c = 0;
  for (const n of items) if (n.Type === type) c += 1;
  return c;
}

export default function StatsBar({ items }: { items: Notification[] }) {
  const total = items.length;
  const eventCount = countType(items, "Event");
  const resultCount = countType(items, "Result");
  const placementCount = countType(items, "Placement");

  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      <Chip
        size="small"
        label={`Total: ${total}`}
        sx={{ bgcolor: "rgba(30,94,255,0.08)", color: "primary.main", fontWeight: 700 }}
      />
      <Chip
        size="small"
        label={`Event: ${eventCount}`}
        sx={{ bgcolor: "rgba(123,31,162,0.10)", color: "#7b1fa2", fontWeight: 700 }}
      />
      <Chip
        size="small"
        label={`Result: ${resultCount}`}
        sx={{ bgcolor: "rgba(2,136,209,0.10)", color: "#0288d1", fontWeight: 700 }}
      />
      <Chip
        size="small"
        label={`Placement: ${placementCount}`}
        sx={{ bgcolor: "rgba(46,125,50,0.12)", color: "#2e7d32", fontWeight: 700 }}
      />
    </Stack>
  );
}
