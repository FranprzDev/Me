import { DISCOVERY_PATHS, MCP_ENDPOINT_PATH } from "@/lib/discovery";
import { MCP_PROTOCOL_VERSION, MCP_SERVER_INFO, MCP_TOOLS, MCP_TOOL_SUMMARIES, McpTool } from "@/lib/mcp/tools";

/**
 * Discovery cards for the portfolio's read-only MCP server. Built from the
 * same constants the server registers (src/lib/mcp/tools.ts), so names,
 * version, protocol revision and tool list cannot drift from what /api/mcp
 * answers.
 */

const SERVER_DESCRIPTION =
  "Read-only MCP server (Streamable HTTP) with Francisco Perez's public portfolio data: profile, experience, CV (every published version, one per kind of role, with PDF links), projects and contact. No LLM, no authentication.";

/** Short one-line description for the MCP server card. */
const SERVER_CARD_DESCRIPTION =
  "Read-only MCP server with Francisco Perez's portfolio: profile, experience, CV, projects and contact.";

const SERVER_TITLE = "Francisco Perez Portfolio";

function absolute(origin: string, path: string) {
  return new URL(path, origin).toString();
}

/**
 * A2A discovery card served at /.well-known/agent-card.json and its legacy
 * alias /.well-known/agent.json. The portfolio's agent interface is the
 * read-only MCP server (Streamable HTTP) at /api/mcp; the card points agents
 * to it, to the how-to-connect page and to llms.txt.
 */
export function buildAgentCard(origin: string) {
  const endpoint = absolute(origin, MCP_ENDPOINT_PATH);
  return {
    protocolVersion: "0.3.0",
    name: SERVER_TITLE,
    description: SERVER_DESCRIPTION,
    url: endpoint,
    preferredTransport: "MCP",
    documentationUrl: absolute(origin, "/for-agents"),
    version: "2.0.0",
    capabilities: { streaming: false },
    defaultInputModes: ["application/json"],
    defaultOutputModes: ["application/json"],
    mcp: {
      endpoint,
      transport: "streamable-http",
      protocolVersion: MCP_PROTOCOL_VERSION,
      serverInfo: MCP_SERVER_INFO,
      tools: MCP_TOOLS,
      authentication: "none",
      llmsTxt: absolute(origin, DISCOVERY_PATHS.llmsTxt),
    },
    skills: [
      {
        id: "portfolio-mcp",
        name: "Portfolio MCP tools",
        description: `Tools: ${MCP_TOOLS.join(", ")}. Call ${McpTool.ListCvVersions} to pick the CV version that fits a role, then ${McpTool.GetCv} with that version for its content and PDF.`,
        tags: ["mcp", "hiring", "cv", "software development", "AI engineering", "Tucumán"],
        examples: [
          `tools/call ${McpTool.GetExperience}`,
          `tools/call ${McpTool.ListCvVersions}`,
          `tools/call ${McpTool.GetCv} {"version":"<id from ${McpTool.ListCvVersions}>"}`,
          `tools/call ${McpTool.GetProject} {"slug":"hackathons"}`,
        ],
        inputModes: ["application/json"],
        outputModes: ["application/json"],
      },
    ],
  };
}

/**
 * MCP Server Card (SEP-2127 draft shape: $schema, name, version, description,
 * remotes) plus the runtime facts the server actually has: capabilities
 * registered on initialize (tools with listChanged: false; no resources or
 * prompts), every registered tool, the transport and the protocol revision.
 */
export function buildMcpServerCard(origin: string) {
  const endpoint = absolute(origin, MCP_ENDPOINT_PATH);
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: MCP_SERVER_INFO.name,
    title: SERVER_TITLE,
    version: MCP_SERVER_INFO.version,
    description: SERVER_CARD_DESCRIPTION,
    websiteUrl: absolute(origin, "/"),
    remotes: [
      {
        type: "streamable-http",
        url: endpoint,
        supportedProtocolVersions: [MCP_PROTOCOL_VERSION],
      },
    ],
    protocolVersion: MCP_PROTOCOL_VERSION,
    transport: "streamable-http",
    endpoint,
    authentication: "none",
    capabilities: { tools: { listChanged: false } },
    tools: MCP_TOOLS.map((name) => ({ name, description: MCP_TOOL_SUMMARIES[name] })),
    resources: [],
    prompts: [],
    documentationUrl: absolute(origin, "/for-agents"),
    agentCard: absolute(origin, DISCOVERY_PATHS.agentCard),
  };
}

/** Lightweight descriptor at /.well-known/mcp.json: where the server and its card live. */
export function buildMcpDescriptor(origin: string) {
  return {
    name: MCP_SERVER_INFO.name,
    title: SERVER_TITLE,
    description: SERVER_CARD_DESCRIPTION,
    version: MCP_SERVER_INFO.version,
    protocolVersion: MCP_PROTOCOL_VERSION,
    transport: "streamable-http",
    endpoint: absolute(origin, MCP_ENDPOINT_PATH),
    serverCard: absolute(origin, DISCOVERY_PATHS.mcpServerCard),
    agentCard: absolute(origin, DISCOVERY_PATHS.agentCard),
    llmsTxt: absolute(origin, DISCOVERY_PATHS.llmsTxt),
    authentication: "none",
  };
}
