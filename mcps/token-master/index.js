const { Server } = require("@modelcontextprotocol/sdk/server");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types");
const fs = require("fs");
const path = require("path");

const server = new Server({
  name: "token-master-v2",
  version: "2.0.0",
}, {
  capabilities: { tools: {} },
});

// Advanced filtering: Removes code blocks, large data structures, and boilerplate
const superFilter = (content, ext) => {
  let filtered = content;
  
  // Generic: Remove comments
  filtered = filtered.replace(/\/\*[\s\S]*?\*\/|([^:]|^)\/\/.*$/gm, "");
  
  // Language specific logic
  if (['js', 'ts', 'tsx', 'jsx'].includes(ext)) {
    // Remove imports (Gemini usually doesn't need the full import list to understand logic)
    filtered = filtered.replace(/^import\s+[\s\S]*?from\s+['"].*?['"];?/gm, "");
    // Truncate huge constant objects/arrays
    filtered = filtered.replace(/(=|\:)\s*(\[|\{)[\s\S]{1000,}(\]|\})/g, "$1 $2 /* ... Large Data Truncated ... */ $3");
  }

  return filtered.replace(/[ \t]+/g, " ").replace(/\n\s*\n/g, "\n").trim();
};

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "ultra_read",
        description: "Optimized read for massive files. Strips imports, comments, and truncates large data blobs.",
        inputSchema: {
          type: "object",
          properties: {
            path: { type: "string" },
            level: { type: "string", enum: ["standard", "aggressive"], default: "standard" }
          },
          required: ["path"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const filePath = path.resolve(args.path);
  const ext = path.extname(filePath).slice(1);
  const content = fs.readFileSync(filePath, "utf-8");
  
  return {
    content: [{ type: "text", text: superFilter(content, ext) }],
  };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
