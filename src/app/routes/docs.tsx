/** Chapters behind anchors rather than separate pages; split when one more makes the page too long (#133). */
import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { highlight, type LanguageName } from "sugar-high";
import { useSeo } from "../lib/seo";
import { useMarketingScroll } from "../lib/marketing-scroll";
import { useAudience } from "../lib/audience";
import { LandingHeader } from "../components/landing-header";
import { PageHero } from "../components/marketing-kit";
import { WebMcpMarketingTools } from "../components/webmcp-marketing-tools";
import { Footer } from "../ui/footer";
import { MarketingLink } from "../components/marketing-link";
import { Table, Th, Td } from "../ui/misc";
import { McpAgentPromptButton } from "../components/mcp-setup-prompt";
import { CopyButton } from "../ui/copy-button";
import { copyToClipboard } from "../lib/clipboard";
import { useToast } from "../ui/toast";
import { useMcpUrl } from "../lib/mcp-url";
import { RDYRCT_SITE } from "@/shared/site";
import { PLAN_LIMITS } from "@/shared/types";

function CodeBlock({
  children,
  lang = "plaintext",
  mcpUrl,
}: {
  children: string;
  lang?: LanguageName;
  mcpUrl?: "endpoint" | "setup";
}) {
  const toast = useToast();
  const html = highlight(children, { lang });
  return (
    <div className="group relative">
      <pre className="overflow-x-auto rounded-lg bg-surface-2 p-4 font-mono text-xs leading-relaxed">
        {/* eslint-disable-next-line react-doctor/dangerous-html-sink -- our
            own literal string above, run through sugar-high, which produces
            markup rather than text; nothing here is user input. */}
        {mcpUrl ? (
          <code data-mcp-url={mcpUrl}>{children}</code>
        ) : (
          <code dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </pre>
      <div className="absolute top-2 right-2 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
        <CopyButton
          text={children}
          label="Copy code"
          onCopy={(text) => copyToClipboard(text, toast)}
        />
      </div>
    </div>
  );
}

function Chapter({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-border py-10 first:border-t-0 first:pt-0"
    >
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      <div className="flex flex-col gap-4 text-sm">{children}</div>
    </section>
  );
}

const CHAPTERS = [
  { id: "api", label: "REST API" },
  { id: "mcp", label: "MCP server" },
  ...(RDYRCT_SITE ? [{ id: "domains", label: "Custom domains" }] : []),
];

function ChapterNav({ className, pills }: { className?: string; pills?: boolean }) {
  return (
    <nav className={className}>
      {CHAPTERS.map((chapter) =>
        pills ? (
          <MarketingLink
            key={chapter.id}
            to="/docs"
            hash={chapter.id}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted hover:border-accent hover:text-text"
          >
            {chapter.label}
          </MarketingLink>
        ) : (
          <MarketingLink
            key={chapter.id}
            to="/docs"
            hash={chapter.id}
            className="block rounded px-2 py-1 text-sm text-muted hover:bg-surface-2 hover:text-text"
          >
            {chapter.label}
          </MarketingLink>
        ),
      )}
    </nav>
  );
}

interface Tool {
  name: string;
  does: string;
  role: string;
}

const TOOLS: Tool[] = [
  {
    name: "create_link",
    does: "Shorten a URL, optionally with a chosen slug or custom domain",
    role: "member",
  },
  {
    name: "update_link",
    does: "Point an existing link (found by slug or destination) at a new destination or title",
    role: "member",
  },
  { name: "delete_link", does: "Delete a link, found by slug or destination", role: "member" },
  { name: "list_links", does: "Search or list an org's links with click counts", role: "viewer" },
  {
    name: "get_link_stats",
    does: "One link's clicks, countries, referrers and devices",
    role: "viewer",
  },
  {
    name: "get_org_stats",
    does: "Totals, top links, and links with no clicks in 30 days",
    role: "viewer",
  },
  { name: "get_plan_usage", does: "The org's link cap and how much of it is used", role: "viewer" },
  { name: "invite_member", does: "Invite someone to the org by email", role: "admin" },
  {
    name: "generate_qr_code",
    does: "A plain QR code (PNG) for any URL, no org needed",
    role: "none",
  },
];

// main.tsx names this export as a string, for lazyRouteComponent, which
// static analysis can't follow.
// fallow-ignore-next-line unused-export
export function DocsPage() {
  const { authed } = useAudience();
  const endpoint = useMcpUrl();
  useSeo("/docs");
  useMarketingScroll();

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="page-column">
          <WebMcpMarketingTools />
          <LandingHeader authed={authed} />

          <main className="pb-4">
            <PageHero
              title="Developer docs"
              intro="The REST API and the MCP server: how to authenticate, and what each one can do. Both are free on every plan."
            />

            <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
              <ChapterNav pills className="flex flex-wrap gap-2 lg:hidden" />

              <aside className="hidden w-40 shrink-0 lg:block">
                <ChapterNav className="sticky top-20 flex flex-col gap-0.5" />
              </aside>

              <div className="min-w-0 max-w-3xl flex-1">
                <Chapter id="api" title="REST API">
                  <p>
                    Every organization route under{" "}
                    <code className="font-mono">/api/orgs/:orgId</code> answers to an API key the
                    same way it answers to a signed-in browser: create, read, update and delete
                    links, read click analytics, manage domains and members. A key acts as the
                    account that made it, in every organization that account belongs to, with the
                    role it has in each.
                  </p>

                  <h3 className="mt-2 font-bold">Getting a key</h3>
                  <p>
                    While signed in, create one for an organization you own from{" "}
                    <a href="/api-keys" className="text-accent hover:underline">
                      API keys
                    </a>
                    , or directly: <code className="font-mono">POST /api/orgs/:orgId/api-keys</code>{" "}
                    with <code className="font-mono">{`{"name": "..."}`}</code>. The response
                    carries the raw key once.
                  </p>
                  <p>
                    Revoke one with{" "}
                    <code className="font-mono">DELETE /api/orgs/:orgId/api-keys/:keyId</code>. A
                    revoked key's next request gets a 401 at once, wherever it is used.
                  </p>

                  <h3 className="mt-2 font-bold">Authenticating a request</h3>
                  <CodeBlock>{`GET /api/orgs/org_id/links
Authorization: Bearer rdyrct_live_...`}</CodeBlock>
                  <p>
                    The key resolves to your account, so the usual role check applies: reading needs
                    at least <code className="font-mono">viewer</code>, most writes need{" "}
                    <code className="font-mono">member</code>. Plan caps still apply underneath, the
                    same way they do in the app.
                  </p>
                </Chapter>

                <Chapter id="mcp" title="MCP server">
                  <p>
                    A hosted{" "}
                    <a
                      href="https://modelcontextprotocol.io"
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      MCP
                    </a>{" "}
                    endpoint, for an AI chatbot's connectors. It answers to OAuth, which is the way
                    to use it: no key to copy or lose, and every current MCP client supports it.
                  </p>

                  <h3 className="mt-2 font-bold">Endpoint</h3>
                  <CodeBlock mcpUrl="endpoint">{endpoint}</CodeBlock>
                  <p>
                    One address, stateless: nothing to establish before calling a tool, nothing to
                    carry between calls.
                  </p>

                  <h3 className="mt-2 font-bold">OAuth</h3>
                  <p>
                    rdyrct is a full OAuth 2.1 authorization server for this endpoint: point an MCP
                    client at it and it discovers the flow itself from{" "}
                    <code className="font-mono">/.well-known/oauth-protected-resource/api/mcp</code>
                    . Signing in shows a consent screen naming the client and what it's asking for;
                    revoke it any time from the{" "}
                    <a href="/api-keys" className="text-accent hover:underline">
                      API
                    </a>{" "}
                    page's MCP tab.
                  </p>
                  <p>
                    Client identity is a URL (a{" "}
                    <a
                      href="https://better-auth.com/docs/plugins/cimd"
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      Client ID Metadata Document
                    </a>
                    ), not a pre-registered id: current MCP clients handle this automatically. Or
                    tell your agent to set it up for you:
                  </p>
                  <div>
                    <McpAgentPromptButton />
                  </div>

                  <h3 className="mt-2 font-bold">Access requirements</h3>
                  <p>
                    Any rdyrct account works, on any plan. Sign in with OAuth or authenticate with
                    an API key, no region or extra approval needed. A tool call can only see or
                    change what the signed-in account has permission for: reading needs at least a{" "}
                    <code className="font-mono">viewer</code> role on the organization, most writes
                    need <code className="font-mono">member</code>. What a tool can do is capped by
                    the org's plan limits (links, domains, members), the same limits that apply in
                    the app itself.
                  </p>

                  <h3 className="mt-2 font-bold">Tools</h3>
                  <Table>
                    <thead>
                      <tr>
                        <Th>Tool</Th>
                        <Th>Does</Th>
                        <Th>Minimum role</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {TOOLS.map((tool) => (
                        <tr key={tool.name}>
                          <Td className="font-mono">{tool.name}</Td>
                          <Td className="text-muted">{tool.does}</Td>
                          <Td>{tool.role}</Td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                  <p>
                    Every tool but <code className="font-mono">generate_qr_code</code> takes an
                    optional <code className="font-mono">org_id</code>. Left out, it assumes your
                    sole organization, and asks which one you mean if you belong to more than one.
                  </p>

                  <h3 className="mt-2 font-bold">Example prompts</h3>
                  <p>Once connected, an assistant can act on these directly:</p>
                  <ul className="list-disc pl-5 text-muted">
                    <li>"Shorten this URL and tag it 'launch': https://example.com/blog/post"</li>
                    <li>"Make a QR code for our menu page"</li>
                    <li>"How many clicks has my 'launch' link gotten, by country?"</li>
                    <li>"How many links does my plan allow, and how many are left?"</li>
                    <li>"Invite jane@company.com to my org as a member"</li>
                  </ul>

                  <h3 className="mt-2 font-bold">API key (alternative to OAuth)</h3>
                  <p>
                    For a client that takes a static bearer token instead of doing OAuth itself, use
                    an{" "}
                    <a href="/api-keys" className="text-accent hover:underline">
                      API key
                    </a>{" "}
                    the same way the REST API does above:
                  </p>
                  <CodeBlock mcpUrl="setup">{`URL: ${endpoint}
Header: Authorization: Bearer YOUR_API_KEY`}</CodeBlock>
                  <CodeBlock>{`POST /api/mcp
Authorization: Bearer rdyrct_live_...
Content-Type: application/json
Accept: application/json, text/event-stream`}</CodeBlock>
                  <CodeBlock lang="json">{`{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_link",
    "arguments": { "destination": "https://example.com/blog/post" }
  }
}`}</CodeBlock>
                </Chapter>

                {RDYRCT_SITE && (
                  <Chapter id="domains" title="Custom domains">
                    <p>
                      Custom domains come with the paid plans: {PLAN_LIMITS.hobby.domains} on Hobby,{" "}
                      {PLAN_LIMITS.pro.domains} on Pro. The free plan uses the shared domain.
                    </p>
                    <ol className="list-decimal pl-5 text-muted">
                      <li>
                        An owner or admin adds a hostname you own, such as{" "}
                        <code className="font-mono">go.yourbrand.com</code>, on the{" "}
                        <a href="/domains" className="text-accent hover:underline">
                          Domains
                        </a>{" "}
                        page.
                      </li>
                      <li>
                        At the domain's DNS provider, add a CNAME from{" "}
                        <code className="font-mono">go.yourbrand.com</code> to{" "}
                        <code className="font-mono">rdyrct.com</code> (the Domains page shows it
                        too). Nothing to set up in Cloudflare.
                      </li>
                      <li>
                        rdyrct sees the record, usually within minutes, and issues the TLS
                        certificate. Then links on that domain take any slug you choose.
                      </li>
                    </ol>
                    <p>The same steps through the REST API, with an admin's key:</p>
                    <CodeBlock>{`POST /api/orgs/:orgId/domains
{"hostname": "go.yourbrand.com"}

GET /api/orgs/:orgId/domains/:id/records`}</CodeBlock>
                  </Chapter>
                )}
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}
