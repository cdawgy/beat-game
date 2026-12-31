# Guide: the art of one level

You make the look of five realms: ground and light, props, boss arena, 25 creatures, 5 bosses, 5 breakables and the hidden hero's body. Read the level's `design.md` (Story, Realms, Bosses' outlines, Creatures, Breakables, the hero), "Look" in `DESIGN.md`, and "Add a realm", "Add a boss" and "Add a hero" in `README.md`.

**You own:** `src/scene/looks/<realm>.ts`, `src/scene/creatures/models/<realm>.ts`, new files in `src/scene/world/props/`, `src/bosses/<boss>/look.ts`, `src/scene/hero/bodies/<hero>*.ts` and its line in `bodies.ts`. The realm looks and boss looks exist already with borrowed models: replace their contents. The twist's own scene is somebody else's.

**Learn from:** `src/scene/looks/mountain.ts` and `crypt.ts`, `src/scene/creatures/models/mountain.ts`, `src/bosses/stoneGiant/look.ts` and `src/bosses/lich/look.ts`, `src/scene/world/parts.ts`, `src/scene/creatures/shapes.ts`, `src/scene/hero/bodies/vesper.ts`.

**What makes it pass:**
- Faceted low-poly. The owner has turned down smooth and realistic models. As many parts as the finished creatures have (15 to 35), not three boxes.
- Each creature is known by its outline alone from above at the play camera. Five roles in one realm differ in size and shape: swarmling tiny, footman small and upright, charger long and low, shooter thin or winged, crusher huge.
- The five realms use the hex colours in the design and differ at first sight. Night light, bright glows, readable ground: creatures stand out from it.
- Nothing red except as a small detail of an enemy. Attack marks must be clear on every ground.
- Each boss has the outline in the design, 30 parts or more, and is far bigger than a crusher.
- Props fit the place and are not trees painted in a new colour. At least three new props a realm.
- The game stays quick: props and creatures are instanced already, so keep to about 1,500 triangles for a creature, 6,000 for a boss and 800 for a prop.
- The hero keeps the parts of `createAnatomy` where they are, and is told apart from the other heroes at a glance.

**Check:** the type check passes and `node sketches/checks/browser.mjs` runs clean for each realm and boss. Look at the screenshots yourself with the Read tool, at least one for each realm and each boss, and fix what is ugly, too dark or hard to read. Two rounds of fixes at most.

Work realm by realm and commit after each one.

## Learned from levels 3 and 4

- The game adds glow and light to the ground. A pale ground turns the picture white, and the hero and the attacks are lost in it: the Chequered Gate did that with `#e4dfd0`. Keep every ground tile at or below the brightness of `#8f8b84`, except for small accents and the tops of hills. If the design asks for a pale ground, darken it, look at it in the game, and write the new colour into the design.
- A prop in `large` is a solid circle of radius 1.7, in `small` 0.8. It fills that footprint. Nothing with a gap, an arch or a doorway goes in either list.
- Each boss is readable facing the camera, side on and at three-quarter. A neck or head that leans forward folds into the body on the screen.
- Count the triangles of props too. Repeated small cylinders pass 800 quickly.
- No flat round glowing discs inside an arena, because attacks are called with circles.
- A breakable does not look like one of the realm's enemies, and a prop does not look like a part of the twist.
- A breakable does not look like a solid prop of its realm either: another shape, another colour and its own small light. A prop is never the shape of one of the creatures. Both happened in levels 5 and 6.
- A thin slab does not fill the circle of a large obstacle. It is at least 2.4 deep, or it goes to the walls.
- A boss is readable side on even if the idea is a flat one: give a card or a sail some depth.
