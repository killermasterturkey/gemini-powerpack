import asyncio
import os
import pandas as pd
from PyPDF2 import PdfReader
from docx import Document
from mcp.server.models import InitializationOptions
from mcp.server import NotificationOptions, Server
from mcp.server.stdio import stdio_server
import mcp.types as types

server = Server("doc-reader")

@server.list_tools()
async def handle_list_tools() -> list[types.Tool]:
    """List available tools."""
    return [
        types.Tool(
            name="parse_document",
            description="Extract text/data from PDF, DOCX, XLSX, or CSV files.",
            inputSchema={
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Absolute path to the file"},
                },
                "required": ["path"],
            },
        )
    ]

@server.call_tool()
async def handle_call_tool(
    name: str, arguments: dict | None
) -> list[types.TextContent | types.ImageContent | types.EmbeddedResource]:
    """Handle tool execution."""
    if name != "parse_document":
        raise ValueError(f"Unknown tool: {name}")

    if not arguments or "path" not in arguments:
        raise ValueError("Missing 'path' argument")

    file_path = arguments["path"]
    if not os.path.exists(file_path):
        return [types.TextContent(type="text", text=f"Error: File not found at {file_path}")]

    ext = os.path.splitext(file_path)[1].lower()
    content = ""

    try:
        if ext == ".pdf":
            reader = PdfReader(file_path)
            for page in reader.pages:
                content += page.extract_text() + "\n"
        elif ext == ".docx":
            doc = Document(file_path)
            content = "\n".join([para.text for para in doc.paragraphs])
        elif ext == ".xlsx":
            df = pd.read_excel(file_path)
            content = df.to_markdown()
        elif ext == ".csv":
            df = pd.read_csv(file_path)
            content = df.to_markdown()
        else:
            return [types.TextContent(type="text", text=f"Unsupported file type: {ext}")]
    except Exception as e:
        return [types.TextContent(type="text", text=f"Error processing file: {str(e)}")]

    return [types.TextContent(type="text", text=content)]

async def main():
    async with stdio_server() as (read_stream, write_stream):
        await server.run(
            read_stream,
            write_stream,
            InitializationOptions(
                server_name="doc-reader",
                server_version="1.0.0",
                capabilities=server.get_capabilities(
                    notification_options=NotificationOptions(),
                    experimental_capabilities={},
                ),
            ),
        )

if __name__ == "__main__":
    asyncio.run(main())
