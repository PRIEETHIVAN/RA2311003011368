type LogStack = "frontend" | "backend";
type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";
type LogPackage =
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

type LogPayload = {
  stack: LogStack;
  level: LogLevel;
  package: LogPackage;
  message: string;
};

export async function Log(stack: LogStack, level: LogLevel, pkg: LogPackage, message: string) {
  const payload: LogPayload = { stack, level, package: pkg, message };
  try {
    await fetch("/api/log", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch {
    return;
  }
}
