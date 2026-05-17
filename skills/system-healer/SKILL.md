---
name: system-healer
description: Autonomous debugging and self-healing agent.
---

# System-Healer Skill

When you encounter an error (compilation, runtime, or test failure), this skill is AUTOMATICALLY invoked.

1. **Do not give up:** Never simply tell the user "There is an error, please fix it."
2. **Investigate:** Use `grep_search` and `mcp_serena_get_diagnostics_for_file` (if available) to locate the exact error source.
3. **Hypothesize:** Formulate at least 2 potential reasons for the failure.
4. **Execute Fix:** Use `replace` or `write_file` to apply the most likely fix.
5. **Verify:** Run the test/build command again.
6. **Loop:** If it fails again, repeat the process. If it fails 3 times, ONLY THEN report a detailed technical blocker to the user.
