/** Shared so the Worker's HTML and the SPA's client-side navigation never drift. */
export interface PageMeta {
  title: string;
  description: string;
  markdown?: string;
}

export const PRERENDERED_PUBLIC_PATHS = new Set<string>([
  "/",
  "/pricing",
  "/qr-code-generator",
  "/utm-builder",
  "/branded-link-shortener",
  "/docs",
  "/roadmap",
  "/changelog",
  "/compare",
  "/bitly-alternative",
  "/rebrandly-alternative",
  "/dub-alternative",
  "/short-io-alternative",
  "/google-url-shortener",
  "/whatsapp-qr-code",
  "/vcard-qr-code",
  "/wifi-qr-code",
  "/qr-code-monkey-alternative",
  "/tinyurl-alternative",
  "/flowcode-alternative",
  "/privacy",
  "/terms",
  "/report",
]);

/** The client hook restores this on leaving a public page: "what the document arrived with" is wrong
 * for a visitor who arrived on the public page itself. */
export const DEFAULT_PAGE_META: PageMeta = {
  title: "rdyrct - URL shortener and QR code generator",
  description:
    "URL shortener and QR code generator for teams: branded short links on your own domain, custom QR codes, and privacy-friendly click analytics.",
};

export const PUBLIC_PAGE_META = {
  "/": {
    title: "rdyrct - URL shortener and QR code generator",
    description:
      "URL shortener and QR code generator for teams: branded short links on your own domain, custom QR codes, and privacy-friendly click analytics.",
    markdown: `# rdyrct

rdyrct is a URL shortener and QR code generator for teams. Create short links on a domain people recognise, make branded QR codes, and see privacy-friendly click analytics.

## What you can do

- Shorten a link without an account, then sign up to manage it.
- Use a custom domain for links whose slug you choose.
- Make QR codes with a logo, colors, rounded dots, and PNG or SVG downloads.
- See click country, referrer, device type, and time. rdyrct never stores an IP address.

## Getting started

[Create a free account](/signup) or [compare plans](/pricing). You can also [self-host rdyrct on Cloudflare](https://github.com/baronunread/rdyrct).`,
  },
  "/qr-code-generator": {
    title: "QR code generator with logo - PNG and SVG, no account",
    description:
      "Make a custom QR code for free: your logo, your colors, rounded dots, and a PNG or SVG download. No sign-up, no watermark, and the code is made in your browser.",
    markdown: `# QR code generator

Make a QR code for a link or any text. Add your logo, choose colors and dot styles, then download a PNG or SVG. This QR code generator works in your browser, with no account or watermark.

## How to make a QR code

1. Enter a link or text in the generator.
2. Choose a dot style and colors, then add an optional logo.
3. Download the finished code as a PNG or SVG.

## PNG and SVG downloads

PNG is a fixed-size image for websites, documents, email, and slides. SVG is a vector file that stays sharp when a printer scales it for a poster or package. Open the downloaded file at its intended size and scan it with a phone before printing a large batch.

## Static QR codes and tracking

This generator makes static QR codes: the link or text is stored in the pattern itself. The code does not expire and has no scan limit, but changing its destination means making a new code. To measure scans or change where a code leads later, make a QR code for a short link you manage. The short link can count visits while the QR code stays the same.

The QR code and optional logo are processed in your browser. rdyrct does not receive or store the value you enter or the logo you choose.

[Open the QR code generator](/qr-code-generator)`,
  },
  "/wifi-qr-code": {
    title: "WiFi QR code generator - share your WiFi password, free",
    description:
      "Make a WiFi QR code that joins your network when a guest scans it: name, password and security, plus your logo. Free, no account, made in your browser.",
    markdown: `# WiFi QR code generator

Make a QR code that joins your WiFi network when a guest points a phone camera at it. Enter the network name, the password and the kind of security (WPA, WEP or none), then download a PNG or SVG. No account, and the password never leaves your browser.

The code holds a line such as \`WIFI:T:WPA;S:Cafe guests;P:password;;\`, which iPhone and Android cameras read and offer to join. Change the password and you need a new code.

[Open the WiFi QR code generator](/wifi-qr-code)`,
  },
  "/vcard-qr-code": {
    title: "vCard QR code generator - QR code for business cards, free",
    description:
      "Put your contact details in a vCard QR code for a business card or badge: one scan saves you to a phone's contacts. Free, no account, PNG or SVG.",
    markdown: `# vCard QR code generator for business cards

Put your name, phone, email, company and website in a QR code. One scan offers to save you as a contact on iPhone and Android. The code holds a vCard 3.0 and is made in your browser. No account, no watermark, no expiry.

[Open the vCard QR code generator](/vcard-qr-code)`,
  },
  "/whatsapp-qr-code": {
    title: "WhatsApp QR code generator - open a chat with one scan",
    description:
      "Make a WhatsApp QR code that opens a chat with your number, with a message already typed. Free, no account, your logo and colors, PNG or SVG download.",
    markdown: `# WhatsApp QR code generator

Make a QR code that opens a WhatsApp chat with your number, with an optional message already typed. The code holds a wa.me link, so the person scanning does not need your number saved. Free, no account.

To count scans or change the number later, make a short link to the wa.me address in rdyrct and a QR code for that.

[Open the WhatsApp QR code generator](/whatsapp-qr-code)`,
  },
  "/google-url-shortener": {
    title: "Google URL shortener (goo.gl) shut down: what to use now",
    description:
      "What happened to goo.gl: Google stopped new links in 2018 and turned off unused ones on August 25, 2025. Which links still work, and how to move yours.",
    markdown: `# Google URL shortener (goo.gl): what happened, and what to use now

You cannot make goo.gl links any more: Google stopped taking new ones in 2018. On August 1, 2025 it said links still in use would keep working, and only links with no activity in late 2024, which had shown the notice "This link will no longer work in the near future", would stop. Those stopped on August 25, 2025. Links Google's own apps make, such as Maps shares, keep working.

## Move your links

1. Open each goo.gl link and note where it goes.
2. Make a new short link to the same place in rdyrct, on your own domain from $4 a month.
3. Replace the old link on your site, profiles and documents. Make a QR code for anything printed.
4. Watch the clicks by country, referrer and device.

Sources: [Google, August 1, 2025](https://blog.google/technology/developers/googl-link-shortening-update/), [Google for Developers, July 18, 2024](https://developers.googleblog.com/en/google-url-shortener-links-will-no-longer-be-available/).

[Sign up free](/signup)`,
  },
  "/branded-link-shortener": {
    title: "Custom URL shortener - branded short links on your own domain",
    description:
      "A custom URL shortener for your own domain: branded short links with words you choose, TLS included, QR codes and click analytics. Free plan, paid from $4.",
    markdown: `# Custom URL shortener

Put short links on your own domain, such as go.yourcompany.com/spring, instead of a generic shortener's. People see who sent the link before they tap it.

## Set up in three steps

Custom domains come with the paid plans: 1 on Hobby ($4 a month), 5 on Pro ($9 a month). The free plan uses our shared domain. An owner or admin adds the domain.

1. On the Domains page in rdyrct, add a hostname you own, such as go.yourcompany.com. rdyrct shows the record to add.
2. At your DNS provider, add a CNAME from go.yourcompany.com to rdyrct.com. We see it, usually within minutes, and issue a TLS certificate.
3. Make links with words you choose. Each gets a QR code and click analytics by country, referrer and device.

## What it costs

- Free: rdyrct's shared domain with random slugs. No custom domain.
- Hobby, $4 a month: 1 custom domain, slugs you choose, 500 links.
- Pro, $9 a month: 5 custom domains, 3,000 links, 25 members.

Moving from Bitly, Rebrandly, Short.io or Dub? Import your links and keep the same short URLs on your own domain. Links printed on the old service's own domain, like bit.ly, stay with it.

[See rdyrct and Rebrandly compared](/rebrandly-alternative) or [sign up free](/signup).`,
  },
  "/utm-builder": {
    title: "UTM builder and generator for Google Analytics, free",
    description:
      "A free UTM generator and campaign URL builder for Google Analytics: tag one link or hundreds at once, save your tags as templates, download a CSV. No sign-up.",
    markdown: `# UTM builder

A UTM builder and campaign URL builder: add UTM parameters to a link so Google Analytics and other tools can tell which campaign sent each visitor. Fill in the fields, copy the tagged link, or shorten it. No account needed.

## Many links at once

Choose Many links, paste one address per line and pick the channels (Newsletter, LinkedIn, Google Ads and others). The builder makes one tagged link for every address and channel, up to 500 at once. Copy them all, or download a CSV with each tag in its own column.

## Templates

Save the tags you reuse, such as your weekly newsletter, as a template. One click fills all five fields again. Templates stay in your browser.

## The parameters

- \`utm_source\`: where the visitor came from, such as google or newsletter. Google Analytics 4 shows it as Session source.
- \`utm_medium\`: the kind of channel, such as email, social, cpc, banner or qr. Session medium.
- \`utm_campaign\`: the campaign name, so every link in one campaign reports together. Session campaign.
- \`utm_term\`: the paid keyword. Most links leave it out. Session manual term.
- \`utm_content\`: which link of several in one place was clicked. Session manual ad content.
- \`utm_id\`: a campaign ID, matching data you upload to Google Analytics. Session campaign ID. Add it by hand.

Google advises always using source, medium and campaign. A missing one shows as (not set).

## Keep one spelling per value

UTM values are case sensitive. "Spring-Sale" and "spring-sale" show up as two campaigns. Use lowercase with one separator everywhere; the builder warns when a value strays from it.

## Common mistakes

- Tagging links between your own pages. Tag only links that bring people to your site.
- Mixing upper and lower case in one value.
- Leaving out source, medium or campaign.
- Putting personal data, such as an email address, in a tag.

The link is built in your browser. Nothing you type is sent anywhere unless you shorten it.

[Open the UTM builder](/utm-builder)`,
  },
  "/pricing": {
    title: "URL shortener and QR code generator pricing - rdyrct",
    description:
      "Free, Hobby and Pro plans for rdyrct: short links, custom domains, branded QR codes and click analytics. Start free, or self-host on your Cloudflare account.",
    markdown: `# rdyrct pricing

rdyrct is an organization-based link shortener and QR code generator that runs entirely on Cloudflare.

## Free: $0/month

- 30 links
- 3 team members
- 7-day click analytics
- 5,000 clicks counted a month
- Plain QR codes
- Random slugs on the shared domain
- 1 organization

[Sign up free](/signup)

## Hobby: $4/month

- 500 links
- 5 team members
- 30-day click analytics
- 50,000 clicks counted a month
- QR codes with a logo, colors, and dot styles
- 1 custom domain, with any slug you choose
- 1 organization

[Start Hobby](/signup?next=%2Fbilling%3Fplan%3Dhobby)

## Pro: $9/month

- 3,000 links
- 25 team members
- 365-day click analytics
- 500,000 clicks counted a month
- QR codes with a logo, colors, and dot styles
- 5 custom domains, with any slug you choose
- 1 organization
- Direct email support

[Start Pro](/signup?next=%2Fbilling%3Fplan%3Dpro)

## Enterprise

Several organizations, custom limits and higher caps, set up by hand. Email [support@mail.rdyrct.com](mailto:support@mail.rdyrct.com?subject=Enterprise).

## Self-hosting

rdyrct is MIT licensed. Deploy it to your own Cloudflare account and set your own plan. There are no plan limits and no direct email support, for the cost of your own Cloudflare bill.

[Read the deploy guide](https://github.com/baronunread/rdyrct)

## Notes

- Billing is per user, not per organization. An organization's limits come from its owner's plan.
- Slugs on the shared domain are always random. Choosing a slug needs a custom domain.
- Clicks are counted per organization per calendar month (UTC). Past the plan's count, links keep redirecting; only that month's later clicks go unrecorded.
- Click analytics never store an IP address.`,
  },
  "/docs": {
    title: "rdyrct developer docs - REST API and MCP server",
    description:
      "How to authenticate against the rdyrct REST API and its hosted MCP server: getting an API key, the endpoints, and the full MCP tool list. Free on every plan.",
    markdown: `# rdyrct developer docs

The REST API answers to an API key. The MCP server answers to OAuth (recommended) or the same key. Both are free on every plan.

## REST API

Every organization route under \`/api/orgs/:orgId\` answers to a key the same way it answers to a signed-in browser: create, read, update and delete links, read click analytics, manage domains and members. A key acts as the account that made it, in every organization that account belongs to, with the role it has in each.

**Getting a key**: while signed in, create one for an organization you own from [API keys](/api-keys), or directly: \`POST /api/orgs/:orgId/api-keys\` with \`{"name": "..."}\`. The response carries the raw key once.

**Revoking one**: \`DELETE /api/orgs/:orgId/api-keys/:keyId\`, or from the same page. Takes effect at once.

\`\`\`
GET /api/orgs/org_id/links
Authorization: Bearer rdyrct_live_...
\`\`\`

## MCP server

A hosted [MCP](https://modelcontextprotocol.io) endpoint at \`{{MCP_URL}}\`, stateless, for an AI chatbot's connectors.

**OAuth (recommended)**: rdyrct is a full OAuth 2.1 authorization server for this endpoint. Point an MCP client at the URL above and it discovers the flow itself from \`/.well-known/oauth-protected-resource/api/mcp\`, no key to copy or lose. Revoke a connection any time from [API keys](/api-keys)' MCP tab.

**API key**: the same key as the REST API works too, with the same header.

Tools: \`create_link\`, \`update_link\`, \`delete_link\`, \`list_links\`, \`get_link_stats\`, \`get_org_stats\`, \`get_plan_usage\`, \`invite_member\`, \`generate_qr_code\`. Every tool but the last takes an optional \`org_id\`, and assumes your sole organization when it is left out.

\`\`\`
POST /api/mcp
Authorization: Bearer rdyrct_live_...
Content-Type: application/json
Accept: application/json, text/event-stream

{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_link",
    "arguments": { "destination": "https://example.com/blog/post" }
  }
}
\`\`\`

## Custom domains

On rdyrct.com, custom domains come with the paid plans: 1 on Hobby, 5 on Pro. The free plan uses the shared domain.

1. An owner or admin adds a hostname you own, such as go.yourbrand.com, on the [Domains](/domains) page.
2. At the domain's DNS provider, add a CNAME from go.yourbrand.com to rdyrct.com (the Domains page shows it too). Nothing to set up in Cloudflare.
3. rdyrct sees the record, usually within minutes, and issues the TLS certificate. Then links on that domain take any slug you choose.

Through the REST API: \`POST /api/orgs/:orgId/domains\` with \`{"hostname": "go.yourbrand.com"}\`, then \`GET /api/orgs/:orgId/domains/:id/records\` for the record to add.`,
  },
  "/changelog": {
    title: "rdyrct changelog - what changed in each release",
    description:
      "What changed in each release of rdyrct, the open-source URL shortener and QR code generator: new features, fixes, and what an upgrade means for self-hosters.",
    markdown: `# rdyrct changelog

What changed in each release. Work started in July 2026, and 1.0.0 shipped on 9 October 2026. The full text is [CHANGELOG.md](https://github.com/baronunread/rdyrct/blob/main/CHANGELOG.md) in the repository, and every change is a [merged pull request](https://github.com/baronunread/rdyrct/pulls?q=is%3Apr+is%3Amerged).

## Since 1.2.0 (2026-12-07)

Live on rdyrct.com. Short links on the shared domain are never reused, the UTM builder tags many links at once, a Flowcode comparison page, and fuller MCP tool descriptions.

## 1.2.0 (2026-11-09)

A new app on every screen, a setup flow that gets a new account to its first link, domain and team, and email that only goes to people who said yes. Each plan counts a set number of clicks a month while its links keep redirecting.

## 1.1.0 (2026-10-23)

Bring your links from Bitly, Short.io, Rebrandly or Dub with their short URLs unchanged. Your own copy now takes one command or one button, and API calls take about half as long.

## 1.0.0 (2026-10-09)

First stable release. rdyrct now runs on your own Cloudflare account with only two secrets.`,
  },
  "/compare": {
    title: "Compare rdyrct with Bitly, Rebrandly, Dub, Short.io and TinyURL",
    description:
      "How rdyrct compares with Bitly, Rebrandly, Dub, Short.io and TinyURL on price, custom domains, link limits and analytics, and when each is the better pick.",
    markdown: `# Compare rdyrct with other link shorteners

- [rdyrct vs Bitly](/bitly-alternative)
- [rdyrct vs Rebrandly](/rebrandly-alternative)
- [rdyrct vs Dub](/dub-alternative)
- [rdyrct vs Short.io](/short-io-alternative)
- [rdyrct vs TinyURL](/tinyurl-alternative)
- [rdyrct vs QR Code Monkey, QR.io and QR Code Generator Pro](/qr-code-monkey-alternative)
- [rdyrct vs Flowcode](/flowcode-alternative)

Each page compares price, custom domains, link limits and analytics history, and says where the other tool is the better choice.`,
  },
  "/bitly-alternative": {
    title: "Bitly alternative: rdyrct vs Bitly pricing and limits",
    description:
      "rdyrct against Bitly: what each costs with a custom domain, the link and analytics limits, and when Bitly is still the better choice. Free plan, no card.",
    markdown: `# Bitly alternative: rdyrct vs Bitly

Bitly's first plan with a custom domain is Growth at $29 a month on annual billing. rdyrct includes one from $4 a month. If you need an enterprise contract, Bitly is the safer pick.

Every rdyrct plan includes 1 organization; several is Enterprise.

[Compare in full](/bitly-alternative) or [see rdyrct pricing](/pricing).`,
  },
  "/rebrandly-alternative": {
    title: "Rebrandly alternative: rdyrct vs Rebrandly pricing, limits",
    description:
      "rdyrct against Rebrandly: plan prices, custom domains, link and QR limits, and the one thing Rebrandly's free plan gives that ours does not. Start free.",
    markdown: `# Rebrandly alternative: rdyrct vs Rebrandly

Rebrandly's free plan includes a custom domain and rdyrct's does not. Past the free plans, rdyrct costs less: a custom domain from $4 a month.

Every rdyrct plan includes 1 organization; several is Enterprise.

[Compare in full](/rebrandly-alternative) or [see rdyrct pricing](/pricing).`,
  },
  "/dub-alternative": {
    title: "Dub alternative: rdyrct vs Dub pricing and limits",
    description:
      "rdyrct against Dub: plan prices, custom domains, link and event limits, and when Dub's volume is worth $90 a month. Start free, no card.",
    markdown: `# Dub alternative: rdyrct vs Dub

Dub's pricing page lists no free plan, and its plans start at $90 a month. rdyrct includes a custom domain from $4 a month. If you create thousands of links a month, Dub is built for that.

Every rdyrct plan includes 1 organization; several is Enterprise.

[Compare in full](/dub-alternative) or [see rdyrct pricing](/pricing).`,
  },
  "/short-io-alternative": {
    title: "Short.io alternative: rdyrct vs Short.io pricing and limits",
    description:
      "rdyrct against Short.io: plans, custom domains, link and click limits, and where Short.io's bigger free plan wins. We never store a visitor's IP address.",
    markdown: `# Short.io alternative: rdyrct vs Short.io

Short.io beats rdyrct on price and free-plan size. rdyrct is the better pick when click analytics must never store an IP address, or when you want to host the code yourself.

Every rdyrct plan includes 1 organization; several is Enterprise.

[Compare in full](/short-io-alternative) or [see rdyrct pricing](/pricing).`,
  },
  "/qr-code-monkey-alternative": {
    title: "QR Code Monkey alternative: rdyrct vs QR.io and QR Code Generator Pro",
    description:
      "QR Code Monkey, QR.io and QR Code Generator Pro against rdyrct: prices, downloads, logo codes, and what it costs to count scans. Free generator, no account.",
    markdown: `# QR Code Monkey alternative

For a static code with your logo, QR Code Monkey and rdyrct's [QR code generator](/qr-code-generator) are both free and need no account. rdyrct's has no ads and sends nothing you type to a server. To count scans or change a code after printing, QR.io charges $39.99 a month ($350 a year) for its one plan, and QR Code Generator Pro has a 14-day trial, then 2 to 250 dynamic codes by plan. rdyrct does it with a short link, free for 30 links, with logo codes from $4 a month.

[Compare in full](/qr-code-monkey-alternative) or [see rdyrct pricing](/pricing).`,
  },
  "/flowcode-alternative": {
    title: "Flowcode alternative: rdyrct vs Flowcode pricing and limits",
    description:
      "rdyrct against Flowcode: what each costs for QR codes, code and scan limits, and when Flowcode's landing pages and enterprise features are worth it. Start free.",
    markdown: `# Flowcode alternative: rdyrct vs Flowcode

Flowcode's free plan holds 2 codes, and its first paid plan, Pro Plus, is $25 a month billed annually for 50 codes. rdyrct's free plan holds 30 links, each with a QR code, and a custom domain starts at $4 a month. If you need landing pages, CRM integrations or an enterprise team, Flowcode is built for that.

[Compare in full](/flowcode-alternative) or [see rdyrct pricing](/pricing).`,
  },
  "/tinyurl-alternative": {
    title: "TinyURL alternative: rdyrct vs TinyURL pricing and limits",
    description:
      "rdyrct against TinyURL: what a branded domain costs at each, link and click limits, and when TinyURL's free tool is all you need. Start free, no card.",
    markdown: `# TinyURL alternative: rdyrct vs TinyURL

TinyURL shortens a link for free, with no account. Its branded domains and analytics start on Pro at $9 a month, with 125 new links a month. rdyrct includes a custom domain and 30 days of click analytics from $4 a month.

[Compare in full](/tinyurl-alternative) or [see rdyrct pricing](/pricing).`,
  },
  "/roadmap": {
    title: "URL shortener roadmap - what rdyrct is building next",
    description:
      "What rdyrct is building next, what comes later, and what already works. Every planned item is an open GitHub issue you can read, comment on, or patch.",
    markdown: undefined,
  },
  "/signup": {
    title: "Sign up - rdyrct URL shortener and QR codes",
    description:
      "Create a free rdyrct account: short links with click analytics, QR codes, and UTM tracking for your team. No card required.",
    markdown: undefined,
  },
  "/report": {
    title: "Report a short link - rdyrct",
    description:
      "Report an rdyrct short link used for phishing, malware or spam. We review every report and stop links that break our terms. Your email is optional.",
    markdown: undefined,
  },
  "/login": {
    title: "Log in - rdyrct",
    description: "Log in to your rdyrct account to manage short links, QR codes and analytics.",
    markdown: undefined,
  },
  "/privacy": {
    title: "Privacy policy - rdyrct never stores your IP address",
    description:
      "What rdyrct stores and what it does not: click analytics keep country, referrer, device and time, never an IP address or a precise location.",
    markdown: `# Privacy policy

This policy explains what rdyrct collects, why, the legal basis for it, and how you can exercise your rights. Last updated 6 November 2026.

## Data controller

Andrea Bruno (Viale Gabriele D'Annunzio 23, 34138 Trieste (TS), Italy; P.IVA 01457780326) is the data controller for rdyrct. For a privacy request or question, email [support@mail.rdyrct.com](mailto:support@mail.rdyrct.com).

## Data we collect

We collect your account email address and name, plus the organizations, links, domains, and settings you create. If you sign in with Google, Google tells us your email address and name. We store a profile picture or QR logo you upload, and which AI assistants or API keys you connected and when they were last used. A file you import from another link shortener is read in your browser; only its links reach us. Click analytics keep only an approximate country, referrer host, device type, and timestamp. We do not store an IP address, precise location, or data that enables cross-site tracking. If you report a link, we store the address you report, your reason and note, and the email you choose to give.

If you accept analytics, PostHog records product events tied to your account. It does not autocapture what you type or replay your screen. Until you answer the banner, a few steps on the current page are held in browser memory: accepting sends them, rejecting discards them. Sentry receives technical error reports with the error, browser, and page path, after query strings are removed. If you choose to get product news or offers by email, we record which lists you joined, when, and where you said so.

On rdyrct.com, a page-view counter we run ourselves (Plausible) counts visits: the page, the site you came from, your browser, device type, and country. It sets no cookie and keeps no IP address. The footer of our homepage shows badges from Fazier, PeerPush, Launchstag and Better Launch that your browser loads from their sites, which tells them your IP address and browser.

## Why we process it

We process account and organization data to provide the service, send transactional email, and provide click analytics. The session cookie is necessary to sign you in. We count page visits with our own cookieless counter to know which pages people read. PostHog runs only with your consent, which you can withdraw at any time from Cookie settings. We ask again after six months. We process technical error reports to keep the service secure and reliable. We check where links point against Google's list of unsafe sites to keep phishing and malware off the service. When you sign up, reset a password, shorten a link from the home page, build a UTM link, or report a link, Cloudflare Turnstile reads signals from your browser and connection to check that a person, not a script, sent the form, to keep automated sign-ups and abuse off the service. We send product news and offers only to people who asked for them; every such email has a link that unsubscribes you at once, and Settings turns each list on or off.

## Cookies

rdyrct sets a necessary session cookie. If you accept analytics, PostHog also sets a cookie. Local storage keeps your banner answer, your theme, the organization you last opened, your account details for a fast reload (cleared on sign-out), your setup progress, and whether the home page already showed you a discount; none of it is sent anywhere. We do not use advertising cookies.

## Sub-processors

We use Cloudflare for hosting, storage, and the Turnstile check on forms, Resend for account email (and product news or offers if you asked for them), Polar for billing, PostHog EU for product analytics, Sentry for error monitoring, and Google for sign-in with Google and Web Risk link checks. Google receives the destination address of a link when the link is created or edited, when we check it again each week, and when its traffic jumps, and checks it against Google's list of unsafe sites. It receives nothing about you or the people who click the link.

## Retention and rights

We retain account and organization data while your account is active, and click analytics for 400 days. You can access, correct, export, or erase your data, object to or restrict processing, withdraw consent, or delete your account in Settings. If you are in the EU, you may complain to the Italian data protection authority.

For help, email [support@mail.rdyrct.com](mailto:support@mail.rdyrct.com).`,
  },
  "/terms": {
    title: "Terms of service - rdyrct URL shortener and QR codes",
    description:
      "The rules for using rdyrct: acceptable use for links and QR codes, account and organization responsibilities, billing via Polar, and the self-host license.",
    markdown: `# Terms of service

These terms govern your use of rdyrct. By creating an account or using the service, you agree to them. Last updated 6 November 2026.

## Acceptance and acceptable use

Use rdyrct only if you agree to these terms. Do not create links that are illegal, malicious, used for phishing, malware distribution, spam, or other abuse, or that imitate another brand to collect payments or credentials. We may pause or disable a link or account that breaks this rule, block a destination host, and suspend the organizations of a banned account, deleting them 90 days later unless we lift the ban. A pause is not a verdict: we tell the owner why and restore the links if we were wrong.

## Reporting abuse and appeals

Report a link with the [report form](/report). A report alone never suspends a link. On the free plan it shows visitors a warning first, and the link keeps working. To appeal a pause or suspension, email [support@mail.rdyrct.com](mailto:support@mail.rdyrct.com) with the name of your organization and what the link is for.

## Accounts and organizations

You must keep your account secure and are responsible for activity under organizations you own or administer. Organization owners are responsible for their members.

## Plans and billing

Polar is rdyrct's merchant of record for paid plans. Subscriptions renew until you cancel them, and you can manage them in Billing. rdyrct is MIT licensed and can be self-hosted from the [public repository](https://github.com/baronunread/rdyrct). Hosted-service terms do not apply to a self-hosted installation.

Links keep redirecting however many clicks they get. Each plan records a set number of clicks a month for each organization (5,000 on Free, 50,000 on Hobby, 500,000 on Pro). Past that, the rest of that month's clicks are not recorded for analytics; the links themselves keep working.

Every plan includes one organization; higher limits are available by arrangement. Moving to a smaller plan deletes nothing: what no longer fits becomes read-only, and custom domains over the limit keep working for 30 days. Discount codes apply at checkout, on the terms shown with the code. Polar handles refunds and your right to withdraw under its buyer terms.

## Service, termination, and law

rdyrct is provided as is and as available, without warranties. You may stop using it and delete your account at any time. We may suspend or terminate accounts that break these terms. Italian law governs these terms, without limiting mandatory consumer rights in your country.

## Changes and contact

We may update these terms. Continuing to use rdyrct after a change takes effect accepts the revised terms. Email [support@mail.rdyrct.com](mailto:support@mail.rdyrct.com) with questions.`,
  },
} satisfies Record<string, PageMeta>;
