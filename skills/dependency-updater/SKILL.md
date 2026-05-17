---
name: dependency-updater
description: Autonomously checks for outdated dependencies, updates them, and ensures the build is not broken.
---

# Skill: Dependency Updater

When invoked:
1. Parse the project's dependency file (`package.json`, `requirements.txt`, etc.).
2. Check for outdated packages using native commands (like `npm outdated`).
3. If an update has breaking changes, analyze the changelog (via Web Fetch MCP) to determine what code in our repository needs to be changed.
4. Update the package.
5. Refactor the local code to match the new package's API.
6. Run the test suite. If it fails, fix the code until the tests pass.
7. Report the successful upgrade to the user.
