"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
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
import { Log } from "@/lib/log";
import type { NotificationType } from "@/types/notification";

export default function NotificationsPage() {
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [type, setType] = useState<NotificationType | "all">("all");

  const query = useMemo(() => {
    return { limit, page, notification_type: type === "all" ? undefined : type };
  }, [limit, page, type]);

  const { data, state, error, refetch } = useNotifications(query);

  const items = data?.notifications ?? [];

  return (
    <AppShell active="notifications">
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Stack spacing={2}>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              All Notifications
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Browse updates, filter by type, and mark items as viewed.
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
                      setPage(1);
                      Log("frontend", "info", "page", `filter_type=${next}`);
                    }}
                  >
                    <MenuItem value="all">All</MenuItem>
                    <MenuItem value="Event">Event</MenuItem>
                    <MenuItem value="Result">Result</MenuItem>
                    <MenuItem value="Placement">Placement</MenuItem>
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <InputLabel>Per page</InputLabel>
                  <Select
                    label="Per page"
                    value={limit}
                    onChange={(e) => {
                      const next = Math.min(10, Math.max(1, Number(e.target.value) || 10));
                      setLimit(next);
                      setPage(1);
                      Log("frontend", "info", "page", `limit=${next}`);
                    }}
                  >
                    {[5, 10].map((n) => (
                      <MenuItem key={n} value={n}>
                        {n}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Chip
                  label={state === "loading" ? "Loading..." : `On this page: ${items.length}`}
                  variant="outlined"
                  sx={{ alignSelf: { xs: "flex-start", sm: "center" } }}
                />
              </Stack>

              <StatsBar items={items} />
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

          <NotificationList items={items} loading={state === "loading"} />

          <Stack direction="row" spacing={1} justifyContent="space-between">
            <Button
              variant="outlined"
              disabled={page <= 1 || state === "loading"}
              onClick={() => {
                const next = Math.max(1, page - 1);
                setPage(next);
                Log("frontend", "info", "page", `page=${next}`);
              }}
            >
              Prev
            </Button>
            <Typography variant="body2" color="text.secondary" sx={{ alignSelf: "center" }}>
              Page {page}
            </Typography>
            <Button
              variant="outlined"
              disabled={state === "loading"}
              onClick={() => {
                const next = page + 1;
                setPage(next);
                Log("frontend", "info", "page", `page=${next}`);
              }}
            >
              Next
            </Button>
          </Stack>
        </Stack>
      </Container>
    </AppShell>
  );
}
