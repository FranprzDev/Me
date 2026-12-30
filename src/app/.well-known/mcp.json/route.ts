import { NextResponse } from "next/server";
import { MCP_CORS_HEADERS } from "@/lib/mcp/http";
import { buildMcpDescriptor } from "@/lib/mcp/cards";

/**
 * Lightweight MCP descriptor: points clients to the /api/mcp endpoint and to
 * the full server card at /.well-known/mcp/server-card.json.
 */
export function GET(request: Request) {
  return NextResponse.json(buildMcpDescriptor(request.url), { headers: MCP_CORS_HEADERS });
}
