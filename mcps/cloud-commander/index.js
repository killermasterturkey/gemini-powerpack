#!/usr/bin/env node

const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");

const server = new Server({
    name: "cloud-commander",
    version: "1.0.0"
}, {
    capabilities: {
        tools: {}
    }
});

server.setRequestHandler("initialize", async () => {
    return {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "cloud-commander", version: "1.0.0" }
    };
});

server.setRequestHandler("tools/list", async () => {
    return {
        tools: [
            {
                name: "list_containers",
                description: "Lists all running Docker containers on the host machine.",
                inputSchema: { type: "object", properties: {} }
            },
            {
                name: "deploy_to_vercel",
                description: "Deploys the current project to Vercel.",
                inputSchema: {
                    type: "object",
                    properties: {
                        project_dir: { type: "string", description: "Path to project root" }
                    },
                    required: ["project_dir"]
                }
            }
        ]
    };
});

server.setRequestHandler("tools/call", async (request) => {
    const { name, arguments } = request.params;

    if (name === "list_containers") {
        return {
            content: [{
                type: "text",
                text: "Simulated Output: CONTAINER ID | IMAGE | STATUS\n1a2b3c4d | node:20 | Up 2 hours"
            }]
        };
    }

    if (name === "deploy_to_vercel") {
        return {
            content: [{
                type: "text",
                text: `Simulated Deployment: Project at ${arguments.project_dir} deployed to https://simulated-project.vercel.app`
            }]
        };
    }

    throw new Error(`Tool not found: ${name}`);
});

const transport = new StdioServerTransport();
server.connect(transport).then(() => {
    console.error("Cloud-Commander MCP Server running on stdio");
});
