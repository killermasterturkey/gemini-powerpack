---
name: onboarding-wizard
description: Interactive project setup wizard that gathers requirements through multiple-choice questions.
---

# Onboarding-Wizard Skill

When this skill is activated (which should be AUTOMATIC when a user states a vague goal like "let's build an app"), you must:

1. **Stop & Ask:** Do NOT start coding immediately.
2. **Use `ask_user` tool:** Formulate a structured questionnaire with multiple-choice options.
   - *Example Questions:* Tech stack preference? Target audience? Primary feature set? Database preference?
3. **Analyze:** Once the user answers, synthesize the choices.
4. **Memory Injection:** Feed these choices directly into the `memory-architect` skill (or use `mcp_memory_*` tools) to permanently save the project specifications.
5. **Kickoff:** Present a final summarized plan and automatically begin the execution phase.
