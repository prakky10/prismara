# Architecture

Prismara is a client-side TypeScript game built with Vite, Phaser 3 and Three.js. It is designed around testable rules and a presentation layer rather than a backend service.

## Runtime flow

1. src/main.ts creates the Phaser game, loads fonts with a bounded wait and registers scenes.
2. BootScene and PreloadScene prepare the game; TitleScene exposes new and saved games.
3. OverworldScene coordinates movement, encounters, interactions, campaign and rendering.
4. World battle setup builds battle inputs; the battle engine resolves actions and emits events; BattleScene and BattleEventPlayer present those events.
5. World battleResults applies the outcome to the game state. SaveManager persists versioned data in browser localStorage.

## Important boundaries

| Layer | Entry points | Design intent |
| --- | --- | --- |
| Rules | src/battle/index.ts, TurnResolver.ts, DamageCalc.ts | No Phaser imports in battle engine; seeded randomness for repeatable tests |
| Content | src/data/creatures.ts, moves.ts, abilities.ts, items.ts | Typed, data-driven definitions |
| World | src/world/maps/index.ts, campaign.ts, encounters.ts, fieldRules.ts | Composed tile grids, map transitions and progression |
| Narrative | src/world/story/scenes.ts, sceneRunner.ts, journal.ts | Authored scenes and chapter objectives |
| Presentation | src/scenes, src/ui, src/render/three | Phaser UI and scene lifecycle; procedural Three.js meshes and terrain |
| Persistence | src/core/GameState.ts, SaveManager.ts | Versioned state, migration, manual slots and autosave |
| Audio | src/audio/AudioManager.ts, Sequencer.ts, tracks.ts | Runtime synthesis through Web Audio |

## Extending the game

For a creature change, inspect the catalogue, move and ability references, evolution targets and relevant model/portrait definitions. Test both battle behavior and data integrity. Map changes should preserve valid warp destinations, passability and reachable NPC interaction tiles. Story changes should preserve objective and flag relationships, with tests for the progression path.

For a battle mechanic, prefer implementing it in the rules layer and exposing an event for the presentation layer. Avoid making an animation the source of truth for battle state. For save changes, test legacy fixtures and invalid payload handling. For renderer changes, test multiple viewport sizes and WebGL-capable browsers; unit tests alone do not validate the visual experience.

## Validation

Run the repository's test, typecheck, lint, build and map audit commands. Vitest covers many mechanics and structural invariants, but a manual browser smoke test is still needed for input, rendering, audio, story progression and save behavior.
