# Skill: Abhängigkeits-Updater

Wenn aufgerufen:
1. Analysieren Sie die Abhängigkeitsdatei des Projekts (`package.json`, `requirements.txt` usw.).
2. Prüfen Sie auf veraltete Pakete mit nativen Befehlen (wie `npm outdated`).
3. Wenn ein Update bahnbrechende Änderungen (Breaking Changes) enthält, analysieren Sie das Änderungsprotokoll (über Web Fetch MCP), um festzustellen, welcher Code in unserem Repository geändert werden muss.
4. Aktualisieren Sie das Paket.
5. Überarbeiten Sie den lokalen Code, um ihn an die API des neuen Pakets anzupassen.
6. Führen Sie die Test-Suite aus. Wenn sie fehlschlägt, beheben Sie den Code, bis die Tests bestehen.
7. Melden Sie das erfolgreiche Upgrade an den Benutzer.
