"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Skeleton,
  Stack,
  Typography
} from "@mui/material";
import type { Notification } from "@/types/notification";
import { useViewedNotifications } from "@/hooks/useViewedNotifications";
import { formatTimestamp } from "@/utils/time";
import { Log } from "@/lib/log";

function typeChipSx(type: Notification["Type"]) {
  if (type === "Placement") return { bgcolor: "rgba(46,125,50,0.12)", color: "#2e7d32", fontWeight: 700 };
  if (type === "Result") return { bgcolor: "rgba(2,136,209,0.10)", color: "#0288d1", fontWeight: 700 };
  return { bgcolor: "rgba(123,31,162,0.10)", color: "#7b1fa2", fontWeight: 700 };
}

export default function NotificationList({
  items,
  loading
}: {
  items: Notification[];
  loading: boolean;
}) {
  const { viewedSet, markViewed } = useViewedNotifications();
  const [openId, setOpenId] = useState<string | null>(null);

  const openItem = useMemo(() => items.find((n) => n.ID === openId) ?? null, [items, openId]);

  if (loading) {
    return (
      <Stack spacing={1}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <Card key={idx} variant="outlined">
            <CardContent>
              <Stack spacing={1}>
                <Skeleton width="40%" />
                <Skeleton width="80%" />
                <Skeleton width="30%" />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    );
  }

  if (items.length === 0) {
    return (
      <Box sx={{ py: 5, textAlign: "center" }}>
        <Typography fontWeight={700}>No notifications</Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting the filters.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Stack spacing={1}>
        {items.map((n) => {
          const viewed = viewedSet.has(n.ID);
          return (
            <Card key={n.ID} variant="outlined">
              <CardActionArea
                onClick={() => {
                  setOpenId(n.ID);
                  if (!viewed) markViewed(n.ID);
                  Log("frontend", "info", "component", `open_notification=${n.ID}`);
                }}
                sx={{ px: 0.5 }}
              >
                <CardContent sx={{ py: 1.5 }}>
                  <Stack spacing={1}>
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                      <Chip size="small" label={n.Type} sx={typeChipSx(n.Type)} />
                      {!viewed ? (
                        <Chip size="small" label="New" sx={{ bgcolor: "rgba(30,94,255,0.10)", color: "primary.main", fontWeight: 700 }} />
                      ) : (
                        <Chip size="small" label="Viewed" sx={{ bgcolor: "rgba(0,0,0,0.04)", color: "text.secondary" }} />
                      )}
                      <Typography variant="caption" color="text.secondary" sx={{ ml: "auto" }}>
                        {formatTimestamp(n.Timestamp)}
                      </Typography>
                    </Stack>
                    <Typography fontWeight={700} sx={{ wordBreak: "break-word" }}>
                      {n.Message}
                    </Typography>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          );
        })}
      </Stack>

      <Dialog
        open={Boolean(openItem)}
        onClose={() => setOpenId(null)}
        fullWidth
        maxWidth="sm"
      >
        {openItem ? (
          <>
            <DialogTitle sx={{ fontWeight: 800 }}>{openItem.Type}</DialogTitle>
            <DialogContent sx={{ pb: 3 }}>
              <Stack spacing={2}>
                <Typography sx={{ wordBreak: "break-word" }}>{openItem.Message}</Typography>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                  <Chip size="small" variant="outlined" label={`ID: ${openItem.ID}`} />
                  <Chip size="small" variant="outlined" label={formatTimestamp(openItem.Timestamp)} />
                </Stack>
              </Stack>
            </DialogContent>
          </>
        ) : null}
      </Dialog>
    </>
  );
}
