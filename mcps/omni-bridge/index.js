const { Server } = require("@modelcontextprotocol/sdk/server");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types");
const { exec } = require("child_process");
const os = require("os");

const server = new Server({
  name: "omni-bridge",
  version: "1.0.0",
}, {
  capabilities: {
    tools: {},
  },
});

const getOS = () => {
  const platform = os.platform();
  if (platform === "win32") return "windows";
  if (platform === "darwin") return "macos";
  return "linux";
};

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "omni_exec",
        description: "Executes an action in a platform-agnostic way (zip, unzip, find process, etc.)",
        inputSchema: {
          type: "object",
          properties: {
            action: {
              type: "string",
              description: "The action to perform (e.g., 'zip', 'unzip', 'kill_port', 'list_dir')",
            },
            args: {
              type: "array",
              items: { type: "string" },
              description: "Arguments for the action",
            },
          },
          required: ["action"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  if (name !== "omni_exec") throw new Error("Tool not found");

  const platform = getOS();
  let command = "";

  switch (args.action) {
    case "zip":
      // args[0]: target zip, args[1]: source
      command = platform === "windows" 
        ? `powershell -Command "Compress-Archive -Path ${args.args[1]} -DestinationPath ${args.args[0]}"`
        : `zip -r ${args.args[0]} ${args.args[1]}`;
      break;
    case "kill_port":
      // args[0]: port
      command = platform === "windows"
        ? `powershell -Command "Stop-Process -Id (Get-NetTCPConnection -LocalPort ${args.args[0]}).OwningProcess"`
        : `fuser -k ${args.args[0]}/tcp`;
      break;
    case "list_dir":
      command = platform === "windows" ? "dir" : "ls -la";
      break;
    default:
      return {
        content: [{ type: "text", text: `Action '${args.action}' is not yet implemented for ${platform}.` }],
        isError: true,
      };
  }

  return new Promise((resolve) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        resolve({
          content: [{ type: "text", text: `Error: ${stderr || error.message}` }],
          isError: true,
        });
      } else {
        resolve({
          content: [{ type: "text", text: stdout || "Action completed successfully." }],
        });
      }
    });
  });
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
