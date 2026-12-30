import { NextResponse } from "next/server";
import { MCP_CORS_HEADERS } from "@/lib/mcp/http";
import { buildAgentCard } from "@/lib/mcp/cards";

/**
 * Discovery card. The portfolio's agent interface is a read-only MCP server
 * (Streamable HTTP) at /api/mcp; this card points agents to it, to the
 * how-to-connect page and to llms.txt. The legacy alias
 * /.well-known/agent.json serves the same document.
 */
export function GET(request: Request) {
  return NextResponse.json(buildAgentCard(request.url), { headers: MCP_CORS_HEADERS });
}
