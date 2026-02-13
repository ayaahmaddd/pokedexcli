import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("add/get works", () => {
    const cache = new Cache(1000);
    cache.add("a", 123);
    expect(cache.get<number>("a")).toBe(123);
    cache.stopReapLoop();
  });

  test("reaps old entries", async () => {
    const cache = new Cache(20);
    cache.add("x", "hello");

    // انتظري أكثر من interval عشان ينحذف
    await new Promise((r) => setTimeout(r, 40));

    // أعطيه فرصة قصيرة للـ setInterval يشتغل
    await new Promise((r) => setTimeout(r, 10));

    expect(cache.get<string>("x")).toBeUndefined();
    cache.stopReapLoop();
  });
});
