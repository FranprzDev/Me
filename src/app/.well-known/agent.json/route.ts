import { NextResponse } from "next/server";
import { MCP_CORS_HEADERS } from "@/lib/mcp/http";
import { buildAgentCard } from "@/lib/mcp/cards";

/**
 * Legacy alias of /.well-known/agent-card.json (older A2A clients look for
 * agent.json). Same helper, so both documents cannot drift apart.
 */
export function GET(request: Request) {
  return NextResponse.json(buildAgentCard(request.url), { headers: MCP_CORS_HEADERS });
}
