"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography
} from "@mui/material";
import AppShell from "@/components/AppShell";
import NotificationList from "@/components/NotificationList";
import StatsBar from "@/components/StatsBar";
import { useNotifications } from "@/hooks/useNotifications";
import { useViewedNotifications } from "@/hooks/useViewedNotifications";
import { Log } from "@/lib/log";
import { scoreNotification, sortByScoreDesc } from "@/utils/priority";
import type { NotificationType } from "@/types/notification";

export default function PriorityInboxPage() {
  const [topN, setTopN] = useState(10);
  const [sampleLimit, setSampleLimit] = useState(10);
  const [type, setType] = useState<NotificationType | "all">("all");

  const { viewedSet } = useViewedNotifications();

  const query = useMemo(() => {
    return { limit: sampleLimit, page: 1, notification_type: type === "all" ? undefined : type };
  }, [sampleLimit, type]);

  const { data, state, error, refetch } = useNotifications(query);

  const topItems = useMemo(() => {
    const items = data?.notifications ?? [];
    const scored = items.map((n) => ({
      n,
      score: scoreNotification(n, viewedSet.has(n.ID))
    }));
    scored.sort(sortByScoreDesc);
    return scored.slice(0, topN).map((s) => s.n);
  }, [data, topN, viewedSet]);

  return (
    <AppShell active="priority">
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Stack spacing={2}>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Priority Inbox
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Unread items float to the top based on type importance and recency.
            </Typography>
          </Box>

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
            <Stack spacing={1.5}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }}>
                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <InputLabel>Type</InputLabel>
                  <Select
                    label="Type"
                    value={type}
                    onChange={(e) => {
                      const next = e.target.value as NotificationType | "all";
                      setType(next);
                      Log("frontend", "info", "page", `priority_filter_type=${next}`);
                    }}
                  >
                    <MenuItem value="all">All</MenuItem>
                    <MenuItem value="Event">Event</MenuItem>
                    <MenuItem value="Result">Result</MenuItem>
                    <MenuItem value="Placement">Placement</MenuItem>
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <InputLabel>Top N</InputLabel>
                  <Select
                    label="Top N"
                    value={topN}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setTopN(next);
                      Log("frontend", "info", "page", `topN=${next}`);
                    }}
                  >
                    {[5, 10, 15, 20].map((n) => (
                      <MenuItem key={n} value={n}>
                        {n}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 200 }}>
                  <InputLabel>Sample size</InputLabel>
                  <Select
                    label="Sample size"
                    value={sampleLimit}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setSampleLimit(next);
                      Log("frontend", "info", "page", `sampleLimit=${next}`);
                    }}
                  >
                    {[10].map((n) => (
                      <MenuItem key={n} value={n}>
                        {n}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>

              <Stack spacing={1}>
                <StatsBar items={data?.notifications ?? []} />
                <Typography variant="caption" color="text.secondary">
                  Showing top {topItems.length} out of {data?.notifications?.length ?? 0} fetched
                </Typography>
              </Stack>
            </Stack>
          </Paper>

          {error ? (
            <Alert
              severity="error"
              action={
                <Button onClick={refetch} color="inherit" size="small">
                  Retry
                </Button>
              }
            >
              Failed to load notifications.{" "}
              {error instanceof Error ? error.message : ""}
            </Alert>
          ) : null}

          <NotificationList items={topItems} loading={state === "loading"} />
        </Stack>
      </Container>
    </AppShell>
  );
}
