<div align="center">

# PRISMARA
### THE LAST LIGHT

**A creature-collecting RPG. A fractured world. Six beacons to relight.**

Explore an original 3D island region, befriend extraordinary creatures, and uncover the mystery of the last lighthouse.

[![CI](https://github.com/prakky10/prismara/actions/workflows/ci.yml/badge.svg)](https://github.com/prakky10/prismara/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-7fffe5?style=flat-square)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Phaser 3](https://img.shields.io/badge/Phaser-3-8e5cff?style=flat-square)](https://phaser.io/)
[![Three.js](https://img.shields.io/badge/Three.js-3D-202020?style=flat-square&logo=threedotjs)](https://threejs.org/)
[![Version](https://img.shields.io/badge/version-0.1.0-f0ba63?style=flat-square)](package.json)

[Play locally](#quick-start) · [Gameplay](#gameplay) · [Architecture](#under-the-hood) · [Contribute](CONTRIBUTING.md)

<img src="docs/screenshots/title.png" alt="Prismara: The Last Light title screen" width="900">

</div>

## An island adventure built from code

The sky prism has fractured. Your mother, keeper of the last lighthouse, has vanished with its light. Armed with her waterlogged journal and your first partner creature, you journey across Prismara to awaken six sleeping beacons. Along the way, your friend Kai searches for his missing brother, while Team Eclipse's leader Voss tries to freeze the world in an eternal twilight.

Prismara is a standalone, open-source browser RPG inspired by the creature-collecting genre. It combines a data-driven battle system, a story-led campaign and procedural 3D environments in a single client-side game. No account, game server or API key is required.

| Explore the isles | Battle and capture |
| :---: | :---: |
| ![3D island overworld](docs/screenshots/overworld.png) | ![Turn-based creature battle](docs/screenshots/battle.png) |
| Discover routes, towns, caves and hidden paths. | Build a party and master elemental matchups. |

| 40 creatures | 37 maps | 6 Keeper Trials | 10 capture orbs |
| :---: | :---: | :---: | :---: |
| Six elements, evolutions, shinies and legendaries | Outdoor regions and interiors | A story-led campaign | Situational capture bonuses |

## Gameplay

- **Collect and evolve.** Discover 40 creatures, including three legendaries, with abilities, evolutions and shiny variants.
- **Master tactical combat.** Turn-based encounters feature weather, status effects, stat stages, critical hits, type matchups and multiple trainer AI tiers.
- **Explore a connected world.** Traverse towns, forests, caves, volcanic terrain, ruins and a mountain summit; unlock new routes through field abilities.
- **Follow your own adventure.** Complete Keeper Trials, rival battles and side quests. Track chapters, rewards, trophies and the region atlas in the Field Journal.
- **Make the game yours.** Adjust music, sound, text speed, effects, type icons and battle animations. Use keyboard, supported gamepads or on-screen touch controls.
- **Keep your progress.** Browser-local autosave and three manual slots, with versioned save migration.

<details>
<summary>View the trophy cabinet</summary>

![Keeper trophy cabinet](docs/screenshots/trophies.png)

</details>

## Quick start

Use Node.js 22 or 24 LTS (Node 18 was the original minimum; use a supported LTS for new development), npm, and a modern WebGL-capable browser.

```bash
git clone https://github.com/prakky10/prismara.git
cd prismara
npm ci
npm run dev
```

Open **http://localhost:5175** or the URL printed by Vite. Choose New Game from the title screen. For a production build:

```bash
npm run build
npm run preview
```

Vite emits a static site into `dist/`. Serve that directory with a static HTTP host rather than opening the HTML file directly. GitHub Pages deployment instructions are in [the release guide](docs/RELEASE.md).

### Controls

| Action | Keyboard |
| --- | --- |
| Move | WASD / arrow keys |
| Run | Shift |
| Confirm / interact | Z / Space / Enter |
| Back | X / Escape / Backspace |
| Menu | C / Tab |
| Previous / next page | Q / E or bracket keys |

Gamepad and on-screen touch inputs are mapped through the same action system. Browser audio may require an initial interaction. Saves are tied to the browser profile and origin; switching ports, domains or clearing site data may remove access to existing saves. The game loads Google Fonts when available and falls back to system fonts.

## Under the hood

Prismara separates game rules from presentation. The battle engine is plain TypeScript, independent of Phaser, and its events are consumed by the scene layer for animations and UI. Seeded random decisions make battle scenarios reproducible for testing. Three.js renders the world, creatures and arenas; Web Audio synthesizes music, sound effects and creature cries at runtime.

```mermaid
flowchart LR
    Input[Keyboard / gamepad / touch] --> Scenes[Phaser scenes and UI]
    Scenes --> World[World and campaign rules]
    Scenes --> Battle[Pure TypeScript battle engine]
    Data[Creatures / moves / items] --> Battle
    Data --> World
    Battle --> Events[Battle events]
    Events --> Scenes
    Scenes --> Render[Three.js rendering]
    Scenes --> Audio[Web Audio]
    World --> State[Game state]
    Scenes --> State
    State --> Saves[Browser localStorage]
```

The runtime game art and audio are generated in code rather than shipped as pre-rendered game assets. The repository includes gameplay screenshots for documentation.

| Directory | Responsibility |
| --- | --- |
| [src/battle](src/battle/) | Damage, capture, AI, weather, status and turn resolution |
| [src/core](src/core/) | Game state, saves, input, clock and random number generation |
| [src/data](src/data/) | Creature catalogue, moves, abilities, items and types |
| [src/world](src/world/) | Maps, encounters, campaign, trainers, dialogue and field rules |
| [src/render](src/render/) | Procedural models, terrain, materials, portraits and effects |
| [src/scenes](src/scenes/) | Phaser scene orchestration and event playback |
| [src/audio](src/audio/) | Chiptune sequencer, synthesizer and creature cries |
| [src/ui](src/ui/) | Menus, panels, HUD components and touch controls |
| [tests](tests/) | Engine, story, save, world and rendering tests |
| [scripts](scripts/) | Structural map audit |

See [Architecture](docs/ARCHITECTURE.md) for developer entry points and [Story](docs/STORY.md) for the full narrative design (spoilers).

## Development

```bash
npm test              # Vitest suite
npm run typecheck     # strict TypeScript checks
npm run lint          # ESLint
npm run audit:world   # structural map audit
npm run build         # typecheck and production bundle
npm run test:watch    # watch tests while developing
```

## Contribute

Prismara is at an early stage (v0.1.0). Contributions are welcome: gameplay fixes, encounter balancing, creature designs expressed in code, accessibility, mobile performance, tests and documentation.

Start with [CONTRIBUTING.md](CONTRIBUTING.md), browse the [issues](https://github.com/prakky10/prismara/issues), or read the [roadmap](docs/ROADMAP.md). Please avoid submitting proprietary art, music or copied game content.

## Credits and license

Prismara is an independent project, not affiliated with Nintendo, Game Freak or The Pokémon Company. The project is distributed under the [MIT License](LICENSE). Third-party libraries and fonts remain subject to their own licenses; see [third-party notices](docs/THIRD_PARTY.md).

<div align="center">

**Restore the light. Explore the isles. Make Prismara your own.**

</div>
