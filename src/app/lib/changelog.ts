// CHANGELOG.md stays the one source: the page reads the same text at build time.
// Only the shapes that file uses are understood.
export interface Release {
  version: string;
  /** YYYY-MM-DD from a heading like `## 1.2.0 (2026-11-09)`. */
  date?: string;
  /** The "Since x.y.z" section: live on rdyrct.com, not yet a release. */
  unreleased: boolean;
  intro: string[];
  sections: { title: string; items: string[] }[];
}

type LineKind = "release" | "section" | "bullet" | "indented" | "blank" | "title" | "text";

interface ClassifiedLine {
  kind: LineKind;
  text: string;
}

function classify(line: string): ClassifiedLine {
  if (line.startsWith("## ")) return { kind: "release", text: line.slice(3).trim() };
  if (line.startsWith("### ")) return { kind: "section", text: line.slice(4).trim() };
  if (line.startsWith("# ")) return { kind: "title", text: "" };
  if (line.startsWith("- ")) return { kind: "bullet", text: line.slice(2).trim() };
  if (line.trim() === "") return { kind: "blank", text: "" };
  return { kind: line.startsWith("  ") ? "indented" : "text", text: line.trim() };
}

export function parseChangelog(markdown: string): Release[] {
  const releases: Release[] = [];
  let release: Release | undefined;
  let section: Release["sections"][number] | undefined;
  let paragraph = "";

  const endParagraph = () => {
    if (paragraph) release?.intro.push(paragraph);
    paragraph = "";
  };
  const startSection = (title: string) => {
    section = { title, items: [] };
    release?.sections.push(section);
  };
  const addText = (text: string, indented: boolean) => {
    const last = section?.items.length ? section.items.length - 1 : -1;
    if (indented && section && last >= 0) section.items[last] += ` ${text}`;
    else if (!section) paragraph = paragraph ? `${paragraph} ${text}` : text;
  };

  for (const { kind, text } of lines(markdown)) {
    if (kind === "release") {
      endParagraph();
      release = { ...releaseHeading(text), intro: [], sections: [] };
      section = undefined;
      releases.push(release);
    } else if (!release || kind === "title") continue;
    else if (kind === "section") {
      endParagraph();
      startSection(text);
    } else if (kind === "bullet") {
      if (!section) startSection("");
      section?.items.push(text);
    } else if (kind === "blank") endParagraph();
    else addText(text, kind === "indented");
  }
  endParagraph();
  return releases;
}

function releaseHeading(text: string): Pick<Release, "version" | "date" | "unreleased"> {
  const dated = /^(.+?) \((\d{4}-\d{2}-\d{2})\)$/.exec(text);
  const version = dated?.[1] ?? text;
  return { version, date: dated?.[2], unreleased: version.startsWith("Since ") };
}

export function formatReleaseDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function* lines(markdown: string) {
  for (const line of markdown.split("\n")) yield classify(line);
}

export function inlinePieces(text: string): { kind: "text" | "bold" | "code"; text: string }[] {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    .filter(Boolean)
    .map((piece) =>
      piece.startsWith("**")
        ? { kind: "bold" as const, text: piece.slice(2, -2) }
        : piece.startsWith("`")
          ? { kind: "code" as const, text: piece.slice(1, -1) }
          : { kind: "text" as const, text: piece },
    );
}
