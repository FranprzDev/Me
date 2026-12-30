import { NextResponse } from "next/server";
import { MCP_CORS_HEADERS } from "@/lib/mcp/http";
import { buildMcpServerCard } from "@/lib/mcp/cards";

/**
 * MCP Server Card: the discovery document for the read-only MCP server at
 * /api/mcp. Identity, version, tools and capabilities come from the same
 * constants the server registers, so the card cannot describe tools or a
 * version the server does not have.
 */
export function GET(request: Request) {
  return NextResponse.json(buildMcpServerCard(request.url), { headers: MCP_CORS_HEADERS });
}
