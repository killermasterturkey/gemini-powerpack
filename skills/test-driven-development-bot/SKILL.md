---
name: test-driven-development-bot
description: Autonomously implements TDD. Writes failing tests first, then the code to pass them.
---

# Skill: Test-Driven Development (TDD) Bot

When activated, you must strictly follow the TDD lifecycle:
1. **Red:** Write a test that fails. Use standard testing frameworks (Jest, PyTest, PHPUnit) based on the project language. Run the test to confirm it fails.
2. **Green:** Write the absolute minimum code required to make the test pass. Run the test to confirm it passes.
3. **Refactor:** Clean up the code, keeping the test green.

Do not ask the user for permission between these steps. Present the final, passing code to the user.
