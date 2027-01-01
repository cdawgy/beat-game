---
name: create-level
description: Use when the owner wants a new Beatwalker level, or a new realm, boss, creature set, music set or hidden hero for one, or wants to carry on designing a level that is half agreed. Covers the talk with the owner, the written design, the test build and the release.
---

# Create a level

A level is agreed with the owner one topic at a time, written down, tried as a plain grey test, then built one realm at a time. Every part of the game is one folder and one line in a list, so once the ideas are agreed a level is mostly models, logic and music.

**Worked example:** The Stairway to Dawn. Read `sketches/heavens/design.md` before you start. It shows what a finished design holds and how much detail is enough. Its music sketches are beside it.

## Before the first message

Read these, so you never ask what the project already answers:

- `DESIGN.md`: the rules that never break
- `README.md`: "Add a level", "Add a realm", "Add a boss", "Add an enemy type", "Add a music genre", "Add a hero"
- every `sketches/*/design.md` and `src/world/levels/`: worlds, twists, genres, bosses and heroes already used
- `src/weapons/`, `src/relics/` and the prizes named in `src/world/levels/`: which pairs still wait for a level
- `public/samples/strudel.json`: the instruments you can really use

Work in a new git worktree and branch named after the level. Never edit the owner's running copy.

## How to talk it through

- **One topic in each message, in the order below.** Wait for the answer before the next.
- Bring real ideas, not open questions: a short table, the one you would pick and why, then one question at the end.
- Say which idea you are least sure of and offer another for it.
- Look for clashes with what the game does today and raise them at the topic where they matter. In level 2, roaming quests could not work on ground that falls away.
- Plain words, no code. The owner answers in a line. Take what they say literally, and say so when their idea beats yours.
- Note each decision when it is made, in the design file or your memory, so a new agent can carry on.
- Mark what the owner decided and what you proposed. Silence is not a decision.

## The topics, in order

| # | Topic | What to bring | Settled when |
|---|---|---|---|
| 1 | **World and twist** | Three worlds, each with its own way of playing and what it costs. A level is never a reskin. | They pick one. Keep the others for later. |
| 2 | **Music** | One genre for each realm, none used before, with tempo and feel, and the shape of the whole night. How the music drives the twist. | They like the order. |
| 3 | **Music they can hear** | One short sketch for each genre to paste into strudel.cc. See `music-sketches.md`. | They have listened. |
| 4 | **Realms** | Five places: name, look, colour, and how the twist shows there. A name for the level. Colours that tell the story from start to end. | They keep or change them. |
| 5 | **Shape of play** | What a player does minute by minute, tied to parts of the song. What happens when they fail. | They can picture it. |
| 6 | **Bosses** | One for each realm, each with its own outline, a fight in the style of its genre, and a use of the twist against you. The story they tell together. | Each is kept or swapped. |
| 7 | **Creatures** | A table of roles by realm. Use the roles that exist. At most one new type, and only if the twist needs it. | Each is kept or swapped. |
| 8 | **Sounds** | A table of shooter, charger, crusher, any new type and boss by realm, from instruments we have. | They agree. |
| 9 | **Unlocks and hero** | One weapon, one relic, one captive hero and the way to free them. | They agree. |
| 10 | **The design** | The whole thing written down, with a short summary of anything new. | **They approve it. Nothing is built before this.** |

Topics may be joined when the owner moves fast. Never skip 3 or 10.

## Rules every level keeps

- The music leads. Everything lands on the beat, and every big danger is heard and seen before it comes.
- Every noise makes sense for what the creature is made of and where it stands, in key with the track. Shooters light, chargers snappy, crushers heavy, the boss fullest. Swarmlings and footmen make no attack sounds.
- Real recordings carry the tune. Synths are for bass. Brass is used rarely, where it belongs.
- Faceted low-poly models. The owner has turned down smooth and realistic ones.
- One hero, one weapon and one relic for each level. The weapon is the one the hero carries and the relic is its pair, both from those still waiting. Do not invent new ones while any wait.
- The level card shows the weapon and the relic with what to do for each, ticked once earned. It never mentions the hero.
- The hidden hero is the opposite of the last one, with a bonus that is useful in every level and interesting in this one. 
- Every captive hero has a true hint on "Choose your hero": where they are held and what must be done, in one or two plain sentences that fit them. Show the owner the exact words.
- The way to free them fits their story and their realm, and is never the same as in the level before or after. Ways that exist are in `src/world/rescues/rescueList.ts`, and `README.md` says how to add one. Waiting beside a cracked wall is Vesper's: do not use it again.
- About one hero in four needs a weapon. It must be open from the start or the prize of an earlier level, and finding the hero without it says what is missing.
- In the realm the place only glows and shows a small sign when you come near. No marker on the compass.
- A level opens when the one before it is beaten.
- Names of ids are saved, so never change them after release.

## Building it

1. Write the plan beside the design, in stages, using a plan skill if you have one. One agent builds in a folder at a time, and someone who did not build it reviews each stage.
2. **Test the twist first**, in one plain grey realm with the first sketch, reachable only by `?level=`. The owner plays it. If it is not fun, change the twist, not the scenery.
3. Build the first realm completely, with its boss. The owner plays it.
4. Build the other realms one at a time, in order.
5. Add the hero and the hiding place once that realm stands.
6. Add the level to the list so it appears on the level screen. Bring `README.md` and `DESIGN.md` up to date.

For each stage:

- Earlier levels must play exactly as before. Compare seeded runs from before and after.
- The type check and build pass, and the game runs in a real browser on desktop and phone sizes with no errors.
- No test files, no code comments, no new dependencies.
- Agents cannot hear. Report that notes are in key, on the beat and not clipping. Never say that something sounds good.
- Give the owner a local link, the address that jumps to the new part, and what to look for.

**Every push to `main` is a public release.** Push only when the owner says so for that work.

## Ideas waiting

- **The endless revel:** the fae throw a party that never stops. You stay in one place while it changes with every song. Lantern markets, mask halls, a mad queen. A possible bonus level between 2 and 3. Garage was the owner's favourite set in level 1, so a new take on it could live here.
- **The drowned kingdom:** the sea takes the land back and the tide moves with the music, so safe ground keeps changing. Vesper floats, so it needs a reason not to be easy for her.

Add worlds the owner liked but did not pick, and take them out once used.
