# Boss signatures: levels 4 to 14

A design for the 55 bosses that still play the old way. It follows "Bosses" in `DESIGN.md` and "Add a boss" in `README.md`. Nothing here is built.

## How to read it

- **Notes.** `n` is the note, from 0. `last` is `notes - 1`. The count of notes comes from the realm's rhythm and can be one more or one less after a rhythm change, so every rule is written for any count.
- **Words from the code.** `aim` and `target` are the hero's bearing and place when the phrase began. `hero` is the hero's place when that note is called. `arena` is the arena (radius 27). `before` is the shapes of the note before. Sizes are `length x width` for lines and a radius for circles. `arc(centre, angle, spread, hollow, reach)` is as in `strikeShapes.ts`.
- **A square** is `line` with equal length and width.
- **Boss calls come on even bars.** The round moves one phrase every two bars.
- **Every boss gets `turns: true`,** named phrases (`move`), a `rig` in `motion.ts` and joints in `look.ts`. Where a boss already has `belowHalf` phrases they stay, so length and difficulty stay.
- **Joins or replaces.** Where a boss's entry does not say that the signature replaces a phrase, it joins the round as one more phrase, before the `belowHalf` ones.
- **Motions.** One line a move: what the body holds in `ready`, then what it reaches at `strike`. Tall bosses keep `root` shifts under 2 units up, because a tall boss north of the hero leaves the screen.
- **Memory between notes** is kept as the existing files do it: a `WeakMap` keyed by the boss, reset on note 0.

## Shared code needed

Two entries. Everything else uses what exists.

1. **A rigged boss with a second model.** `riggedBosses.ts` draws one model for each boss kind. Three bosses have two. Needed: the `Creature` in `twin` and in `risen.look` may carry its own `rig`, and `riggedBosses` keeps one troupe for each model.
   - `twin`: the second body of the kind uses the twin's model and rig, chosen the way `horde.ts` chooses it today (every second body). Used by the Two Dancers.
   - `risen`: the boss is drawn with `risen.look` and its rig from the moment `boss.hasBroken` is true (the snap on the downbeat), not from `isBelowHalf`. `leftBehind` is placed where the boss stood at that moment, as `leaveSeat` in `horde.ts` does today. The first model plays `turning.stagger`; the second plays its own `turned`. Used by the Silent King and the Old North Wind.
2. **A ring that stops a boss must also end its attack.** `ringBoss` in `twists/ringDance/ring.ts` takes back the boss's strikes, but leaves `boss.attack`, `boss.ride` and `boss.isAloft`. A rigged boss would act out blows that no longer exist, and a riding boss would glide on with no mark. Needed: set `boss.attack = undefined`, `boss.ride = undefined`, `boss.isAloft = false` there. Used by all five bosses of The Stone Carnival.

## Level rules that every design below obeys

| Level | Rule in the fight | What it means for the design |
|---|---|---|
| Smugglers' Run | A missed note drops a song where it landed | Marks near the hero pay well. Nothing to avoid |
| Midnight Quarter | The boss must be drawn into the light | No boss runs far from the middle for long |
| Green Return | Circles and arcs turn the floor to ash, lines do not | Signatures use lines, or small circles and arcs |
| Stone Carnival | Marks cut the dance line, a ring stops the boss | Thin marks. Shared code 2 |
| North Wind | The gale turns any `oldNorthWind` beam of width exactly 5 | Only his `breath` has width 5 |
| Drowned Kingdom | The rim floods to a dry middle of radius 17 | One signature is built on it |
| Serpent's Back | The floor turns and carries the hero | Two signatures are built on it |
| Valley of Echoes | Calls in bars 0, 4, 8... are repeated two bars later, at most 5 marks | With a round of four, the first and third phrase of the round are the ones repeated, every time. Said for each boss |
| Fallen Crown | A gold star falls on the hero every fourth bar | With a round of four it always comes with the first and third phrase |
| Rune Engine | 16 runes in a 4 by 4 square, 9 apart, round the arena's middle | Three signatures use that square |
| Last Night | Four fires stand at 0.62 of the radius on the diagonals | One signature uses their places |

## Level 4: The Smugglers' Run

### 1. The Walking Stack (`walkingStack`), 4 notes

- **Signature: `turnItUp`, "Turn it up".** One wedge from the Stack along `aim`, reach 16. It is wider on every note: spread `0.3 + 0.9 * n / last`, so 0.3, 0.6, 0.9, 1.2. The aim does not move. Answer: walk round behind the Stack before the cone opens over you.
- **Others.** `bassBin` (rings of bass: circle 5 + 2n at boss) and `hornLine` (beam 28 x 2.2 at hero) stay. The signature joins as the third phrase.
- **Joints.** `boxTop` (third box, its cone, the horn, both aerials), `boxMiddle` (second box and cones), `boxBottom`, `horn` on `boxTop`, `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`.
- **Motions.** `turnItUp`: ready, the boxes twist apart, one more box faces `aim` with each note and its cone glows; strike, that box punches forward 0.6 and the legs dip. `bassBin`: ready, it sinks on its legs and the bottom cones swell; strike, it jumps 0.5 and all cones stretch. `hornLine`: ready, `boxTop` turns to the hero and the horn tips up; strike, the horn snaps level and the Stack rocks back.
- **Half.** `boxTop` falls off (`sheds`) and lies where the Stack stood. From then on `hornLine` comes from that place, not from the Stack: keep the place in the `WeakMap` on the first phrase below half. Two sources, same number of marks.
- **Keep.** Nothing special.

### 2. The Moss Tortoise (`mossTortoise`), 3 notes

- **Signature: `rollingHill`, "Rolling hill".** It pulls in head and legs, spins and rolls off the wall. Note 0: lane A, `riding` beam 6 wide from the boss along `aim` to the wall less 4 (use the Dragon's `wayToWall`). Note 1 to `last - 1`: lane B, the reflection of A off the wall at that point, 6 wide, length 18, `riding`, cut to equal parts if there are more middle notes. `last`: circle 6 where B ends. Answer: step off lane A, then read where it bounces.
- **Others.** `oneDrop` (circle 3.5 at hero, last circle 11 at boss) and `villageSmoke` (three circles 4 across your way) stay. `slowCharge` stays in `belowHalf`: start its dash at `nextDashFrom`.
- **Joints.** `neck`, `head` on `neck`, `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `tail`, `village` (the five houses and the three trees).
- **Motions.** `rollingHill`: ready, `neck`, legs and `tail` shrink to nothing and the shell drops 0.5 and tilts; strike, `root` turns a full circle for each lane and squashes at the last. `oneDrop`: ready, it rises on its legs, `village` lifts 0.3; strike, it drops and the `village` bounces. `villageSmoke`: ready, `neck` draws back; strike, `neck` shoots out and the head opens. `slowCharge`: ready, the head lowers and the front legs scrape; strike, all legs throw back.
- **Half.** The `village` slides off its back (`sheds`, thrown behind). The bare shell starts to charge (`slowCharge`).
- **Keep.** Nothing special.

### 3. The Deep Bat (`deepBat`), 4 notes

- **Signature: `wingClap`, "Wing clap".** Two wedges from the bat, reach 18, that close on the middle like clapping hands. Note n: wedges at `aim + side` and `aim - side` with `side = 1.2 * (1 - n / last)`, spread 0.22. On `last` they are one wedge along `aim`, spread 0.28. Answer: the outside lands first, so step outward into a wedge that has just landed, or get behind the bat.
- **Others.** `call` (starburst 10) and `answer` (where it heard you and where you are) stay. `swoop` stays in `belowHalf`: start each dash at `nextDashFrom`, and put the two circles at the ends of the dash in `before`.
- **Joints.** `wingLeft`, `wingRight`, `earLeft`, `earRight`, `head` (with the three sound arcs), `feet`.
- **Motions.** `wingClap`: ready, wings spread wide and back, the body rises 1; strike, both wings sweep forward to the note's angle, and on `last` they meet in front. `call`: ready, ears turn forward, head back; strike, the head snaps forward and the sound arcs stretch to three times. `answer`: ready, one ear turns to the old place, the other to the hero; strike, the feet stab down and the body drops 1. `swoop`: ready, wings fold, head down; strike, wings flat, body stretched long.
- **Half.** Its ears fold back flat for good (`turned`) and it drops low (`root` 1 lower). It stops hovering and hunts by swooping (`swoop`). `step`: it hurries to 6 from the hero.
- **Keep.** `flies: true`.

### 4. The Cannon Rooster (`cannonRooster`), 5 notes

- **Signature: `recoil`, "Recoil".** He turns his back, fires his tail, and every shot kicks him a step away. Note n: from `p(n) = wellInside(onward(boss, aim + PI, 4 * n), arena, 3)` a beam 26 x 3.5 at `target`, `riding` to `p(n + 1)`. Answer: step off each lane and follow him, because he ends 20 away.
- **Others.** `broadside` (five shots with gaps) and `strut` (leaps round you) stay. `confetti` stays in `belowHalf`.
- **Joints.** `neck`, `head` on `neck`, `wingLeft`, `wingRight`, `legLeft`, `legRight`, `tail` (all seven barrels), `bigBarrel` on `tail` (the middle one).
- **Motions.** `recoil`: faces `start` turned by half a circle. Ready, the `tail` lifts and fans, the head looks back over a wing; strike, the `tail` jolts, the body pitches forward and the wings fly up. `broadside`: ready, chest out, `tail` fanned flat over his back; strike, a hop and the `tail` kicks. `strut`: ready, one leg high, neck back; strike, he comes down with both wings out. `confetti`: ready, neck straight up, beak open; strike, `tail` spreads to its widest and shakes.
- **Half.** `bigBarrel` bursts off (`sheds`). The rest of the tail spreads wide for good, and he fires confetti.
- **Keep.** Nothing special.

### 5. The Collector (`theCollector`), 6 notes

- **Signature: `scales`, "The scales".** His scales tip to the side you stand on. The pivot is `target`. On each note but the last: one circle 6 at `onward(target, aim + side * PI / 2, 7.5)`, where `side` is the side of the line boss to `target` that `hero` is on at that note (on note 0, or when the hero is within 0.5 of the line, the side from `roll`). `last`: circle 4 at `target`. Answer: cross the middle line after each call, or wait on the line and leave it before the last note.
- **Others.** `ledgerLines` (the long beams, was "weigh"), `audit` (the chequered floor) and `stamp` stay. `confiscate` stays in `belowHalf`: dashes from `nextDashFrom`.
- **Joints.** `armLeft` (with the pan of songs), `armRight` (with the pan and the weight), `panLeft` on `armLeft`, `panRight` on `armRight`, `ledger` (the book that is his face), `hat`.
- **Motions.** `scales`: ready, both arms out level, the body leans to the side called; strike, that arm drops to the floor and the other flies up. `ledgerLines`: ready, `ledger` opens a crack and glows; strike, it snaps shut. `audit`: ready, he bends over with both pans low; strike, both pans tap down. `stamp`: ready, `armRight` high; strike, it comes down and the coat spreads. `confiscate`: ready, both arms reach forward; strike, they close.
- **Half.** `panLeft` breaks off and the songs roll out (`sheds`). He comes to take them himself (`confiscate`). In `scales` the one arm left does both sides.
- **Keep.** He pockets the sack and heals in `twists/contraband`. With `turns` he stays below half for good, even when he heals above it. That is new: today he falls back to the short round.

## Level 5: The Midnight Quarter

### 6. The Grand Marshal (`grandMarshal`), 4 notes

- **Signature: `secondLine`, "Second line".** He strolls and the crowd presses in round him. Note n: `ring(p(n + 1), 6.5, 15)` `riding` to `p(n + 1)`, with `p(k) = onward(boss, way, 3.5 * k)`. `way` is the bearing to the arena's middle, or `aim` when he is within 6 of it. Answer: walk with him inside the ring, within 6.5 of him, or get right away.
- **Others.** `parasol` (starburst 7, last circle 8) stays. The signature replaces `highStep`, which was also a line of marks walking at you.
- **Joints.** `parasol`, `armRight` (holds it), `armLeft` with the mace, `hat`, `tails` (both coat tails).
- **Motions.** `secondLine`: ready, the mace goes up, `parasol` tips over his head and opens wider; strike, the mace pumps down on each note and the `tails` swing out. `parasol`: ready, he holds it out in front, closed to half; strike, it snaps open and spins a quarter turn for each note, and on the last he plants it.
- **Half.** The `parasol` is torn away (`sheds`). His bursts have 5 points, not 7, and the stroll now comes toward the hero, not toward the middle.
- **Keep.** A riding boss does not hurt by touch, so the inside of the ring is fair. The light's new mark lies by the boss: he ends near the middle, which suits it.

### 7. The Card Sharp (`cardSharp`), 4 notes

- **Signature: `fourCards`, "Four cards".** He lays four cards face down round you and turns them over one at a time. The cards are four rectangles 7 wide and 9 long that meet at `target`, two to each side of the line along `aim`. Each note turns one: a line 9 x 7. The order is one of four, picked by `roll`: 0 1 2 3, 2 0 3 1, 1 3 0 2, 3 2 1 0. With more notes the order starts again. Answer: the brightest card is next. Stand on the one that turns last, then step onto one that has turned.
- **Others.** `deal` (fans of shots) and `threeCardTrick` stay. `fold` stays in `belowHalf`: dash from `nextDashFrom`.
- **Joints.** `card0` to `card3` (four cards of the ring round his waist), `fanLeft`, `fanRight` (the hands of cards), `deck` (the nine cards behind him), `hat`, `cane`.
- **Motions.** `fourCards`: ready, `card0` to `card3` fly to their places (`at`), stretched to 6 times, face down; strike, the note's card flips over and glows. `deal`: ready, both fans close and draw back; strike, they open and flick forward in turn. `threeCardTrick`: ready, hands cross over each other; strike, they slap down and the `deck` ripples. `fold`: ready, he turns side on; strike, `root` stretches to a third of its width.
- **Half.** The `deck` behind him scatters (`sheds`) and he folds himself thin for good (`turned`: `root` at a third of its width). He starts to dash (`fold`).
- **Keep.** `hasFalseLight` in `twists/spotlight/rules.ts`.

### 8. The Wild Upright (`wildUpright`), 5 notes

- **Signature: `glissando`, "Glissando".** It slides sideways across you with its keys to you and bites the ground in front of them. `across = aim + PI / 2 * way`, `way` from `roll`. Note n: from `p(n) = onward(boss, across, 4.5 * (n - last / 2))` a beam 16 x 4.5 along `aim`, `riding` to `p(n + 1)`. Five lanes side by side, played from one end to the other. Answer: step over into a lane that has been played.
- **Others.** `leftHand` (thumps left and right of you) and `run` stay. `offTheRails` stays in `belowHalf`: dashes from `nextDashFrom`.
- **Joints.** `lid`, `keysUpper`, `keysLower` (the two rows of keys, its jaws), `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `candleLeft`, `candleRight`.
- **Motions.** `glissando`: ready, it leans to the side it will slide to, `lid` half up; strike, `keysUpper` and `keysLower` snap together on each note and the `lid` bangs. `leftHand`: ready, it rears on its back legs; strike, the front leg of that side stamps. `run`: ready, `lid` opens wide and glows inside; strike, the keys ripple from left to right. `offTheRails`: ready, all legs crouch; strike, it stretches forward with the jaws open.
- **Half.** The `lid` flies off (`sheds`) and the strings show. It leaves the rails (`offTheRails`).
- **Keep.** It ends each glissando 11 to one side, so the light's mark follows it. That is fine.

### 9. The Smoke Cat (`smokeCat`), 5 notes

- **Signature: `smokeTrail`, "Smoke trail".** It runs through you, and the smoke it leaves chokes the way back. Note 0: dash 22 x 3.5 from `nextDashFrom` through `target`. Notes 1 to `last - 1`: the same lane again in equal parts, from its start toward the cat, as beams 3.5 wide. `last`: circle 5 where the dash ends. Answer: step off the lane, stay off it, and keep away from where it sits down.
- **Others.** `nineLives` (leaps in a star round you) and `smokeRing` stay. `tail` stays in `belowHalf`.
- **Joints.** `head`, `tail`, `tailTip` on `tail`, `collar`, `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `puff0` to `puff3` (the four puffs at its feet).
- **Motions.** `smokeTrail`: ready, it crouches with the `tail` straight up; strike on note 0, the body stretches long and thin; on the later notes `puff0` to `puff3` sit along the lane (`at`) and swell in turn; on the last it curls up. `nineLives`: ready, crouch; strike, all four legs out, `hop` 2. `smokeRing`: ready, it sits and the head tips back; strike, the head snaps forward. `tail`: ready, the `tail` winds to one side; strike, it lashes across.
- **Half.** Its `collar` snaps and falls (`sheds`). Without it the cat swells into loose smoke (`turned`: `root` 1.15 times, glowing) and lashes its tail (`tail`).
- **Keep.** `goesDark`: the light goes out for two bars at each quarter of its health, so also at the break. The rig has `blinks: true`, so a leap fades in at its new place.

### 10. The Bandleader (`bandleader`), 6 notes

- **Signature: `followSpots`, "Follow spots".** He sweeps three red spots across the stage. Spot k (0, 1, 2) runs a straight line through `target` at bearing `aim + k * PI / 3`. Note n: circle 4 at `onward(target, that bearing, 13 - 26 * (n + k / 3) / last)`. Three circles a note. Answer: leave the middle and stand between two of the three lines.
- **Others.** `downbeat` (the fan that fills), `trumpetsPlease` (the wave with a gap) and `drumBreak` stay. `cuttingContest` stays in `belowHalf`. The round is four phrases, and the light moves every 4 bars, so the signature sits second: it is called as the light's next place is shown, not as it moves.
- **Joints.** `armUpperLeft`, `armUpperRight`, `armLowerLeft`, `armLowerRight` (each with its baton), `head`, `bandLeft`, `bandRight` (the shadow players).
- **Motions.** `followSpots`: ready, three batons point up and apart, the fourth at the floor; strike, the three sweep down along their lines, one step a note. `downbeat`: ready, all four arms high; strike, one arm cuts down for each beam. `trumpetsPlease`: ready, he turns half to his band, lower arms beckon; strike, `bandLeft` and `bandRight` lean forward and glow. `drumBreak`: ready, lower arms drum the air; strike, both come down. `cuttingContest`: ready, batons crossed; strike, he lunges.
- **Half.** The shadows of his band walk off: `bandLeft` and `bandRight` shrink to nothing for good (`turned`). He duels you alone (`cuttingContest`).
- **Keep.** `fleesBoss` and his own timing of the light in `twists/spotlight/rules.ts`.

## Level 6: The Green Return

### 11. The Dust Elephant (`dustElephant`), 3 notes

- **Signature: `earsTrunkFoot`, "Shakes off the dust".** Three blows from three parts of him. Note 0, the ears: two wedges at `aim + PI / 2` and `aim - PI / 2`, spread 0.8, reach 10. Middle notes, the trunk: one wedge along `aim`, spread 0.45, reach 13. `last`, the foot: circle 6 at boss. Answer: stand in front for the ears, to the side for the trunk, and back off for the foot.
- **Others.** `stamp` and `rush` stay: start the dash at `nextDashFrom`. The signature joins as the third phrase.
- **Joints.** `earLeft`, `earRight`, `trunk`, `head`, `tuskLeft`, `tuskRight`, `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `tail`, `dust` (the loose clumps and the three dark lumps inside the ribs).
- **Motions.** `earsTrunkFoot`: ready, both ears fold back flat, `trunk` curls under; strike, ears clap forward, then the `trunk` whips out straight, then a front leg comes down. `stamp`: ready, one front leg high; strike, it lands, `dust` jumps. `rush`: ready, head low, tusks level; strike, the head tosses up.
- **Half.** The dust blows off his bones: `dust` shrinks to nothing for good. The last blow of `stamp` is no longer circle 9 at boss but `ring(boss, 4.5, 10)`: now you can stand against his legs.
- **Keep.** Circles and arcs here scar the floor as before. The three signature marks are smaller than the old last stamp.

### 12. The Hornbill Judge (`hornbillJudge`), 4 notes

- **Signature: `verdict`, "Verdict".** The attack he has, made whole. Each note: a beam 32 x 3 at `hero`, and every earlier beam of this phrase again from the same place. `last`: also circle 5 at `target`, the dock. Answer: the fan is built from where you stood, so walk one way and never turn back; leave the dock.
- **Others.** `feathers` (starburst 9) stays. `peck` stays in `belowHalf`.
- **Joints.** `neck`, `head` on `neck` (beak, casque and the wig of curls), `wig` on `head`, `wingLeft`, `wingRight`, `gavel` on `wingRight`.
- **Motions.** `verdict`: ready, the `neck` draws back and the `gavel` rises higher with each note; strike, the beak stabs along the new beam; on the last the `gavel` comes down. `feathers`: ready, both wings wrap round him; strike, they fling open. `peck`: ready, `neck` straight up; strike, it drives down, `hop` 1.5.
- **Half.** His `wig` falls off (`sheds`). He hops down and pecks (`peck`).
- **Keep.** Lines do not scar the floor, so this fight stays as green as it is now.

### 13. The Termite Mother (`termiteMother`), 5 notes

- **Signature: `march`, "The march".** Her soldiers march out of the nest in a widening square. Start at `onward(boss, aim, 5)`. Note n: a beam 3 wide from the end of the side before, along `aim + PI / 2 + n * PI / 2`, with length 8, 8, 14, 14, 20 (then 20, 26). Each side ends inside the arena less 2: cut it short if not. Answer: the next side is the brightest. Cross a side after it has landed, or stay inside the turn.
- **Others.** `brokenKick`, `tunnels` and `brood` (in `belowHalf`) stay.
- **Joints.** `head`, `jawLeft`, `jawRight`, `armLeft`, `armRight`, `wingLeft`, `wingRight`, `abdomen` (the five swollen parts), `litter`, `bearers` (all six).
- **Motions.** `march`: ready, she rears her head and both arms point the way of the first side; strike, the arms chop to each new side and the `abdomen` pulses. `brokenKick`: ready, `bearers` crouch; strike, the `litter` bucks and both jaws snap. `tunnels`: ready, head down to the floor; strike, jaws open wide. `brood`: ready, `abdomen` swells to 1.3; strike, it squeezes flat.
- **Half.** Her `litter` breaks and the `bearers` scatter (`sheds` the litter, the bearers shrink to nothing). She lies on the floor and stops walking: `step` returns no movement below half. The march now always starts from that place.
- **Keep.** `guards` (3 footmen) and `summons` with `brood`: wrap the same `brood` function in `move`, because the summon is found by the function itself. The hidden hero Oda is in this realm, not in the arena.

### 14. The Locust King (`locustKing`), 5 notes

- **Signature: `plague`, "The cloud splits".** One cloud bursts, and every part bursts again. Note 0: circle 6 at `target`. Note 1: two circles 4.5 at 5 to each side of it, across `aim`. Note 2: four circles 3.2, each 4 from those along `aim` and against it. Note 3: eight circles 2.3, each 3 from those across `aim`. `last`: the cloud comes back together, circle 6 at `hero`. Answer: after the first burst the middle is the safe place; leave it before the last note.
- **Others.** `swarmLine` (the wall of locusts) and `scatter` stay. `bow` stays in `belowHalf`.
- **Joints.** `throne` (all of it), `armLeft`, `armRight`, `legLeft`, `legRight`, `head`, `crown`, `clinging` (every loose locust on limbs and chest).
- **Motions.** `plague`: ready, he lifts both arms and the `clinging` locusts lift 1 off him; strike, his arms throw apart, wider with each note, and on the last they clap. `swarmLine`: ready, one arm points past you; strike, it sweeps across. `scatter`: ready, he shakes, `clinging` spread; strike, he stamps a foot. `bow`: ready, he stands; strike, a deep bow with both arms back.
- **Half.** Half his locusts leave him: `clinging` shrinks to nothing for good and the `crown` falls (`sheds`). What is left is thin, and it bows (`bow`).
- **Keep.** The circles of `plague` add up to about the ground of one old `scatter`, so the floor is scarred as much as now.

### 15. The Withered One (`witheredOne`), 6 notes

- **Signature: `rootsClose`, "The roots close".** Three roots come in from the wall and meet where you stood. Root k starts on the rim at bearing `aim + PI + (k - 1) * 2.1` from `target`, at most 25 away, and runs straight to `target`. Each note but the last: the next part of each root, 3 wide, in equal parts. `last`: circle 5 at `target`. Answer: leave the middle early, through one of the three gaps.
- **Others.** `spokes` (the six turning roots, was "roots"), `drink` and `fallingBranches` stay. `hunger` stays in `belowHalf`: dashes from `nextDashFrom`.
- **Joints.** `rootFrontLeft`, `rootFrontRight`, `rootMiddleLeft`, `rootMiddleRight`, `rootBackLeft`, `rootBackRight`, `armLeft`, `armRight` (the low branches with claws), `crownLeft`, `crownRight` (the high branches), `head`, `heart` (the hole and its ember).
- **Motions.** `rootsClose`: ready, it drives three roots into the ground and sinks 0.6, the `heart` glows; strike, both arms pull in toward its chest, a little more each note, and close on the last. `spokes`: ready, it lifts on its roots; strike, the whole body turns one step. `drink`: ready, `heart` opens to 1.4; strike, it shuts. `fallingBranches`: ready, both crowns shake; strike, they whip down. `hunger`: ready, roots gather under it; strike, they throw it forward.
- **Half.** Its crown of dead branches breaks off (`sheds` `crownLeft` and `crownRight`), it pulls its roots out and comes for you (`hunger`).
- **Keep.** `floodsAtHalf` in `twists/regrowth/fight.ts` turns the floor to ash at half health, called 3 bars before. It reads the health itself, so it starts in the same bar as the stagger. Good: leave it.

## Level 7: The Stone Carnival

All five need shared code 2. No signature mark here is wider than 7, so the dance line is cut about as much as now.

### 16. The Stone Condor (`stoneCondor`), 4 notes

- **Signature: `glide`, "Glide".** It glides over you, and its swept wings are the mark. `p(n) = onward(boss, aim, 7 * n)`. Note n: two lines from `p(n + 1)`, each 11 x 3, along `aim + PI - 1` and `aim + PI + 1` (a chevron that points the way it flies), `riding` to `p(n + 1)`. Answer: step through where a chevron has landed, or go out past a wing tip.
- **Others.** `wingbeat` (the two wide beams) and `drop` stay. The signature joins as the third phrase.
- **Joints.** `wingLeft`, `wingRight`, `wingTipLeft`, `wingTipRight` (the outer two slabs of each), `neck`, `head` on `neck`, `tail`, `legs`.
- **Motions.** `glide`: faces `start`. Ready, both wings sweep back to the chevron's angle, `root` 1.5 up and tilted forward; strike, the wings dip on each note and the body drops 0.5. `wingbeat`: ready, one wing swings back like a door; strike, it slams shut forward. `drop`: ready, `root` 2 up, wings folded; strike, wings open, `legs` forward, squash.
- **Half.** A wing cracks at the root and hangs folded (`turned`), and `wingTipLeft` falls (`sheds`). It can no longer glide: the four chevrons of `glide` become four hops, `leap` circles 3.5 at `p(n + 1)`.
- **Keep.** `flies: true`. In this realm a mark cuts only the dancers it hits.

### 17. The Toll Bull (`tollBull`), 4 notes

- **Signature: `hornsInTheWall`, "Horns in the wall".** He charges all the way to the wall and sticks there. Note 0: dash 5 wide from `nextDashFrom` along `aim`, as long as the way to the wall less 2 (the Dragon's `wayToWall`). Later notes but the last: the wall's stones fall, circle 3 at the end of the dash moved 6 along the rim, left then right. `last`: he tears free, circle 6 at the end of the dash. Answer: step aside, then use the bar he is stuck for. It is the time to close a ring round him.
- **Others.** `pay` (charge, stamp, charge, stamp: dashes from `nextDashFrom`) and `change` (the slow spokes of coins) stay. The signature joins as the third phrase.
- **Joints.** `head` (with eyes and nose ring), `hornLeft`, `hornRight` on `head`, `gate` (the bars in his chest), `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `tail`.
- **Motions.** `hornsInTheWall`: faces `start`. Ready, he paws with one front leg and lowers the `head` to the floor; strike, the `head` drives forward and the back legs fly up; then the body shakes from side to side with the `head` held still; on the last the `head` rips up. `pay`: ready, head low; strike on a dash, stretched long; on a stamp, both front legs down. `change`: ready, the `gate` lifts; strike, it drops and glows.
- **Half.** `hornLeft` snaps off and stays behind (`sheds`). With one horn he cannot stick: the charge stops 6 short of the wall, no stones fall, and the middle notes are circle 5 at his own feet.
- **Keep.** He is rooted for the rest of the bar after the dash, as every caller is. That is what "stuck" means; no new rule.

### 18. The Silent Float (`silentFloat`), 5 notes

- **Signature: `procession`, "The procession turns".** The attack it has, with a corner. Two rows of marchers line a street 8 wide that leads from the float to `target` and there turns a quarter turn, to the side given by `roll`. Note n: three circles 3.2 on each side of the street, 5 apart, starting `5 * n` along it. The street is 14 long before the corner and runs on after it. Answer: stay in the street and turn the corner with it.
- **Others.** `streamers` stays. `runaway` stays in `belowHalf`: dash from `nextDashFrom`. The signature replaces the straight procession.
- **Joints.** `head` (the giant head), `jaw` (the two bars and the strip of the mouth), `nails` (all five), `crown` (the plumes on the head), `plumesBack`, `wheels` (all six).
- **Motions.** `procession`: faces `start`. Ready, the `head` turns to the side of the corner and the `crown` plumes stand up; strike, the `head` nods on each note and the `wheels` rock. `streamers`: ready, the `head` tips back; strike, it throws forward and `plumesBack` fan. `runaway`: ready, it rolls back 1; strike, it pitches forward with `wheels` spinning.
- **Half.** The `nails` fly out (`sheds`) and the `jaw` falls open for good (`turned`). It runs away with itself (`runaway`).
- **Keep.** `guards` (3 footmen). The body is 8 long and it keeps 11 away: no move brings it nearer to the hero than now, so it does not hide him more.

### 19. The Obsidian Jaguar (`obsidianJaguar`), 5 notes

- **Signature: `shatter`, "Shatter".** It lands, breaks into shards and comes back together. Note 0: `leap` circle 4 at `target`. Note 1: five lines 8 x 1.6 from 4 out, at `aim + k * 1.257`. Note 2: five circles 2.2 at the ends of those lines, 12 out. Note 3: the five lines again. `last`: circle 4 at `target`. With fewer notes drop note 3, then note 2. Answer: stand between two rays, and keep out of the middle at both ends of the phrase.
- **Others.** `pounce` and `claws` stay. `nightGlass` stays in `belowHalf`.
- **Joints.** `head`, `tail`, `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `chest`, `haunch`, `cracks` (all the gold lines).
- **Motions.** `shatter`: ready, it crouches flat and the `cracks` glow; strike on note 1, `head`, `tail`, `chest`, `haunch` and one leg fly out along the five rays (`at`); on note 2 they land at the ends; on note 3 they slide back; on the last it is whole and squashed. `pounce`: ready, haunches up; strike, front legs out, `hop` 1.5. `claws`: ready, one front leg high; strike, it rakes down. `nightGlass`: ready, it arches; strike, all parts jump out 0.5 and back.
- **Half.** Its `tail` shatters for good (`sheds`) and the `cracks` blaze (`turned`). It bursts into night glass (`nightGlass`). In `shatter` the fifth ray is then carried by a back leg.
- **Keep.** Dancers strike twice as hard in this realm; nothing to change.

### 20. The Silent King (`silentKing`), 6 notes

- **Signature: `calendar`, "Counts the days".** The ring of days goes round, and the year ends in the middle. The ring lies round the King, from 9 to 16 out, in twelve days of `PI / 6` each. Each note but the last: the next two days, `arc(centre, aim + (n + 0.5) * PI / 3, PI / 6, 9, 16)`, going round to the side given by `roll`. `last`: circle 9 at the centre. Answer: walk round ahead of the count, or stand inside the ring and step out into it at the end.
- **Others.** `stare`, `beStill` and `standsUp` (in `belowHalf`: dashes from `nextDashFrom`) stay. The signature replaces the old `calendar` of circles.
- **Joints, seated model.** `armLeft`, `armRight` (hands over the ears), `head`, `calendar` (the wheel on the throne's back), `days` on `calendar` (the twelve blocks). **Standing model:** `armLeft`, `armRight`, `fistLeft`, `fistRight`, `legLeft`, `legRight`, `head`.
- **Motions, seated.** `calendar`: faces nothing. Ready, the `calendar` wheel turns one day and the `days` glow in turn; strike, it jolts a step; on the last he bows his `head`. `stare`: ready, the `head` turns to one side; strike, it sweeps a step. `beStill`: ready, one hand leaves its ear and rises flat; strike, it presses down. **Standing.** `calendar`: he points back at his throne with one arm; strike, the fist closes. `stare`: the same with the whole body. `beStill`: both fists come down. `standsUp`: ready, he leans and one leg drags back; strike, a stride, `hop` 0.8.
- **Half.** As now: he calls for silence, the line turns to stone, and he stands up from his throne. The throne with the calendar stays behind. Below half the `calendar` is counted round the throne, not round him: keep that place on the first phrase below half.
- **Keep.** `risen` and `leftBehind` in `look.ts`, drawn by shared code 1. `silencesTheLine` in `twists/ringDance/realmRules.ts` reads the health itself and calls the silence two bars ahead; the stagger starts on the next boss bar and he stands one bar later. The two clocks are separate, so he can stand a bar before or after the line turns to stone. The builder must look at that once. Health 36,000.

## Level 8: The Road of the North Wind

### 21. The White Elk (`whiteElk`), 4 notes

- **Signature: `caught`, "Caught in his antlers".** His antlers grow along the floor and close round you. Note 0: two main beams from the boss, 22 x 2, along `aim - 0.3` and `aim + 0.3`. Later notes: one tine each, a line 7 x 1.8 that starts on a main beam and points inward across the gap: on the left beam 9 out, on the right beam 14 out, on the left beam 19 out. `last` also closes the end: a line across the two beam tips. Answer: the main beams land first and are then safe to cross, so step out over one, or back away down the gap.
- **Others.** `antlers` (the fans of beams) and `gallop` stay: dashes from `nextDashFrom`. The signature joins as the third phrase.
- **Joints.** `neck`, `head` on `neck`, `antlerLeft`, `antlerRight` on `head`, `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `tail`.
- **Motions.** `caught`: ready, the `head` goes down until the antlers touch the floor, and they spread; strike, each antler twists inward on its note, and on the last both close. `antlers`: ready, `head` low and to one side; strike, it sweeps to the other. `gallop`: ready, he rears 0.8; strike, stretched flat, then all four hooves down.
- **Half.** `antlerLeft` snaps and hangs (`turned`: turned down, its glow out). Every beam on that side reaches half as far: the left main beam of `caught` is 11 long with one tine, and the left beams of `antlers` are 15.
- **Keep.** The gale lengthens only the dashes of ordinary creatures, so his gallop is as long as now.

### 22. The Cold Smith (`coldSmith`), 4 notes

- **Signature: `forging`, "Forging".** He draws a blade out across the floor, through where you stood. Note 0: circle 3.5 at `target`, the billet. Later notes: a beam 3 wide from `target` along `aim`, longer with each blow, 8 then 16 (then 24). `last`: the quench, the whole blade again, 24 x 4, and circle 3.5 at its tip. Answer: get off the line through the billet, to the side.
- **Others.** `anvil` and `sparks` stay. `bellows` stays in `belowHalf`.
- **Joints.** `hammerArm`, `hammerHead` on `hammerArm`, `clawArm`, `bellows` (the five folds), `head`, `chimneys`.
- **Motions.** `forging`: ready, the `clawArm` reaches out to the billet and the `hammerArm` goes up behind his head; strike, the hammer comes down on each note and the `clawArm` pulls back a step; on the last both arms lift and the `bellows` squeeze. `anvil`: ready, hammer high; strike, down, the body follows. `sparks`: ready, hammer drawn to the side; strike, he strikes his own chest plate. `bellows`: ready, the `bellows` stretch taller with each note, he leans back; strike, they slam flat and he leans in.
- **Half.** The `hammerHead` flies off the shaft (`sheds`) and the `bellows` stay swollen and lit (`turned`). He blasts (`bellows`). The blows of `anvil` and `forging` are struck with the bare shaft: the marks stay.
- **Keep.** The wind turns in this realm's fight; no mark of his has width 5.

### 23. The Wolf Mother (`wolfMother`), 5 notes

- **Signature: `heels`, "Snaps at your heels".** The marks are always behind you, so the only way out is toward her. Each note but the last: `arc(hero, bearing from boss to hero, 1.3, 1.5, 6.5)`, a crescent round the far side of where you stand. `last`: the bite, a wedge from the boss at `hero`, spread 0.4, reach 9. Answer: take a step toward her on every note, then aside.
- **Others.** `circleThePrey` and `bite` (dashes from `nextDashFrom`) stay. `howl` stays in `belowHalf`.
- **Joints.** `neck`, `head` on `neck`, `jaw` on `head`, `legFrontLeft`, `legFrontRight`, `legBackLeft`, `legBackRight`, `tail`, `hackles` (the four spikes on her back).
- **Motions.** `heels`: ready, she goes low, `head` under her shoulders, `hackles` up; strike, a short snap of the `jaw` and a half step to the side on each note; on the last she lunges with the `jaw` wide. `circleThePrey`: ready, crouch; strike, stretched in the air, `hop` 2. `bite`: ready, `head` low and still through the silent notes; strike, the `jaw` shuts. `howl`: ready, she sits; strike, `head` straight up, `jaw` open, `tail` out.
- **Half.** She goes on three legs: `legFrontLeft` stays lifted (`turned`). She no longer leaps round you: the marks of `circleThePrey` are slams, not leaps, so she stays where she is. She howls for the pack (`howl`).
- **Keep.** `guards` (3 footmen), and `summons` with `howl` found by the function itself: wrap the same function. `summonPoint` in `twists/northernGale` puts the pack upwind.

### 24. The Aurora Whale (`auroraWhale`), 5 notes

- **Signature: `curtain`, "Curtain of light".** One long wave of aurora is laid across the ice. Its axis runs across `aim`, 5 nearer to the whale than `target`. Note n: `arc(c(n), aim or aim + PI in turn, PI / 2, 3.5, 6.5)`, with `c(n)` on the axis, `10 * (n - last / 2)` from its middle. The middle piece bends away from the whale, through `target`. The pieces land from one end to the other. Answer: step through a piece that has landed, or stand in a bay of the wave.
- **Others.** `song` (the opening rings) and `fluke` stay. `breach` stays in `belowHalf`.
- **Joints.** `finLeft`, `finRight`, `flukes`, `tail` (with `flukes` on it), `jaw`, `horn` (the spike and light on her brow), `lights` (the row of lights on each side).
- **Motions.** `curtain`: faces `start`. Ready, she rolls a quarter to one side and lifts that fin high; strike, the fin sweeps down and the other comes up, side to side with the pieces, and the `lights` run along her. `song`: ready, `jaw` opens, she sinks 0.5; strike, the body swells on each note. `fluke`: ready, the `tail` winds to one side; strike, it sweeps. `breach`: ready, she dives 1.5 down; strike, she comes up nose first, `hop` 2.
- **Half.** The `horn` on her brow breaks off (`sheds`) and she rolls onto her back for good (`turned`: `root` rolled half a turn). Belly up, she breaches (`breach`).
- **Keep.** `flies: true`. Health 20,000. She does not ride in the signature, because her body is 12 long and would cover the hero.

### 25. The Old North Wind (`oldNorthWind`), 6 notes

- **Signature: `handOfFrost`, "Hand of frost".** He lays his hand on the ground. Note 0: the palm, circle 5 at `target`. Notes 1 to `last - 1`: one finger each, a line 10 x 2.2 from the palm's far edge along `aim - 0.6`, `aim - 0.2`, `aim + 0.2`, `aim + 0.6`. `last`: the hand closes, `arc(target, aim, 0.8, 5, 15)`, all the fingers at once. Answer: leave the palm, then leave the fan of fingers to the side or toward him.
- **Others.** `breath` and `hail` stay. `looksUp` stays in `belowHalf`: dashes from `nextDashFrom`. The signature replaces `fingersOfIce`, the wheel of four beams.
- **Joints, bent model.** `armLeft`, `armRight`, `handLeft`, `handRight`, `head`, `beard`, `storm` (the cloud under him), `back` (the spikes and the hump). **Risen model:** `armLeft`, `armRight`, `handLeft`, `handRight`, `head`, `beard`, `storm`.
- **Motions, bent.** `handOfFrost`: ready, `armRight` reaches forward and down, `handRight` spread; strike, it presses flat, then one icicle of the hand jabs for each finger, and on the last the hand shuts. `breath`: ready, he draws up 0.8 and the `beard` lifts; strike, he bows and the `beard` streams forward. `hail`: ready, both arms shake overhead; strike, they drop. **Risen.** The same three with both arms, and `looksUp`: ready, arms wide, `head` back; strike, he throws himself forward.
- **Half.** As now: he straightens, looks up, and leaves his ring of ice behind (`risen`, `leftBehind`).
- **Keep.** `breath` must stay a `beam` of width exactly 5 from this boss: `bendCalls` in `twists/northernGale/calls.ts` finds it by that and turns it down the wind. No other mark of his may be a beam 5 wide. `breakStones` breaks a stone at each sixth of his health. `flies: true`. Shared code 1.

## Level 9: The Drowned Kingdom

### 26. The Hermit King (`hermitKing`), 2 notes

- **Signature: `rake`, "Rake".** A claw comes down, then drags through the sand after you. Note 0: circle 4 at `target`. Later notes: a line 12 x 3 from the end of the mark before toward `hero`. Answer: after the slam, do not run straight on: the furrow follows the way you went, so turn.
- **Others.** `clawSlam`, `doubleClaw` and `sidle` (the sideways charge, dashes from `nextDashFrom`) stay. The round becomes four phrases, 8 bars, which divides the tide's 32: nothing is lost, because the tide never stops a call.
- **Joints.** `clawLeft`, `clawRight`, `legs` (the six walking legs), `eyes` (the two stalks), `tower`, `towerTop` on `tower` (upper storey, roof, crown and the side turret).
- **Motions.** `rake`: ready, one claw straight up, the body tilted under it; strike, it slams, then the crab steps sideways with the claw held in the sand. `clawSlam`: ready, both claws up and open; strike, down and shut. `doubleClaw`: ready, claws crossed; strike, they fly apart. `sidle`: faces `start`. Ready, he turns side on and the `legs` bunch; strike, stretched sideways.
- **Half.** The `towerTop` breaks off and lies on the strand (`sheds`). He no longer comes at you: `step` takes him sideways round the hero at his usual distance, half as fast as he walks.
- **Keep.** The boss is never slowed by water.

### 27. The Eel Bride (`eelBride`), 3 notes

- **Signature: `knot`, "Ties the knot".** A loop on your left, a loop on your right, then she pulls it tight. Note 0: `ring(left, 3, 5.5)` with `left` 5.5 from `target` across `aim`. Middle notes: the same ring at `right`, 5.5 to the other side. `last`: a beam 24 x 3 through both centres, with `target` in its middle. Answer: the two loops cross where you stood. Step into the eye of a loop, then off the line.
- **Others.** The three fans stay, named `veil` (three beams), `train` (five beams) and `vows` (six spokes and a slam).
- **Joints.** `head` (with the crown), `jaw`, `veil` (the long sheet, the side pieces and the collar), `tail` (the last three parts of the body), `tailTip` on `tail`.
- **Motions.** `knot`: ready, the `tail` swings out to one side and the `head` to the other; strike, the `tail` whips a loop, then the `head` does, and on the last the whole body snaps straight along the line. `veil`: ready, she rears, the `veil` lifts behind; strike, the `head` darts. `train`: ready, she coils tight; strike, the `veil` spreads wide. `vows`: ready, `head` up, `jaw` open; strike, a full turn of the body.
- **Half.** Her `veil` tears off and drifts down (`sheds`). Bare, she lunges: the slams of `vows` become `leap` circles that carry her to you.
- **Keep.** `flies: true`.

### 28. The Dead Crew's Captain (`deadCaptain`), 3 notes

- **Signature: `swing`, "Swings across".** He swings in on a rope and cuts where he passes. The path is a shallow curve from the boss to a point as far beyond `target` as he is before it (at least 8, at most 16 each way), bent 4 to the side given by `roll` so that it passes through `target`. Each note but the last: the next part of the curve as an `arc` 5 wide, `riding` along it with three points a part. `last`: circle 4.5 where he lands. Answer: step off the curve, and not to where it ends.
- **Others.** `mortarAndLeap`, `flankBroadside` and `powderBurst` (the starburst) stay. The signature replaces the front `broadside`, which is the Pale Widow's attack.
- **Joints.** `swordArm` with the sabre, `pistolArm`, `pegLeg`, `leg`, `head` (with the hat), `mast` (mast, yard and sail).
- **Motions.** `swing`: faces `start`. Ready, `swordArm` goes straight up as if to a rope, the legs lift, `root` 1.5 up; strike, the body leans far into the curve and the sabre cuts across; on the last he lands on the `pegLeg`, squashed. `mortarAndLeap`: ready, `pistolArm` points up; strike, it kicks; for the leap, knees up. `flankBroadside`: ready, he points the sabre to the side the guns are on; strike, it chops down. `powderBurst`: ready, he hunches; strike, arms and `mast` fling out.
- **Half.** His `pegLeg` snaps off (`sheds`). He can no longer leap: the last note of `mortarAndLeap` is a pistol shot, a beam 24 x 2 at `hero`. He hops on one leg (`turned`: leans on the sabre). The swing stays.
- **Keep.** He keeps 12 away; the swing is his only way in.

### 29. The Choir of Shells (`shellChoir`), 4 notes

- **Signature: `spiral`, "The spiral".** The sound winds out of the shell as the shell is wound. Note n: `arc(boss, aim + PI + n * PI / 2, PI / 4, 4 + 3.2 * n, 7.2 + 3.2 * n)`, going round to the side given by `roll`. Four pieces make one full turn, from 4 out to 20 out, and the last piece lies on the hero's side. Answer: stand a quarter turn ahead of it and inside its next piece, or walk round behind it.
- **Others.** `closingRings`, `threeMouths` (the turning beams) and `roundYou` stay. The signature replaces the fourth phrase, the opening ring with shots. The round stays four phrases.
- **Joints.** `mouthFront`, `mouthLeft`, `mouthRight`, `spire` (the top cone and its pearl), `fanLeft`, `fanRight` (the two shell fans behind), `whorlLow`, `whorlMiddle`, `whorlHigh` (the three stages of the shell).
- **Motions.** `spiral`: faces nothing. Ready, the three whorls twist against each other and the `spire` sinks; strike, they unwind a quarter turn a note, from the lowest up, and the `spire` rises. `closingRings`: ready, all three mouths open wide; strike, they shut one after another. `threeMouths`: ready, mouths pull in; strike, they push out and glow, the shell turns a step. `roundYou`: ready, the fans fold; strike, they spread.
- **Half.** `mouthLeft` cracks and falls silent (`sheds`). `threeMouths` has two beams, not three.
- **Keep.** The hidden hero's diving bell is in this realm, outside the arena.

### 30. The Tide King (`tideKing`), 5 notes

- **Signature: `springTide`, "Spring tide".** He calls the sea in over the whole hall, and then strikes the last dry ground. Each note but the last: `ring(arena middle, hollow, 27)` with `hollow` going from 22 down to 8 in equal steps: 22, 17.3, 12.7, 8. Every ring reaches the wall again, so the flood only grows. `last`: circle 8 at the arena's middle. Answer: go to the middle with the water, and break out into the flood on the last note.
- **Others.** `followingSlams`, `spray` (the starburst) and `greatBeam` stay. The signature replaces the fourth phrase, the fan with a slam.
- **Joints.** `armLeft`, `armRight`, `trident` on `armRight`, `head`, `crown` on `head`, `ribs`, `wave` (the cone and crests he stands on), `cloak`.
- **Motions.** `springTide`: faces nothing. Ready, he lifts the `trident` level over his head with both arms and the `wave` swells; strike, the `trident` rises a step on each note, and on the last he drives it down point first. `followingSlams`: ready, `armLeft` up, fist shut; strike, down. `spray`: ready, the `wave` pulls in under him; strike, it bursts out to 1.4. `greatBeam`: ready, the `trident` drawn back; strike, thrust forward.
- **Half.** His `crown` falls into the water (`sheds`) and the bones show: `cloak` and `wave` shrink to half (`turned`). He can no longer call the whole sea: each ring of `springTide` is only the half of the hall the hero stands in, `arc(arena middle, bearing to target, PI / 2, hollow, 27)`. The far half stays dry, and the last circle stays.
- **Keep.** `guards` (3 swarmlings). At real high tide the dry middle has radius 17, so the third ring then falls on ground that is still dry: the two floods are meant to be read together.

## Level 10: The Serpent's Back

### 31. The Caravan (`caravan`), 2 notes

- **Signature: `baggage`, "Baggage".** It throws its load behind you, then charges you into it. Note 0: three circles 3, 6 apart in a row across `aim`, 6 beyond `target`. Later notes: a dash 4.5 wide from `nextDashFrom` to that row. Answer: the way back is shut, so leave to the side.
- **Others.** `trail`, `flanks` (the beams from both flanks) and `unload` stay. The round becomes four phrases, 8 bars. The ground turns every 16 bars and stops no call.
- **Joints.** `neck`, `head` on `neck`, `legsLeft`, `legsRight` (three each), `tower`, `towerTop` on `tower` (the upper room, roof and flag), `bales` (the two rolls at the back).
- **Motions.** `baggage`: ready, it bucks: back end up, `bales` lift off; strike, they are thrown, then the `neck` goes down and it runs. `trail`: ready, back end lifts; strike, it drops. `flanks`: ready, the `tower` leans to one side; strike, to the other. `unload`: ready, it kneels on the front legs; strike, it stands.
- **Half.** The `towerTop` slides off (`sheds`). No archers are left up there: the beams of `flanks` reach 10, not 26, as kicks of the legs.
- **Keep.** The ground does not carry a boss that dashes or has just called.

### 32. The Two Dancers (`twoDancers`), 3 notes, two bodies

- **Signature: `wheel`, "The wheel".** They take hold across you and turn, with you at the hub. Note n: a beam 20 x 2.4 through `target`, with `target` in its middle, along `aim + n * PI / 3`. The dancer whose note it is is `riding` to its end of that line, 9 from `target`, and the two take the notes in turn. Answer: step out of the hub into one of the six gaps.
- **Others.** `rushes` and `rushAndSparks` (dashes from `nextDashFrom`) and `flourish` (twin beams and a slam) stay. The signature joins as the fourth phrase.
- **Joints, the Blade.** `swordArm` with the blade, `freeArm`, `legs`, `head` (with the hat), `sash`. **The Cape:** `armLeft`, `armRight`, `cape` (both sheets), `skirt`, `head`.
- **Motions, the Blade.** `wheel`: ready, `swordArm` straight out toward the other dancer, body side on; strike, a long step and the blade sweeps down. `rushes`: ready, the blade drawn back; strike, a full lunge. `flourish`: ready, the blade up; strike, a cross cut. **The Cape.** `wheel`: ready, one arm out, the `cape` held wide; strike, the `cape` sweeps round. `rushes`: ready, the `cape` across the body; strike, thrown open. `flourish`: ready, a spin begins; strike, the `skirt` flares.
- **Half.** The blade snaps and the `cape` is torn off (`sheds`, one from each). The twin beams of `flourish` become one short rush by each, a dash 10 x 2.4.
- **Keep.** `mostAtOnce: 2`, `opposes: true`, the `twin` model. Shared code 1. `calling[n % 2]` gives the notes in turn, and the first dancer gets the extra one.

### 33. The Rose Mantis (`roseMantis`), 3 notes

- **Signature: `reap`, "Reaps".** Her scythes cut two crescents at arm's length, so the safe place is against her. Note 0: `arc(boss, aim - 0.75, 0.75, 4, 10)`. Middle notes: the same at `aim + 0.75`. `last`: both at once, `arc(boss, aim, 1.5, 4, 10)`. Answer: step in close, inside 4, or back beyond 10.
- **Others.** `quarters` (the cross of beams), `leap`, `shears` (the two narrowing beams) and `quartersAndLeap` stay. The round becomes five phrases.
- **Joints.** `scytheLeft`, `scytheRight`, `head`, `petalsLeft`, `petalsRight` (three each), `abdomen`, `legs`.
- **Motions.** `reap`: ready, both scythes folded high in front, she sways; strike, one scythe sweeps out and round, then the other, then both. `quarters`: ready, scythes crossed over her `head`; strike, cut apart, and she turns a step. `leap`: ready, `petalsLeft` and `petalsRight` open; strike, she lands with the scythes down. `shears`: ready, scythes wide; strike, they close.
- **Half.** Her petals fall and lie in the court (`sheds` both). Without wings she no longer leaps: the `leap` circles of `leap` and `quartersAndLeap` become lunges, a dash 12 x 3 from `nextDashFrom`. `step`: she stalks to 4 from the hero.
- **Keep.** Within 4 of her the hero is 1.3 clear of her body: the signature's safe place is real.

### 34. The Swallowed God (`swallowedGod`), 4 notes

- **Signature: `shrineLines`, "The shrine stands still".** He plants his fists, and the old lines of the shrine light up: they do not turn with the floor. Note n: a beam 54 x 3.2 through the arena's middle, from wall to wall, along `first + n * PI / notes`, with `first` from `roll`. Answer: stand in a gap between the lines, and walk against the floor, which carries you into the next one.
- **Others.** `walkingSlam`, `twoPaths` and `standingStones` (the ring of eight) stay. The signature replaces the fourth phrase, the slam with side beams.
- **Joints.** `head` (block, crown and eyes), `fistLeft`, `fistRight`, `armLeft`, `armRight`, `gullet` (the ring of teeth and flesh at his foot), `chest`.
- **Motions.** `shrineLines`: faces nothing. Ready, both fists rise to his shoulders and the lit eye glows; strike, one fist and then the other drives into the floor, and stays there. `walkingSlam`: ready, he tips back; strike, he tips forward and a fist lands. `twoPaths`: ready, fists apart; strike, both down. `standingStones`: ready, the `head` turns a quarter; strike, the `gullet` teeth snap up.
- **Half.** His `head` rolls off (`sheds`). Blind, his steps wander: the marks of `walkingSlam` and `twoPaths` lie 0.35 to the left and right of the hero's bearing in turn.
- **Keep.** The hidden hero's coffin is in this realm, outside the arena.

### 35. The World Serpent (`worldSerpent`), 5 notes

- **Signature: `backRises`, "Its back rises".** A length of the serpent comes up under your feet, along the way the ground turns. Each note: `arc(arena middle, bearing from the middle to hero, 0.9, d - 2, d + 2)`, with `d` the hero's distance from the middle, at least 5. Answer: the floor carries you along the band, never out of it. Step toward the middle or away from it.
- **Others.** `fans`, `venom` and `crownBurst` (the starburst) stay. The signature replaces the fourth phrase, the mix of the other three.
- **Joints.** `neck`, `head` on `neck`, `jaw` on `head`, `hood`, `hornLeft`, `hornRight`, `crest` (the five spikes), `collar` (the ring of stones it rises from).
- **Motions.** `backRises`: ready, the `head` sinks 2 into the `collar` and the `hood` folds; strike, the `hood` flares and the `collar` stones jump on each note. `fans`: ready, the `neck` sways back, `hood` wide; strike, a strike forward with the `jaw` open. `venom`: ready, `head` up, `jaw` shut; strike, the `jaw` drops and it spits down. `crownBurst`: ready, the `crest` glows, `head` bowed; strike, the `head` snaps up.
- **Half.** Its horns and crest break off (`sheds`) and the `hood` stays spread (`turned`). `crownBurst` is gone: in its place the head strikes, a beam 30 x 4 at `hero` on every second note.
- **Keep.** The wheel turns one way inside 13.5 of the middle and the other way outside. A band at `d` near 13.5 lies on both, which carry the hero opposite ways: the builder must look at that place once.

## Level 11: The Valley of Echoes

The valley repeats the calls of bars 0, 4, 8 and so on. All five bosses keep a round of four phrases, so the first and third phrase of each round are repeated two bars later and the second and fourth never are. The order below is chosen for that. The repeat shows at most five marks and never a ride.

### 36. The Stone Chorus (`stoneChorus`), 3 notes, three bodies

- **Signature: `triad`, "Triad".** Each stone sings to the next, and the three notes draw a triangle. The stone whose note it is sends a beam 2.2 wide to the place of the next living stone. With two stones left the beam goes there and back. With one left it goes 20 toward `hero`. Answer: inside the triangle and outside it are safe; the sides are not.
- **Others.** Round: `triad`, `canon` (a slam at hero, was first), `steps` (the slams at 6, 11 and 16), `hum` (the ring of five). The signature replaces the single `beam`. Repeated by the valley: `triad` and `steps`.
- **Joints.** `mouth` (the throat, the light in it and both lips), `cap` (the top stone and its spike), `armLeft`, `armRight`, `foot` (the base and its teeth).
- **Motions.** `triad`: ready, the stone turns to the next stone and its `mouth` opens; strike, the `mouth` stretches wide and glows, and the stone leans back. `canon`: ready, it rocks back on its `foot`; strike, it rocks forward, `hop` 0.6. `steps`: ready, `armLeft` and `armRight` lift; strike, they drop. `hum`: ready, it sinks 0.3; strike, the `cap` lifts 0.5 and turns.
- **Half.** Their caps break off (`sheds` `cap`, each stone where it stands). From then on they stand round you: `step` takes stone k to `onward(hero, age * 0.1 + k * 2.09, 10)`, at most at walking pace, so the triangle is always drawn round the hero.
- **Keep.** `mostAtOnce: 3`, health 370 each. The half is counted on the three together. `calling[n % 3]` gives one note to each.

### 37. The Splinter (`splinter`), 3 notes

- **Signature: `prism`, "Prism".** One beam goes in, and colours come out where you stood. Note 0: a beam 2.4 wide from the boss to `target`. Middle notes: two beams 18 x 2 from `target` along `aim - 0.55` and `aim + 0.55`. `last`: one beam 18 x 2 from `target` along `aim`, and circle 3.5 at `target`. Answer: step aside before the first beam, and not onward along it.
- **Others.** Round: `prism`, `fourPoints` (starburst 4), `shards` (starburst 6 and a slam), `ninePoints` (starburst 9 and a slam). The signature replaces the plain starburst of 6. Repeated by the valley: `prism` and `shards`.
- **Joints.** `core` (the ball and its eye), `points` (the six long spikes), `pointsOdd` on `points` (every second one), `thorns` (the six short spikes), `halo` (the ring and the twelve lights).
- **Motions.** `prism`: ready, all `points` fold forward into one spear toward the hero; strike, the spear stabs, then the `points` spring open to three, and the `halo` glows a step brighter each note. `fourPoints`: ready, `points` pull in to half; strike, they shoot out, the whole star turns a step. `shards`: ready, one point aims down; strike, it drops 1. `ninePoints`: ready, `thorns` and `points` pull in; strike, both out.
- **Half.** Three of its six long points break off (`sheds` `pointsOdd`). A three-pointed star is left: its bursts have half the points (2, 3 and 5, rounded up), and each shot is 1 wide, not 0.5.
- **Keep.** `flies: true`.

### 38. The Vain Queen (`vainQueen`), 3 notes

- **Signature: `reflections`, "Reflections".** You stand between two mirrors: the blow comes nearer from both sides and bigger, and the last one is real. The axis runs through `target` across `aim`. Note n: two circles on the axis, one to each side of `target`, at `13 * (1 - n / last)` from it, with radius `2.6 + 2.4 * n / last`. On `last` the two are one circle 5 at `target`. Answer: leave the axis, toward her or away.
- **Others.** Round: `reflections`, `crossedBeams`, `mirrorShot` (her shot and its copy from the far side), `spokes` (six beams). The signature replaces the fourth phrase, the pairs of parallel beams. Repeated by the valley: `reflections` and `mirrorShot`.
- **Joints.** `mirrorArm` with the hand mirror, `handMirror` on `mirrorArm`, `freeArm`, `head` (with the crown), `skirt` (the cone and its eight glass panels), `halo` (the six mirrors behind her), `train`.
- **Motions.** `reflections`: ready, she holds the `handMirror` up to her face and the `halo` mirrors spread wide; strike, two `halo` mirrors tilt inward on each note, from the outside in, and on the last she turns the `handMirror` on you. `crossedBeams`: ready, arms crossed; strike, flung apart. `mirrorShot`: ready, she half turns away, `handMirror` over her shoulder; strike, it flashes. `spokes`: ready, the `skirt` panels lift; strike, the `skirt` spins a step.
- **Half.** Her `handMirror` breaks (`sheds`). She cannot bear to be looked at: she turns her back for good (`turned`: `root` turned half a circle) and keeps 14 away (`step`). Every attack stays.
- **Keep.** Nothing special.

### 39. The Ringing Colossus (`ringingColossus`), 4 notes

- **Signature: `oneTwoToll`, "One, two, toll".** Two fists, then his head. Note 0: circle 5 at `onward(boss, aim - 0.6, 8)`. Note 1: circle 5 at `onward(boss, aim + 0.6, 8)`. Notes 2 to `last - 1`: the head, a beam 14 x 5 from the boss along `aim`. `last`: the toll, `ring(end of that beam, 3, 6.5)`. Answer: right, then left, then out of the middle lane, and not to its end.
- **Others.** Round: `oneTwoToll`, `ringsOut`, `tollOnYou` (rings with a slam at hero), `ringsIn`. The signature replaces the fourth phrase, the mix. Repeated by the valley: `oneTwoToll` and `tollOnYou`. Each ring phrase keeps its door.
- **Joints.** `bell` (his head: the bell, its crown and bands), `clapper` (the short tube and ball on his chest), `armLeft`, `armRight`, `fistLeft`, `fistRight`, `bellsSmall` (the two on his shoulders), `legs`.
- **Motions.** `oneTwoToll`: ready, `fistLeft` drawn back, body turned; strike, left, then right, then he bows and drives the `bell` into the floor, and on the last the `bell` shakes. `ringsOut`: ready, both fists rise to the `bell`; strike, they strike it from both sides and it swells. `tollOnYou`: ready, one fist up; strike, he strikes the `bell` with it and points with the other. `ringsIn`: ready, arms wide; strike, they close on the `bell`.
- **Half.** He takes his head off: the `bell` sits in his right fist for good (`turned`: `bell` moved to the fist, swung low). His rings now open where the bell lands, 7 in front of him along the bearing to the hero, not round him.
- **Keep.** The Bellkeeper of level 2 has a bell that cracks. This bell must not crack.

### 40. Your Echo (`firstEcho`), 5 notes

- **Signature: `yourOwnPath`, "Your own path".** It runs the way you ran, one note behind. Note 0: a dash 2.8 wide from `nextDashFrom` to `hero`. Each later note: a dash from the end of the one before to `hero`, at least 3 long and at most 14. Answer: never cross your own path and never turn back, which is what the whole valley has taught.
- **Others.** Round: `yourOwnPath`, `everyBlade` (the fan of 7), `whereYouWere` (the slams), `everything` (the mix). The signature replaces the first phrase, the rush with a fan. Repeated by the valley: `yourOwnPath` and `whereYouWere`. The dashes inside `everything` start at `nextDashFrom`.
- **Joints.** `shieldArm`, `bladeArm`, `head`, `weapons` (the six behind its back), `cloak`, `legs`.
- **Motions.** `yourOwnPath`: ready, it takes the hero's own stance, low, `bladeArm` back; strike, a long stride on each note with the `cloak` straight out behind. `everyBlade`: ready, the `weapons` fan out wide behind it; strike, they swing forward. `whereYouWere`: ready, `shieldArm` up; strike, the shield slams down. `everything`: each note takes the motion of the part it plays.
- **Half.** The `weapons` fall from its back (`sheds`). It has only what you have: `everyBlade` has 3 blades, not 7, and the fans in `everything` have 5, not 9. It no longer waits at a distance: `step` hurries it to 4 from the hero.
- **Keep.** The hero's own echo walks this arena too, 8 bars behind, and bites.

## Level 12: The Fallen Crown

A gold star falls on the hero every fourth bar, on a bar the boss calls in. Four bosses have a round of three, so the star meets each phrase in turn. The Star King has four.

### 41. The Siege Beast (`siegeBeast`), 2 notes

- **Signature: `beamAndWeight`, "Beam and weight".** The throwing arm comes down in front, and the weight swings out behind. Note 0: a beam 14 x 3.5 from the boss along `aim`. Later notes: a beam 9 x 4.5 from the boss along `aim + PI`. Answer: go to its side, not behind it.
- **Others.** `lob`, `stoneThenCharge` (dash from `nextDashFrom`) and `volley` (the row of three) stay. The round becomes four phrases: put the signature second, so the star comes with `lob` and `stoneThenCharge`.
- **Joints.** `arm` (the throwing beam, sling, stone and flag), `weight` (the iron block at its short end), `head`, `tuskLeft`, `tuskRight`, `legs`, `frame` (the deck and uprights).
- **Motions.** `beamAndWeight`: ready, the `arm` winds back until the stone touches the ground behind; strike, the `arm` whips over and hits the floor in front, then the `weight` swings down and back between the hind legs. `lob`: ready, `arm` back; strike, over, the sling opens. `stoneThenCharge`: the same, then `head` down and a run. `volley`: three short throws.
- **Half.** The `arm` snaps off (`sheds`). The marks of `beamAndWeight` stay but the boar does them itself: the tusks toss forward and the hind legs kick back. The stones of `lob` and `volley` become clods thrown by the tusks and fall no further than 7 from the boar.
- **Keep.** A star that lands on the boss takes 2% of its health: the boar stands still while it calls, so this is the player's chance.

### 42. The Puppet Master (`puppetMaster`), 3 notes

- **Signature: `controlBar`, "The control bar".** He lowers the wooden cross of his strings onto you. Each note: two beams 16 x 2.5 that cross at `hero`, as a plus along `aim` on even notes and as a cross turned `PI / 4` on odd notes. Answer: step out between two arms, and the next one is turned, so step again.
- **Others.** `steps` (the row of three) and `wideRow` (the row of five) stay. The signature replaces the third phrase, the four turning hands.
- **Joints.** `handLeft`, `handRight` (each with its bar and fingers), `armLeft`, `armRight`, `puppetLeft`, `puppetRight` (each with its thread), `head` (with the hat), `stage`.
- **Motions.** `controlBar`: ready, both hands rise and the two bars cross above his `head`; strike, the hands drop and the bars twist an eighth of a turn each note, and both puppets jerk. `steps`: ready, `handLeft` up; strike, the fingers walk down. `wideRow`: ready, both arms spread; strike, both hands flat down.
- **Half.** The strings snap: both puppets drop on the stage (`sheds`). His hands are free: `wideRow` is two palms, circle 5.5 at 6 to each side, not five circles 3.
- **Keep.** `guards` (2 footmen).

### 43. The Star Smith (`starSmith`), 3 notes

- **Signature: `constellation`, "Constellation".** He hammers stars into the floor and joins them up. Each note but the last: circle 2.8 at `hero`, a star. `last`: circle 2.8 at `hero`, and a beam 2 wide from each star to the next, in the order they were struck. Answer: do not stand between two places you stood in.
- **Others.** `hammerAndSparks` and `hotIron` (the struck spot with a burst of 6) stay. The signature replaces the third phrase, the slam with three round it.
- **Joints.** `hammerArm`, `hammer` on `hammerArm`, `tongsArm`, `star` on `tongsArm` (the blue one in the tongs), `head`, `beard`, `anvil` (his chest and its horn), `legs`.
- **Motions.** `constellation`: ready, the `star` is laid on the `anvil` and the `hammer` goes up; strike, the `hammer` rings on the `anvil` and the `star` flies to its place (`at`); on the last he draws the `hammer` across in one sweep. `hammerAndSparks`: ready, `hammer` high; strike, down on his own chest. `hotIron`: ready, the `tongsArm` reaches out; strike, the `hammer` meets it.
- **Half.** His `beard` burns away (`sheds`) and his `hammer` glows white for good (`turned`). The struck spot of `hotIron` now lands exactly on the hero, not near, and throws 4 sparks, not 6.
- **Keep.** The Cold Smith of level 8 forges a blade and loses his hammer head. This smith keeps his hammer.

### 44. The Royal Family (`royalFamily`), 4 notes, two bodies

- **Signature: `cutsIn`, "Cuts in".** One lands where you stand, and the other where you are going. First body's notes: `leap` circle 3.8 at `hero`. Second body's notes: `leap` circle 3.8 at `hero + lead`, where `lead` is the hero's movement since the note before, times the notes in a bar, at most 10 long, and nothing on the first note of the phrase. Answer: turn aside after each call; a straight run is where they land.
- **Others.** `leapfrog` and `curtsey` (slam, burst, leap) stay. The signature replaces the third phrase.
- **Joints.** `armLeft`, `armRight`, `head`, `crown` on `head`, `gown`, `hem` (the eight flames at its edge), `cape`.
- **Motions.** `cutsIn`: ready, the first bows with one arm out, the second holds an arm up and watches; strike, each lands with the `gown` spread and the `hem` flaring, `hop` 2. `leapfrog`: ready, knees bent, arms back; strike, arms up. `curtsey`: ready, the `gown` lifts; strike, down, `hem` out.
- **Half.** Their burning capes fall away (`sheds` `cape`, one each). They take hands: `step` keeps the second within 6 of the first, so from then on the pair lands side by side.
- **Keep.** `mostAtOnce: 2`, health 6,250 each, one model for both. The hero's place at the note before is kept for the pair, not for each body. The hidden hero's cage is in this realm, outside the arena.

### 45. The Star King (`starKing`), 5 notes

- **Signature: `ownStars`, "Stars of his own".** His four small stars circle him, two one way and two the other. Each note: circles 3 at `onward(boss, aim + 0.7 * n, 7)` and the point opposite, and at `onward(boss, aim + PI / 2 - 0.5 * n, 13)` and the point opposite. Answer: stand between the two rings, or beyond 16, and watch both turn.
- **Others.** Round: `crownBeams`, `ownStars`, `fanAndSlam`, `fullCrown`. The signature replaces the second phrase, the slam with four round you. The sky's star comes with `crownBeams` and `fanAndSlam`.
- **Joints.** `crown` (the band and all twelve points), `pointsOdd` on `crown` (every second long point with its light), `heart` (the star inside the crown), `starNearLeft`, `starNearRight`, `starFarLeft`, `starFarRight` (the four loose ones), `armLeft`, `armRight`, `cloak`.
- **Motions.** `ownStars`: faces nothing. Ready, he throws both arms up and the four loose stars leave him (`at`): they sit over the marks of the note; strike, each drops to the floor and glows. `crownBeams`: ready, the `crown` sinks on his head and turns a step; strike, it jumps 0.5 and the long points glow. `fanAndSlam`: ready, he points with one arm; strike, the `crown` tips that way. `fullCrown`: ready, he crouches under the `crown`; strike, he stands, arms wide.
- **Half.** Half the points of his crown break off (`sheds` `pointsOdd`). `crownBeams` has 3 beams, not 6, and `fullCrown` 6, not 12. Lighter, he sinks to the floor and walks at you: `step` hurries him to 5 from the hero.
- **Keep.** A star that lands on him takes 2% of his health, and he is easier to bring under one once he walks at you.

## Level 13: The Rune Engine

The sixteen runes lie at the arena's middle plus or minus 4.5 and 13.5, east-west and north-south. "Row" is a line of four runes running east-west, "column" one running north-south.

### 46. The Old Locomotive (`oldLocomotive`), 2 notes

- **Signature: `shunt`, "Shunts onto your row".** It backs onto the rune row you stand in, then runs that row to the wall. Note 0: a dash 4.5 wide from `nextDashFrom`, straight north or south, to the row nearest to `target`; if it is within 2 of that row already, a dash of 2. Later notes: a dash 5 wide from there along the row, toward the side `hero` is on, to the wall less 2. Answer: leave the row, north or south.
- **Others.** `chargeAndSteam` (dash from `nextDashFrom`), `steam` and `cinders` (the slams) stay. The round becomes four phrases, 8 bars: the boss turns your runes red every 8 bars, so it always happens in the same phrase. Put the signature first, so that phrase is the one that runs over the runes.
- **Joints.** `face`, `beard`, `chimney`, `smoke` (the three puffs), `wheelsLeft`, `wheelsRight`, `rods` (the coupling rods), `cab`, `catcher` (the point at the front).
- **Motions.** `shunt`: faces the note. Ready, the `wheels` spin on the spot and the `smoke` puffs swell; strike, it lurches, `rods` flying, and the `catcher` drops to the floor. `chargeAndSteam`: ready, it rocks back; strike, forward, then both sides of the `cab` glow. `steam`: ready, the `chimney` shortens; strike, it stretches and the `smoke` jumps. `cinders`: ready, the `face` puffs its cheeks; strike, it blows.
- **Half.** Its `chimney` snaps off (`sheds`). The steam has one way out: the two side beams of `steam` and of `chargeAndSteam` become one `ring(centre, 3, 9)` at the same place.
- **Keep.** The body is 5.6 long and it keeps 9 away. The row dash passes the hero's old place; it does not stop on it.

### 47. The Regulator (`regulator`), 3 notes

- **Signature: `writesABar`, "Writes a bar".** He plays the runes himself, column by column, as the engine's line does. Note n plays column `round(3 * n / last)`, from west to east: circle 3.6 on two of its four runes. Which two is one of four patterns picked by `roll`: rows 0 and 2, 1 and 3, 0 and 3, 1 and 2, and the pattern moves on by one with each column. Answer: read his bar like the engine's, and stand on a rune he leaves out.
- **Others.** `secondHand` and `threeHands` stay. The signature replaces the third phrase, the plain slams.
- **Joints.** `face` (the dial, rim and marks), `hands` on `face`, `armUpperLeft`, `armUpperRight`, `armMiddleLeft`, `armMiddleRight`, `armLowerLeft`, `armLowerRight`, `pendulum`, `bell` (the cone and light on top).
- **Motions.** `writesABar`: faces nothing. Ready, all six arms lift and the `pendulum` swings to the west; strike, two arms stab down for each column and the `pendulum` moves a step east. `secondHand`: ready, the `hands` wind back; strike, they tick one step, the whole body turns with them. `threeHands`: ready, three arms spread; strike, they chop.
- **Half.** His `pendulum` drops off and lies there (`sheds`). He loses time: `secondHand` steps two ticks at once (0.84) but strikes only on every second note.
- **Keep.** His circles are bigger than a red rune's burst (2.6). A rune you have turned gold is yours all the same: his mark on it still hurts.

### 48. The Block Dragon (`blockDragon`), 3 notes

- **Signature: `fourSquares`, "Four squares".** It throws its blocks in the shapes toy blocks come in. The floor near you is squares of 7, as in its other attacks. Each note: four squares that touch, one of them the square `hero` stands in: an L, a T, an S or a 2 by 2, picked in turn from `roll`, turned a quarter turn further each note. Each square is a `line` 7 x 7. Answer: read the shape and step to a square it leaves out. There are always five of the nine round you.
- **Others.** `oneFree`, `walkingBlocks` and `chequers` stay. The signature replaces the fourth phrase, the plain beam. The round stays four phrases, 8 bars: your runes turn red in the same phrase every time, so put `chequers` there, last.
- **Joints.** `neck` (the two neck blocks), `head` on `neck`, `jaw` on `head`, `wingLeft`, `wingRight` (five blocks each), `tail` (the four blocks and the point), `legs`.
- **Motions.** `fourSquares`: ready, four blocks of a wing lift off and hang over the squares (`at`), turning; strike, they drop, and fly back after. Wings take the notes in turn, and the `tail` the third. `oneFree`: ready, it rears; strike, both front legs down. `walkingBlocks`: ready, the `neck` stretches up a block; strike, the `head` nods down. `chequers`: ready, wings spread flat; strike, they clap down.
- **Half.** Its wings tumble apart and lie on the shelf (`sheds` both). With fewer blocks to throw, each shape of `fourSquares` is three squares, not four, thrown from the `tail` and the `neck`.
- **Keep.** Squares are drawn on the same grid as `oneFree`, which is not the rune grid.

### 49. The Press (`thePress`), 4 notes

- **Signature: `clamp`, "The clamp".** The attack it has, with real plates that shut. Two plates, each a `line` 18 x 5, lie to both sides of `target`, along the axis. Note n: both plates at a gap from `target` of 8, 5.5 and 3 in turn. `last`: they meet, one plate 18 x 6 on `target`. The phrase comes twice in the round: once with the plates across `aim`, once along it. Answer: leave by an open end before the last note.
- **Others.** `stampAndSlam` stays. The signature replaces both rows of slams. The round stays three phrases.
- **Joints.** `plateLeft`, `plateRight` (each with its teeth and light), `armLeft`, `armRight`, `heart` (the ember and its bars), `head`, `chimneys`, `legs`.
- **Motions.** `clamp`: faces `start`, turned a quarter for the second kind. Ready, both plates swing out wide; strike, they close a step on each note, and on the last they meet with a shake and the `heart` flares. `stampAndSlam`: ready, it lifts a leg; strike, down, plates rattling.
- **Half.** Both plates swing up over its head like a lid (`turned`), and the `chimneys` blow off (`sheds`). From then it presses from above: the two plates of `clamp` come at the hero from in front and behind along the axis, end on, each a `line` 5 x 18, with the same gaps.
- **Keep.** The hidden hero's wall is in this realm, outside the arena.

### 50. The Engine (`theEngine`), 5 notes

- **Signature: `gears`, "Gears".** Two cogwheels on the floor turn against each other. Their centres lie 9 to each side of `target`, across `aim`. Each wheel has four teeth: `arc(centre, turn + k * PI / 2, PI / 8, 5, 9)`. On each note one wheel turns by `PI / 6` and the other by as much the other way, and where they meet their teeth fit between each other. Answer: stand in a gap of one wheel and walk round with it, or stand in a hub.
- **Others.** `wheel` (the six spokes, one way), `pistons`, `ironStars` (the starburst) and `poundAndSlam` stay. The signature replaces the fourth phrase, the wheel turning the other way. The round stays five phrases.
- **Joints.** `pistons` as six joints `piston0` to `piston5`, `rim` (the twelve brass blocks), `core` (the molten heart and its rings), `eyes`, `crown` (the cone and horns on top), `stand`.
- **Motions.** `gears`: faces nothing. Ready, the `rim` winds back a twelfth and the `core` dims; strike, the `rim` jumps a step one way and the `core` ring the other, on every note. `wheel`: ready, all pistons pull in; strike, they push out and the body turns a step. `pistons`: ready, three pistons draw in; strike, they slam out. `ironStars`: ready, the `core` swells; strike, it flashes and the `rim` jumps out.
- **Half.** Three of its six pistons break off (`sheds` `piston1`, `piston3`, `piston5`). `wheel` has three spokes, not six, and `pistons` always uses the three that are left. It limps: `step` carries it slowly round the arena's middle, 8 out.
- **Keep.** The round of five takes 10 bars, so the turning of your runes every 8 bars meets each phrase in turn.

## Level 14: The Last Night

### 51. The Lamp Eater (`lampEater`), 2 notes

- **Signature: `lure`, "The lure".** It sets its lamp down in the dark, and bites what comes to the light. Note 0: circle 2.6 at `target`, the lamp. Later notes: `leap` circle 6.5 at the same place. Answer: the little light is a warning of the big bite: get 7 away from it.
- **Others.** `stamp`, `spit` (the starburst) and `gulp` (the slam at its feet and one near you) stay. The round becomes four phrases.
- **Joints.** `stalk`, `lamp` on `stalk`, `jawUpper` (the top half of the body and the upper teeth), `jawLower`, `belly`, `legs`.
- **Motions.** `lure`: ready, the `stalk` stretches out and sets the `lamp` on the mark (`at`), glowing; strike, `jawUpper` opens as wide as the body and the whole creature lands mouth first on the `lamp`, `hop` 2. `stamp`: ready, one leg high; strike, down. `spit`: ready, the `belly` swells and glows; strike, `jawUpper` flies open. `gulp`: ready, it rears; strike, it drops flat.
- **Half.** The `lamp` breaks off its `stalk` and lies on the square, still glowing (`sheds`). It swallows the light instead: the `belly` blazes for good (`turned`). The small mark of `lure` is now made by its tongue of light from the `belly`; the marks stay.
- **Keep.** Marks always show at full strength in the dark. The fallen lamp is only a picture: it gives no light to the level's rule.

### 52. The Shepherd of Shades (`shadeShepherd`), 3 notes

- **Signature: `crook`, "The crook".** He hooks you and pulls. Note 0: the shaft, a beam 2.2 wide from the boss, passing 3.5 to one side of `target` (side from `roll`), ending 5 beyond it. Middle notes: the hook, `arc(onward(target, aim, 5), aim, PI / 2, 2, 5)`, round behind where you stood. `last`: the pull, a beam 10 x 3 from the hook's middle back through `target`. Answer: step out to the side the shaft is not on.
- **Others.** `slowFan`, `twoAndThree` (the beams by twos and threes) and `shades` (the slams) stay. The signature replaces the fourth phrase, the turning cross.
- **Joints.** `crook` (the staff), `hook` on `crook` (the curl and its light), `armLeft`, `armRight`, `hood`, `flock` (the five shades at his feet), `robe`.
- **Motions.** `crook`: ready, he lifts the `crook` and lays it out level to one side; strike, he thrusts it past you, turns the `hook` over, and on the last hauls it in with both arms. `slowFan`: ready, the `crook` upright, he leans; strike, it sweeps a step. `twoAndThree`: ready, arms spread; strike, they close. `shades`: ready, the `flock` rises 1; strike, they dive.
- **Half.** The `hook` snaps off his crook (`sheds`). It is only a staff: `crook` is the shaft and then two jabs, a beam 10 x 3 at `hero` on each later note.
- **Keep.** `guards` (1 footman).

### 53. The Lullaby (`theLullaby`), 3 notes

- **Signature: `hush`, "Hush".** Lie still and nothing happens. Each note: `ring(hero, 2.5, 7)`. Answer: stay where you are, within 2.5, for the whole bar, while the dark and the horde come nearer. A hero who runs is caught by the ring of the place he left.
- **Others.** `petals`, `threePetals` and `cradle` (petals round you, then round her) stay. The signature replaces the fourth phrase, the growing rings round her.
- **Joints.** `wingsLeft`, `wingsRight` (two sheets and two eye spots each), `armLeft`, `armRight`, `bundle` (the pale thing she holds), `head`, `feelers`.
- **Motions.** `hush`: ready, she bends over the `bundle` and both wings fold round her; strike, she rocks once, slowly, to one side for each note. No `impact`. `petals`: ready, wings half open; strike, fully open. `threePetals`: ready, one arm lifts from the `bundle`; strike, it waves down. `cradle`: ready, she lifts the `bundle` high; strike, she brings it to her.
- **Half.** The `bundle` slips from her arms and falls (`sheds`), and her arms stay open (`turned`). She no longer sings round you: the petals of `petals` and `threePetals` open round her own place, and `step` brings her slowly to 5 from the hero.
- **Keep.** Her eyes stay shut. The Moon Moth of level 2 is the one whose eyes open.

### 54. The Last Watchman (`lastWatchman`), 4 notes

- **Signature: `iceWeb`, "The ice cracks in a web".** A web of cracks grows from his feet. Even notes: five spokes, beams 2 wide at `aim + k * 1.257`, from 3 to 10 out on note 0 and from 10 to 19 out, turned by 0.63, on note 2. Odd notes: a ring crack, `ring(boss, 9.5, 11.5)` on note 1 and `ring(boss, 18.5, 20.5)` on note 3. Answer: stand on a floe, between two spokes and clear of the ring.
- **Others.** `warDrum`, `drumAndStamp` and `leapFromTheWall` stay. The signature replaces the fourth phrase, the five turning cracks. The round stays four phrases, 8 bars: a fire goes out every 16 bars, so it always goes out in the same phrase. Put the signature there, first.
- **Joints.** `drum`, `stickLeft`, `stickRight` on the arms, `armLeft`, `armRight`, `head`, `ice` (the spikes on shoulders and legs), `cloak`, `legs`.
- **Motions.** `iceWeb`: ready, both sticks high and crossed; strike, both come down on the `drum`, once for each note, and he sinks 0.3 each time. `warDrum`: ready, one stick up; strike, left and right in turn. `drumAndStamp`: ready, he leans back; strike, a stick on the odd notes and a foot on the even ones. `leapFromTheWall`: ready, he crouches with the sticks back; strike, arms wide, `hop` 2.
- **Half.** The skin of his `drum` splits and it falls (`sheds`). With nothing to beat he beats the ground: the slams of `warDrum` and `drumAndStamp` fall within 8 of him, not round the hero, and `step` hurries him to 5 from the hero.
- **Keep.** The hidden hero Aurel sleeps in this realm, outside the arena.

### 55. The Night (`theNight`), 5 notes

- **Signature: `lastLights`, "Puts out the light".** The dark closes in stages, and only the places of the four fires are left. The fires stand at bearings `PI / 4 + k * PI / 2` from the arena's middle, 16.7 out. Note 0: `ring(middle, 22, 27)`. Note 1: circle 8 at the middle. Note 2: circle 11.5 at the middle. Note 3: the four parts of the band between the fires, `arc(middle, k * PI / 2, PI / 4 - 0.3, 11.5, 22)`. `last`: everything at once, the circle 11.5, the four parts and the ring. Answer: go to a fire, lit or not. While you stand there you can light it again.
- **Others.** The four memories stay, in this order: `dragonsRiver`, `tideKingsSurf`, `serpentsFan`, `starKingsCrown`. The signature replaces the old fifth phrase, the circles with one gap. The round stays five phrases, 10 bars, so the fire that goes out every 16 bars meets each phrase in turn.
- **Joints.** `hood` (the cowl, its lining and the dark inside), `eye`, `crown` (the seven dead stars and their ring), `cloakLeft`, `cloakRight` (the wings of cloth), `skirt`.
- **Motions.** `lastLights`: faces nothing. Ready, both wings of the cloak rise and spread until they are as wide as it is tall; strike, they fold down a step on each note, and on the last they close round it. `dragonsRiver`: the cloak is held like two wings and beats. `tideKingsSurf`: the `skirt` swells like a wave. `serpentsFan`: the `hood` sways back and strikes. `starKingsCrown`: the `crown` turns a step and its stars glow.
- **Half.** Its `eye` opens (`turned`: stretched tall, glowing) and the `crown` of dead stars drops away (`sheds`). Seen at last, it cannot keep its distance: `step` carries it slowly round the arena's middle, 10 out.
- **Keep.** `placePyres.ts` moves a fire inward, a unit at a time, when its place has no room. Read the real places from the map in a check before trusting 16.7: the gaps are 10 deep and about 10 wide, so a fire moved by 3 or more needs its gap moved too. The boss track quotes the tunes of the Dragon, the Tide King, the World Serpent and the Star King, so the four memories keep their order. When it falls the sun rises (`carriedLight/daylight.ts`). The Mad Queen of level 3 conducts her guests one note each; the Night plays one memory a phrase.

## Likeness check

All 70 were put side by side by what the hero must do, not by the shape alone.

- **One of a kind by its rule.** The scales that follow your side (Collector), the blow that lands where you are going (Royal Family), the marks that are always behind you (Wolf Mother), the ring that spares you only if you stay (Lullaby), the path you made yourself (Your Echo), the band that lies along the turning floor (World Serpent), the lines that do not turn with it (Swallowed God), the row of runes (Locomotive), the runes themselves (Regulator), the places of the fires (Night), the flood that only grows (Tide King).
- **One of a kind by its shape.** Widening cone (Stack), bounce off the wall (Tortoise), closing wings (Bat), recoil (Rooster), four cards in a shuffled order (Card Sharp), sliding keyboard (Upright), a lane that burns again (Smoke Cat), three crossing spots (Bandleader), splitting cloud (Locust King), three roots from the rim (Withered One), square march (Termite Mother), chevron (Condor), charge that sticks (Bull), street with a corner (Float), burst that comes back (Jaguar), ring of days (Silent King), antlers with tines (Elk), a blade drawn longer (Cold Smith), wave of light (Whale), handprint (North Wind), slam and furrow (Hermit King), two loops and a line (Eel Bride), rope swing (Captain), spiral (Shell Choir), baggage and charge (Caravan), turning line with a dancer at each end (Two Dancers), crescents with a safe place against her (Mantis), triangle between three bodies (Stone Chorus), one beam that splits (Splinter), circles that close from two sides and grow (Vain Queen), fists and head (Colossus), front and behind (Siege Beast), plus and cross (Puppet Master), stars joined up (Star Smith), two rings of moving stars (Star King), shapes of four squares (Block Dragon), plates that shut (Press), cogwheels (Engine), lamp and bite (Lamp Eater), hook (Shepherd), web of cracks (Watchman), ring that moves with him (Marshal), ears, trunk and foot (Elephant), beams that pile up (Hornbill).
- **Pairs that were alike and were changed while designing.** The Float first drove a hairpin round the hero, which is the Shepherd's hook and close to the Glitter Swan: it now keeps its procession and turns a corner. The Tide King first sent rings in and out, which is the Bellkeeper: his flood now only grows, and ends in the middle. The Bandleader first had spots on circles, which the Star King now has alone. The Cold Smith first forged a chain of rings, too near the Eel Bride's loops. The Collector first kept the chequered floor as his signature, which alternates like the Barker's wheel and the Living Stair. The Colossus had rings of his own from the start, which is the Bellkeeper: his signature is fists and head, and his bell does not crack. The Dead Captain's front broadside was the Pale Widow's: it is replaced.
- **Pairs that stay near each other, on purpose.** The Grand Marshal's moving ring and the Moon Moth's moonlight both ask the hero to follow a safe place. The Marshal's is round the boss and the hero may also leave it outward. The Night's four fires and the Moon Moth's moonlight both leave little room: the Night's places never move and belong to the level. The Silent King's ring of days and the Goblin King's mace both go round the boss: the King's has a hollow middle and a last blow into it. The Tortoise and the Toll Bull both run at the wall: one bounces, one sticks. Three bosses strike with parts of the body in turn (Elephant, Mantis, Colossus): the safe places are in front, against her, and to the side.
- **At half health.** These kinds of change come up more than once: a part falls and the boss then comes to you (Bat, Mantis, Your Echo, Star King, Watchman, Lullaby), a part falls and one attack is smaller or thinner (Marshal, Splinter, Elk, Shell Choir, Caravan, Block Dragon), the boss begins to move round something (Hermit King, Stone Chorus, Engine, Night), and a boss stops walking (Termite Mother). None reverses the direction of an attack, which three of the first fifteen already do.

## Not settled

- **Whether the owner wants the two shared changes.** Without shared code 1 the Two Dancers, the Silent King and the Old North Wind cannot have motions at all.
- **The Silent King's two clocks.** The level's call for silence and the boss's own break both start at half health but are counted separately.
- **The Collector stays below half for good.** Today he goes back to his short round when he heals above half.
- **Nothing here has been played or drawn.** The numbers are first guesses from the sizes of the existing attacks. Each boss needs the same checks as the first fifteen: length and damage against today's, the attack sheets, and `lanes.ts` for every dash.
- **Rounds that got longer.** 28 bosses gain a phrase, because their signature joins and replaces nothing: all of levels 4 and 6 but the Hornbill Judge, all of level 5 but the Marshal, and the Condor, Bull, Jaguar, Elk, Cold Smith, Wolf Mother, Whale, Hermit King, Eel Bride, Caravan, Two Dancers, Mantis, Siege Beast, Locomotive and Lamp Eater. The fight is not longer for it, but each old attack comes round less often. If a fight then feels thin, the first thing to try is to let the signature replace the plainest old phrase.
- **Rounds of four in The Last Night.** The Lamp Eater, Shepherd, Lullaby and Watchman have rounds of 8 bars, and a fire goes out every 16, so it goes out in the same phrase each time. Nothing is lost by it; it is only said for the Watchman above.
- **The Serpent's band at the seam of the two wheels** and **the Night's fires when a fire was moved** each need one look in the real game.

## All 55

| Boss | Signature attack | At half its health |
|---|---|---|
| The Walking Stack | One cone of sound that opens wider on every note | Its top box falls off and keeps blasting from the ground |
| The Moss Tortoise | Pulls in, spins, rolls at you and bounces off the wall | The village slides off its back, and it starts to charge |
| The Deep Bat | Its wings close on you like clapping hands, outside first | Its ears fold flat, it drops low and swoops |
| The Cannon Rooster | Turns his back and fires his tail; every shot kicks him a step away | His big barrel bursts off, and the rest fires confetti |
| The Collector | His scales tip to the side you stand on, then weigh the middle | A pan breaks off, the songs roll out, and he comes to take them |
| The Grand Marshal | Strolls with the crowd pressing in: stay in step beside him | His parasol is torn away, and he strolls at you |
| The Card Sharp | Lays four cards round you and turns them in a shuffled order | His deck scatters, he folds himself thin and dashes |
| The Wild Upright | Slides sideways across you, biting the ground before its keys | Its lid flies off, and it leaves the rails |
| The Smoke Cat | Runs through you, and its smoke burns the way back | Its collar snaps, it swells into loose smoke and lashes its tail |
| The Bandleader | Sweeps three red spots across the stage | The shadows of his band walk off, and he duels you alone |
| The Dust Elephant | Ears to the sides, trunk in front, then the foot | The dust blows off his bones, and you can stand against his legs |
| The Hornbill Judge | Points again and again; every beam stays, then the gavel | His wig falls off, and he hops down and pecks |
| The Termite Mother | Her soldiers march out in a widening square | Her litter breaks, and she fights from the floor where she lies |
| The Locust King | One cloud bursts, and every part bursts again | Half his locusts leave him, and what is left bows |
| The Withered One | Three roots come in from the wall and meet where you stood | Its dead crown breaks off, it pulls up its roots and comes |
| The Stone Condor | Glides over you, its swept wings a chevron on the ground | A wing cracks and folds, and it hops where it glided |
| The Toll Bull | Charges into the wall and sticks there by the horns | A horn stays in the wall: he stops short and stamps |
| The Silent Float | Marches its two rows down a street that turns a corner | The nails fly out, the mouth falls open, and it runs away |
| The Obsidian Jaguar | Lands, bursts into shards, and the shards come back | Its tail shatters for good and the gold cracks blaze |
| The Silent King | Counts the days round his calendar, and ends the year in the middle | He stands up; the calendar stays on the throne and is counted there |
| The White Elk | His antlers grow along the floor and close round you | An antler snaps and hangs: that side reaches half as far |
| The Cold Smith | Draws a blade out longer with every blow, then quenches it | His hammer head flies off, and he blasts with his bellows |
| The Wolf Mother | Snaps at your heels, so the only way is toward her, then bites | She goes on three legs, stops leaping and howls |
| The Aurora Whale | Lays one long wave of light across the ice | Her horn breaks off, she rolls belly up and breaches |
| The Old North Wind | Lays a hand of frost on the ground: palm, fingers, fist | He straightens and looks up, and leaves his ice behind |
| The Hermit King | Brings a claw down, then drags it through the sand after you | The top of his tower falls, and he sidles round you |
| The Eel Bride | Ties the knot: a loop each side of you, then pulls it tight | Her veil tears off, and her slams become lunges |
| The Dead Crew's Captain | Swings across on a rope and cuts where he passes | His peg leg snaps: he cannot leap, so he shoots |
| The Choir of Shells | The sound winds out of the shell in a spiral | One mouth cracks and falls silent |
| The Tide King | Calls the sea in over the whole hall, then strikes the last dry ground | His crown falls in the water, and he floods only your half |
| The Caravan | Throws its load behind you and charges you into it | The top of its tower slides off, and its flanks only kick |
| The Two Dancers | Take hold across you and turn, with you at the hub | The blade snaps and the cape is torn off, and both rush |
| The Rose Mantis | Reaps two crescents at arm's length: stand against her | Her petals fall, and her leaps become lunges |
| The Swallowed God | Lights lines through the shrine that do not turn with the floor | His head rolls off, and his steps wander |
| The World Serpent | A length of its back rises under you, along the turning floor | Its horns break off, its hood stays spread, and its head strikes |
| The Stone Chorus | Each stone sings to the next, and the notes draw a triangle | Their caps break off, and they stand round you |
| The Splinter | One beam goes in and splits into three where you stood | Three points break off, and its bursts are fewer and wider |
| The Vain Queen | The blow comes nearer from two mirrors, and the last one is real | Her hand mirror breaks, and she turns her back for good |
| The Ringing Colossus | Left fist, right fist, then his own head, which tolls | He takes his head off and swings it, and his rings open where it lands |
| Your Echo | Runs the way you ran, one note behind | The weapons fall from its back, and it stays on you |
| The Siege Beast | The throwing arm in front, then the weight behind | The arm snaps off, and the boar tosses and kicks |
| The Puppet Master | Lowers the cross of his strings on you, a plus and then a cross | The strings snap, the puppets drop, and he slaps with both palms |
| The Star Smith | Hammers stars into the floor and joins them up | His beard burns away, and his hot iron finds you exactly |
| The Royal Family | One lands where you stand, the other where you are going | Their capes burn off, and they land hand in hand |
| The Star King | Four stars of his own circle him, two each way | Half his crown breaks off, and he walks at you |
| The Old Locomotive | Shunts onto the row of runes you stand in and runs it | Its chimney snaps off, and the steam comes out in one ring |
| The Regulator | Plays a bar of his own on the runes, column by column | His pendulum drops off, and he loses time |
| The Block Dragon | Throws its blocks in shapes of four squares | Its wings tumble apart, and the shapes have three |
| The Press | Two plates close on you in three steps and shut | The plates swing up like a lid, and it presses end on |
| The Engine | Two cogwheels on the floor turn against each other | Three pistons break off, and it limps round the middle |
| The Lamp Eater | Sets its lamp down in the dark, and bites what comes to it | The lamp breaks off, and it swallows the light |
| The Shepherd of Shades | Hooks you with his crook and pulls | The hook snaps off, and it is only a staff |
| The Lullaby | Sings a ring that spares you only if you lie still | What she was rocking falls, and she sings round herself |
| The Last Watchman | A web of cracks grows from his feet, spokes and rings | His drum splits and falls, and he beats the ground |
| The Night | The dark closes in stages until only the four fires are left | Its eye opens, and its crown of dead stars drops away |
