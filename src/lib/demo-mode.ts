/** Explicit opt-in: never silently replace an unavailable production database. */
export function isDemoMode(): boolean {
  return process.env.DEMO_MODE === "true";
}

// This public marker grants access only to the disposable demo account, and is
// ignored outside demo mode. Unlike a database session, it survives cold starts.
export const DEMO_SESSION = "public-demo-v1";

export function databaseUrl(): string | undefined {
  if (isDemoMode()) return undefined;
  return process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || undefined;
}
