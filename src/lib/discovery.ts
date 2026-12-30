/**
 * Machine-readable discovery surface: the paths of the agent card, the MCP
 * server card and its descriptor, llms.txt, the markdown home, and the HTTP
 * `Link` header that advertises them (RFC 8288).
 *
 * Kept free of imports so `next.config.ts` can import it directly and every
 * route, the config header and the tests read the same paths.
 */
export const MCP_ENDPOINT_PATH = "/api/mcp";

export const DISCOVERY_PATHS = {
  agentCard: "/.well-known/agent-card.json",
  agentCardAlias: "/.well-known/agent.json",
  mcpServerCard: "/.well-known/mcp/server-card.json",
  mcpDescriptor: "/.well-known/mcp.json",
  llmsTxt: "/llms.txt",
  indexMarkdown: "/index.md",
} as const;

/** A link relation announced through the HTTP `Link` response header. */
export interface DiscoveryLink {
  href: string;
  rel: string;
  type?: string;
}

/** Link relations announced on the HTML pages through the `Link` response header. */
export const DISCOVERY_LINKS: DiscoveryLink[] = [
  { href: DISCOVERY_PATHS.agentCard, rel: "agent-card", type: "application/json" },
  { href: DISCOVERY_PATHS.mcpServerCard, rel: "mcp-server-card", type: "application/json" },
  { href: DISCOVERY_PATHS.llmsTxt, rel: "llms-txt", type: "text/plain" },
  { href: DISCOVERY_PATHS.indexMarkdown, rel: "alternate", type: "text/markdown" },
  { href: MCP_ENDPOINT_PATH, rel: "mcp-server" },
];

/** The `Link` header value, e.g. `</.well-known/agent-card.json>; rel="agent-card"; type="application/json", …`. */
export const DISCOVERY_LINK_HEADER = DISCOVERY_LINKS.map(
  ({ href, rel, type }) => `<${href}>; rel="${rel}"${type ? `; type="${type}"` : ""}`
).join(", ");

/** Human-facing pages that announce the discovery links in their response headers. */
export const DISCOVERY_PAGES = ["/", "/me", "/for-agents", "/notes"] as const;
