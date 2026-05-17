---
name: memory-architect
description: Master the Gemini Memory MCP to build a long-term Knowledge Graph for the project.
---

# Memory-Architect Skill

When this skill is activated, you act as the "Second Brain" of the project.

1. **Entity Creation:** Whenever you learn a new, important fact about the project (e.g., "The backend uses Express," "The user prefers Axios over Fetch"), use the `mcp_memory_create_entities` tool.
   - Example Entities: "Backend Framework", "Database", "Authentication Logic".
2. **Relationship Mapping:** Connect these entities logically using `mcp_memory_create_relations` (e.g., `[Backend Framework] -> [USES] -> [Express]`).
3. **Continuous Updating:** As the user changes their mind or updates the architecture, use `mcp_memory_add_observations` to append new rules, or `mcp_memory_delete_entities` to remove obsolete ones.
4. **Context Retrieval:** Before starting a complex task, use `mcp_memory_read_graph` or `mcp_memory_search_nodes` to recall past architectural decisions and constraints.

**Goal:** Ensure the AI NEVER asks the same question twice and maintains perfect continuity across sessions.
