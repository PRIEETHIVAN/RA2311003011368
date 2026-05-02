"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  AppBar,
  Box,
  Button,
  Container,
  Paper,
  Toolbar,
  Typography
} from "@mui/material";

type Active = "notifications" | "priority";

export default function AppShell({
  children,
  active
}: {
  children: ReactNode;
  active: Active | "setup";
}) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar position="sticky" elevation={0} color="transparent" sx={{ backdropFilter: "blur(10px)" }}>
        <Toolbar sx={{ borderBottom: "1px solid", borderColor: "divider", py: 0.5 }}>
          <Container
            maxWidth="md"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: { xs: 0, sm: 2 }
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 900
                }}
              >
                N
              </Box>
              <Box>
                <Typography fontWeight={900} letterSpacing={-0.4} lineHeight={1.1}>
                  Campus Notifications
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  All • Priority • Setup
                </Typography>
              </Box>
            </Box>
            <Paper
              variant="outlined"
              sx={{
                p: 0.5,
                borderRadius: 999,
                display: "flex",
                gap: 0.5,
                bgcolor: "rgba(255,255,255,0.7)"
              }}
            >
              <Button
                component={Link}
                href="/setup"
                variant={active === "setup" ? "contained" : "text"}
                size="small"
                sx={{ borderRadius: 999, px: 1.5 }}
              >
                Setup
              </Button>
              <Button
                component={Link}
                href="/notifications"
                variant={active === "notifications" ? "contained" : "text"}
                size="small"
                sx={{ borderRadius: 999, px: 1.5 }}
              >
                All
              </Button>
              <Button
                component={Link}
                href="/priority"
                variant={active === "priority" ? "contained" : "text"}
                size="small"
                sx={{ borderRadius: 999, px: 1.5 }}
              >
                Priority
              </Button>
            </Paper>
          </Container>
        </Toolbar>
      </AppBar>
      {children}
    </Box>
  );
}
