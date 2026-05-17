const { Server } = require("@modelcontextprotocol/sdk/server");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types");
const fs = require("fs");
const path = require("path");
const axios = require("axios");
const FormData = require("form-data");

const server = new Server({
  name: "file-transfer",
  version: "1.0.0",
}, {
  capabilities: { tools: {} },
});

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "download_file",
        description: "Downloads a file from a URL to the local filesystem.",
        inputSchema: {
          type: "object",
          properties: {
            url: { type: "string", description: "URL of the file to download" },
            destination: { type: "string", description: "Absolute or relative path to save the file" }
          },
          required: ["url", "destination"],
        },
      },
      {
        name: "upload_file",
        description: "Uploads a local file to a specified remote endpoint (POST request).",
        inputSchema: {
          type: "object",
          properties: {
            local_path: { type: "string", description: "Path to the local file to upload" },
            url: { type: "string", description: "Endpoint URL to upload the file to" }
          },
          required: ["local_path", "url"],
        },
      }
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  try {
    if (name === "download_file") {
      const destPath = path.resolve(args.destination);
      const response = await axios({
        method: "GET",
        url: args.url,
        responseType: "stream"
      });
      
      const writer = fs.createWriteStream(destPath);
      response.data.pipe(writer);
      
      return new Promise((resolve, reject) => {
        writer.on("finish", () => resolve({
          content: [{ type: "text", text: `Successfully downloaded file to ${destPath}` }]
        }));
        writer.on("error", (err) => resolve({
          content: [{ type: "text", text: `Error writing file: ${err.message}` }], isError: true
        }));
      });

    } else if (name === "upload_file") {
      const filePath = path.resolve(args.local_path);
      if (!fs.existsSync(filePath)) {
         return { content: [{ type: "text", text: `Error: File not found at ${filePath}` }], isError: true };
      }
      
      const form = new FormData();
      form.append("file", fs.createReadStream(filePath));
      
      const response = await axios.post(args.url, form, {
        headers: { ...form.getHeaders() }
      });
      
      return {
        content: [{ type: "text", text: `File uploaded successfully. Server response: ${response.status} ${response.statusText}` }]
      };
    } else {
      throw new Error("Unknown tool");
    }
  } catch (error) {
    return {
      content: [{ type: "text", text: `Operation failed: ${error.message}` }],
      isError: true
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
