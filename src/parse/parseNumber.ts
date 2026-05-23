import { ok, err } from "../types.js";
import type { Result } from "../types.js";

export function parseNumber(str: string): Result<number, string> {
  const trimmed = str.trim();
  if (trimmed === "") return err("Cannot parse empty string as number");
  const n = Number(trimmed);
  if (Number.isNaN(n)) return err(`"${str}" is not a valid number`);
  return ok(n);
}
