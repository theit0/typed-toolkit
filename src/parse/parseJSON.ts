import { ok, err } from "../types.js";
import type { Result } from "../types.js";

export function parseJSON<T>(str: string): Result<T, string> {
  try {
    return ok(JSON.parse(str) as T);
  } catch (e) {
    return err(e instanceof Error ? e.message : String(e));
  }
}
