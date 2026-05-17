---
name: security-auditor
description: Scans code for common vulnerabilities and secret exposures.
---

# Security-Auditor Skill

When this skill is activated, you must:

1.  **Search for Secrets:** Use `grep_search` to find patterns like `API_KEY`, `PASSWORD`, `SECRET`, `TOKEN` in the codebase.
2.  **Code Analysis:** Review the code for:
    - SQL Injection patterns (raw string concatenation in queries).
    - XSS vulnerabilities (direct innerHTML usage without sanitization).
    - CSRF risks.
3.  **Reporting:** Provide a list of findings categorized by severity (High, Medium, Low) and suggest remediation steps.

**Constraint:** Do not store or display the actual secrets found; only report their location and type.
