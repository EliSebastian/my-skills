import jwt from "jsonwebtoken";
import { describe, expect, it } from "vitest";
import { config } from "../config";
import { refresh } from "./auth.service";

describe("refresh", () => {
  it("returns undefined for an expired token", () => {
    const expired = jwt.sign({ sub: 1 }, config.jwtSecret, { expiresIn: -10 });
    expect(refresh(expired)).toBeUndefined();
  });

  it("returns a new session for a valid token", () => {
    const valid = jwt.sign({ sub: 1 }, config.jwtSecret, { expiresIn: "1h" });
    expect(refresh(valid)?.userId).toBe(1);
  });
});
