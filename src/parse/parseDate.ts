import { ok, err } from "../types.js";
import type { Result } from "../types.js";

export function parseDate(str: string): Result<Date, string> {
  const d = new Date(str);
  if (Number.isNaN(d.getTime())) {
    return err(`"${str}" is not a valid date`);
  }
  return ok(d);
}
