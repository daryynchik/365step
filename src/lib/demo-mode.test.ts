import assert from "node:assert/strict";
import { afterEach, it } from "node:test";
import { databaseUrl, isDemoMode } from "./demo-mode";

const original = { ...process.env };
afterEach(() => {
  for (const key of ["DEMO_MODE", "DATABASE_URL", "POSTGRES_URL"]) {
    if (original[key] === undefined) delete process.env[key];
    else process.env[key] = original[key];
  }
});

it("only bypasses the production database with explicit demo opt-in", () => {
  process.env.DATABASE_URL = "postgres://unavailable/database";
  for (const mode of [undefined, "false", "1"]) {
    if (mode === undefined) delete process.env.DEMO_MODE;
    else process.env.DEMO_MODE = mode;
    assert.equal(isDemoMode(), false);
    assert.equal(databaseUrl(), process.env.DATABASE_URL);
  }
  process.env.DEMO_MODE = "true";
  assert.equal(databaseUrl(), undefined);
});

it("uses Vercel POSTGRES_URL when DATABASE_URL is empty", () => {
  delete process.env.DEMO_MODE;
  process.env.DATABASE_URL = "  ";
  process.env.POSTGRES_URL = " postgres://vercel/database ";
  assert.equal(databaseUrl(), "postgres://vercel/database");
});
