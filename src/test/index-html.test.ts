import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import path from "path";

const html = readFileSync(path.resolve(__dirname, "../../index.html"), "utf-8");

function robotsContent(source: string): string | null {
  const tags = source.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    if (/name\s*=\s*["']robots["']/i.test(tag)) {
      const m = tag.match(/content\s*=\s*["']([^"']*)["']/i);
      return m ? m[1] : null;
    }
  }
  return null;
}

describe("index.html", () => {
  it("has meta robots with noindex and nofollow", () => {
    const content = robotsContent(html);
    expect(content).not.toBeNull();
    const directives = content!.split(",").map((d) => d.trim().toLowerCase());
    expect(directives).toEqual(["noindex", "nofollow"]);
  });

  it("robotsContent helper rejects missing or index-allowing tags", () => {
    expect(robotsContent("<meta name='description' content='x'>")).toBeNull();
    expect(robotsContent('<meta name="robots" content="index, follow">')).toBe("index, follow");
  });
});
