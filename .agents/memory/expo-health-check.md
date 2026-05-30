---
name: Expo workflow health check
description: How to make the expo-domain artifact workflow pass health checks in Replit
---

## The Rule
Set `localPort = 8000` in artifact.toml and ensure the dev script binds TCP `0.0.0.0:8000` **immediately** on startup (before Expo Metro starts).

**Why:** The expo-domain router uses TCP port detection. When you call `restart_workflow` individually on an expo artifact, it checks TCP on the configured localPort. If the port isn't bound in the first few seconds, it fails with `DIDNT_OPEN_A_PORT`. A system-wide restart (triggered by adding/removing any workflow via `configureWorkflow`) also works.

**How to apply:**
- Use a dev-wrapper script that: (1) creates an `http.Server` and calls `server.listen(PORT, "0.0.0.0")` synchronously, (2) spawns `expo start --port EXPO_PORT` on a different port, (3) marks ready and proxies after ~25s warm-up.
- The wrapper is at `artifacts/rxguide-mobile/scripts/dev-wrapper.js`.
- Port 8000 is confirmed supported. Do NOT use a random high port.
- `kind = "mobile"` and `router = "expo-domain"` cannot be changed via verifyAndReplaceArtifactToml (returns ARTIFACT_SYNTAX_ERROR).
