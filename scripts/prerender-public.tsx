/**
 * Render the public entry pages into the built shell. The browser hydrates these exact route
 * trees. A self-hosted build has no public pages, so it only swaps rdyrct.com's crawler
 * files for its own (scripts/self-host-files.ts).
 */
import { mkdir, rm } from "node:fs/promises";
import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { isRdyrctSite } from "./site-mode";
import { writeSelfHostFiles } from "./self-host-files";

const dir = "dist/client";
if (!isRdyrctSite()) {
  await writeSelfHostFiles(dir);
  console.log("self-hosted build: no public pages to prerender");
  process.exit(0);
}

// Bun reads import.meta.env from the process, and src/shared/site.ts must
// agree with the build it is rendering into.
process.env.VITE_RDYRCT_SITE = "1";
const { App, PRERENDER_ROUTES, preparePublicPage } = await import("../src/app/main");
const shell = await Bun.file(`${dir}/index.html`).text();

function renderApp() {
  return new Promise<string>((resolve, reject) => {
    const stream = new PassThrough();
    let markup = "";
    stream.on("data", (chunk: Buffer) => {
      markup += chunk.toString();
    });
    stream.on("end", () => resolve(markup));
    stream.on("error", reject);
    const rendering = renderToPipeableStream(<App />, {
      onAllReady: () => rendering.pipe(stream),
      onShellError: reject,
      onError: reject,
    });
  });
}

type ManifestChunk = { file: string; css?: string[]; imports?: string[]; name?: string };
const manifestPath = `${dir}/.vite/manifest.json`;
const manifest: Record<string, ManifestChunk> = await Bun.file(manifestPath).json();
// Read once, and gone before anything can fail: dist/ is served as is.
await rm(manifestPath);

/** inlineChunks can drop a dynamic entry's source key; fall back to its chunk name. */
function manifestEntry(source: string) {
  const direct = manifest[source];
  if (direct) return direct;
  const name = source
    .split("/")
    .pop()!
    .replace(/\.[^.]+$/, "");
  return Object.values(manifest).find((chunk) => chunk.name === name);
}

/** Preload tags for a route's chunks. Without them the browser learns about
 *  the route only after the entry runs its import(), one round trip late. */
function preloadTags(source: string) {
  const chunk = manifestEntry(source);
  if (!chunk) throw new Error(`${source} is not in the build manifest`);
  const files = [chunk.file, ...(chunk.imports ?? []).map((key) => manifest[key].file)];
  return [
    ...files.map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
    ...(chunk.css ?? []).map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
  ].join("");
}

const ROUTE_SOURCES = new Map([
  ["/", "src/app/routes/landing.tsx"],
  ["/pricing", "src/app/routes/pricing.tsx"],
  ["/qr-code-generator", "src/app/routes/qr-generator.tsx"],
  ["/utm-builder", "src/app/routes/utm-builder.tsx"],
  ["/branded-link-shortener", "src/app/routes/branded-link-shortener.tsx"],
  ["/docs", "src/app/routes/docs.tsx"],
  ["/roadmap", "src/app/routes/roadmap.tsx"],
  ["/changelog", "src/app/routes/changelog.tsx"],
  ["/compare", "src/app/routes/alternatives.tsx"],
  ["/bitly-alternative", "src/app/routes/alternatives.tsx"],
  ["/rebrandly-alternative", "src/app/routes/alternatives.tsx"],
  ["/dub-alternative", "src/app/routes/alternatives.tsx"],
  ["/short-io-alternative", "src/app/routes/alternatives.tsx"],
  ["/google-url-shortener", "src/app/routes/google-url-shortener.tsx"],
  ["/whatsapp-qr-code", "src/app/routes/qr-types.tsx"],
  ["/vcard-qr-code", "src/app/routes/qr-types.tsx"],
  ["/wifi-qr-code", "src/app/routes/qr-types.tsx"],
  ["/qr-code-monkey-alternative", "src/app/routes/alternatives.tsx"],
  ["/tinyurl-alternative", "src/app/routes/alternatives.tsx"],
  ["/flowcode-alternative", "src/app/routes/alternatives.tsx"],
  ["/privacy", "src/app/routes/privacy.tsx"],
  ["/terms", "src/app/routes/terms.tsx"],
  ["/report", "src/app/routes/report.tsx"],
]);

for (const path of PRERENDER_ROUTES) {
  await preparePublicPage(path);
  const markup = await renderApp();
  const source = ROUTE_SOURCES.get(path);
  if (!source) throw new Error(`${path} has no entry in ROUTE_SOURCES`);

  const page = await new HTMLRewriter()
    .on("#root", {
      element(element) {
        element.setAttribute("data-prerendered", path);
        element.setInnerContent(markup, { html: true });
      },
    })
    .on("head", {
      element(head) {
        head.append(preloadTags(source), { html: true });
      },
    })
    .transform(new Response(shell))
    .text();

  const file = path === "/" ? `${dir}/index.html` : `${dir}/_prerendered${path}.txt`;
  await mkdir(path === "/" ? dir : `${dir}/_prerendered`, { recursive: true });
  await Bun.write(file, page);
  console.log(`prerendered ${file}`);
}
