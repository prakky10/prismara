# Security policy

Prismara is an early-stage browser game. Security fixes are intended for the latest main branch; older versions do not have guaranteed support.

If you discover a vulnerability, unsafe handling of save data, dependency issue or accidental disclosure, please avoid posting exploit details, credentials or personal information in a public issue. Use GitHub's private vulnerability reporting feature if it is enabled under the repository's Security tab. If it is unavailable, open a minimal issue asking for a private reporting channel, without sensitive details.

Include the affected revision, browser/environment, impact and a safe reproduction. Do not test on other users' systems or access their data.

The game stores progress and preferences in localStorage. It does not require an account, API key or backend. The current HTML loads Google Fonts from Google's font service. Browser storage is not encrypted by the game and is not appropriate for secrets.

No formal security audit or response-time guarantee is claimed.
