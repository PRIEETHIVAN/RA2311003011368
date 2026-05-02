"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import AppShell from "@/components/AppShell";
import { Log } from "@/lib/log";

type TestState = "idle" | "loading" | "ok" | "error";

export default function SetupPage() {
  const [state, setState] = useState<TestState>("idle");
  const [detail, setDetail] = useState<string>("");
  const [limit, setLimit] = useState(10);

  const testUrl = useMemo(() => `/api/notifications?limit=${limit}&page=1`, [limit]);

  const test = useCallback(async () => {
    setState("loading");
    setDetail("");
    Log("frontend", "info", "page", "setup_test_start");
    try {
      const r = await fetch(testUrl, { cache: "no-store" });
      const text = await r.text().catch(() => "");
      if (!r.ok) {
        setState("error");
        setDetail(`status=${r.status} ${text.slice(0, 250)}`);
        Log("frontend", "warn", "page", `setup_test_fail status=${r.status}`);
        return;
      }
      setState("ok");
      setDetail(text.slice(0, 250));
      Log("frontend", "info", "page", "setup_test_ok");
    } catch (e) {
      setState("error");
      setDetail(e instanceof Error ? e.message : "request failed");
      Log("frontend", "error", "page", "setup_test_error");
    }
  }, [testUrl]);

  return (
    <AppShell active="setup">
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Setup & Token Check
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Quick checks before you start using the app.
            </Typography>
          </Box>

          <Card variant="outlined">
            <CardContent>
              <Stack spacing={1.5}>
                <Typography fontWeight={800}>Step 1</Typography>
                <Typography variant="body2" color="text.secondary">
                  Put your latest access token in <code>notification_app_fe/.env.local</code>
                </Typography>
                <Typography variant="body2">
                  Format must be exactly:
                </Typography>
                <Box
                  sx={{
                    bgcolor: "grey.50",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    p: 1.5,
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: 13
                  }}
                >
                  ACCESS_TOKEN=eyJ...
                </Box>
                <Typography variant="body2" color="text.secondary">
                  No quotes, no commas, single line. Restart <code>npm run dev</code> after editing.
                </Typography>
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
                  <Typography fontWeight={800}>Step 2</Typography>
                  <Chip
                    label={
                      state === "idle"
                        ? "Not tested"
                        : state === "loading"
                          ? "Testing…"
                          : state === "ok"
                            ? "OK"
                            : "Failed"
                    }
                    color={state === "ok" ? "success" : state === "error" ? "error" : "default"}
                    variant="outlined"
                    size="small"
                  />
                </Stack>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "center" }}>
                  <TextField
                    size="small"
                    label="Test limit"
                    type="number"
                    value={limit}
                    onChange={(e) => setLimit(Math.max(1, Math.min(20, Number(e.target.value) || 10)))}
                    sx={{ width: { xs: "100%", sm: 160 } }}
                    inputProps={{ min: 1, max: 20 }}
                  />
                  <Button variant="contained" onClick={test} disabled={state === "loading"}>
                    Test API
                  </Button>
                  <Button component={Link} href="/notifications" variant="text">
                    Go to All
                  </Button>
                  <Button component={Link} href="/priority" variant="text">
                    Go to Priority
                  </Button>
                </Stack>

                <Divider />

                {state === "error" ? (
                  <Alert severity="error">
                    If you see 401, generate a fresh token from the auth API and restart the dev server.
                    {detail ? ` (${detail})` : ""}
                  </Alert>
                ) : null}

                {state === "ok" ? (
                  <Alert severity="success">
                    API looks good. You can use the app now.
                  </Alert>
                ) : null}

                {state === "idle" ? (
                  <Alert severity="info">
                    Run the test to confirm your token works before recording the demo video.
                  </Alert>
                ) : null}

                <Typography variant="caption" color="text.secondary">
                  Endpoint used: {testUrl}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </AppShell>
  );
}
