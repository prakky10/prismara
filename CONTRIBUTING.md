# Contributing to Prismara

Thanks for helping build Prismara! This is an independent, MIT-licensed creature-collecting RPG. Contributions to code, balance, accessibility, tests and documentation are welcome.

## Get started

1. Fork the repository and clone your fork.
2. Use Node.js 22 or 24 LTS. Run `npm ci` and `npm run dev`.
3. Create a focused branch from main.
4. Make the smallest change that solves the problem; add regression tests for changed rules.
5. Run the checks below, then open a pull request with a clear summary and test evidence.

```bash
npm run typecheck
npm test
npm run lint
npm run audit:world
npm run build
```

The world audit currently prints a JSON report; inspect its findings, not just its exit code. Do not suppress failing tests or unrelated lint findings to make a change appear green.

## Where to contribute

| Change | Start here |
| --- | --- |
| Creature, move, item or ability | src/data and tests/data.test.ts |
| Battle balance or mechanics | src/battle and battle-related tests |
| Map, trainer or quest | src/world and world/story/campaign tests |
| UI, accessibility or input | src/scenes, src/ui and src/core/InputManager.ts |
| 3D art or procedural effects | src/render |
| Music or sound | src/audio |

Read [Architecture](docs/ARCHITECTURE.md) first. Discuss broad story or balance changes in an issue before implementing them. Keep identifiers stable where possible: existing saves may depend on them. If a save schema changes, include migration coverage.

## Review checklist

- Describe the player-facing change, why it is needed and how to reproduce or verify it.
- Include screenshots or a recording for visual changes; test a keyboard and touch layout when relevant.
- Use seeded RNG for reproducible battle tests; keep rule logic independent of rendering.
- Keep original creature names, art, music and story. Do not submit copyrighted third-party game assets, private information, credentials or dependencies with incompatible terms.
- Note known regressions or checks you could not run. Use small commits and avoid unrelated formatting churn.

Please interact respectfully, critique changes rather than people, and report security/privacy concerns as described in [SECURITY.md](SECURITY.md).

By contributing, you agree that your contribution is offered under the repository's MIT license and that you have the right to submit it.
