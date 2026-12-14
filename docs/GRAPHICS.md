# Graphics polish

This pass retains the original procedural art style and game rules. It increases the maximum framebuffer scale to 2x (1920x1080), adds procedural water normals and subtle terrain/building bump maps, introduces biome-specific drifting motes, and improves battle/portrait lighting and battle shadow resolution.

Reduced Effects retains a 1x framebuffer, omits additional environmental particles and normal/bump maps, and uses 1024px battle shadow maps. No image or audio assets are downloaded for these effects.

Validation: run npm test, npm run typecheck, npm run lint and npm run build. For visual review, compare a coastal map, a forest, a cave, the volcano and summit, plus battle and creature portraits. Confirm touch controls, visibility behind buildings, save/reload, and frame pacing with Reduced Effects on and off. Update repository gameplay screenshots only after capturing the actual running build. No GPU benchmark or visual result is implied by the automated tests.
