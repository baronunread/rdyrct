import { describe, expect, test } from "bun:test";
import { formatReleaseDate, inlinePieces, parseChangelog } from "../src/app/lib/changelog";
import { PUBLIC_PAGE_META } from "../src/shared/page-meta";

const SAMPLE = `# Changelog

## 1.1.0

A short intro that
wraps.

### Fixes

- **Bold start.** Then text with \`CODE\` in it,
  wrapped onto a second line.
- Plain bullet.

## 1.0.0

- A bullet with no section.
`;

describe("parseChangelog", () => {
  const releases = parseChangelog(SAMPLE);

  test("splits releases, newest first as written", () => {
    expect(releases.map((r) => r.version)).toEqual(["1.1.0", "1.0.0"]);
  });

  test("joins a wrapped intro paragraph", () => {
    expect(releases[0]?.intro).toEqual(["A short intro that wraps."]);
  });

  test("joins a wrapped bullet and keeps the sections apart", () => {
    expect(releases[0]?.sections[0]).toEqual({
      title: "Fixes",
      items: [
        "**Bold start.** Then text with `CODE` in it, wrapped onto a second line.",
        "Plain bullet.",
      ],
    });
  });

  test("a bullet before any heading lands in an untitled section", () => {
    expect(releases[1]?.sections).toEqual([{ title: "", items: ["A bullet with no section."] }]);
  });

  test("reads the real file: newest release matches package.json, every entry dated", async () => {
    const real = parseChangelog(await Bun.file("CHANGELOG.md").text());
    const { version } = await Bun.file("package.json").json();
    const released = real.filter((r) => !r.unreleased);
    expect(released[0]?.version).toBe(version);
    expect(released[0]?.sections.length).toBeGreaterThan(0);
    expect(real.every((r) => r.date)).toBe(true);
    if (real[0]?.unreleased) expect(real[0].version).toBe(`Since ${version}`);
  });

  test("the page's Markdown twin lists every entry with its date", async () => {
    const real = parseChangelog(await Bun.file("CHANGELOG.md").text());
    const twin = PUBLIC_PAGE_META["/changelog"].markdown;
    for (const r of real) expect(twin).toContain(`## ${r.version} (${r.date})`);
  });
});

describe("release headings", () => {
  const [since, dated, plain] = parseChangelog(
    "## Since 1.1.0 (2026-12-07)\n\n- a\n\n## 1.1.0 (2026-11-09)\n\n- b\n\n## 1.0.0\n\n- c\n",
  );

  test("split the date out of the version", () => {
    expect(dated).toMatchObject({ version: "1.1.0", date: "2026-11-09", unreleased: false });
    expect(plain).toMatchObject({ version: "1.0.0", date: undefined, unreleased: false });
  });

  test("mark the Since section unreleased", () => {
    expect(since).toMatchObject({ version: "Since 1.1.0", unreleased: true });
  });

  test("format the date in words", () => {
    expect(formatReleaseDate("2026-10-09")).toBe("9 October 2026");
  });
});

describe("inlinePieces", () => {
  test("separates bold and code from text", () => {
    expect(inlinePieces("a **b** and `c`")).toEqual([
      { kind: "text", text: "a " },
      { kind: "bold", text: "b" },
      { kind: "text", text: " and " },
      { kind: "code", text: "c" },
    ]);
  });
});
