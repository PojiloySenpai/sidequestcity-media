# Story queue (Format A, narrated, 30-45 s)

**Topic scope (owner, 2026-12-16):** any true story from science or history that hooks in the first seconds: surprising discoveries, forgotten heroes, odd origins of everyday things, "how it really happened", wild facts with a real twist. History is preferred. "Failure that became a hit" is only ONE of the allowed shapes, not a requirement. Every claim verified (COMPLIANCE CHECKLIST item 3); no politics, no living people, no health or finance advice.

Status: IDEA -> VERIFIED (script and sources.md done) -> NEEDS_PACK (prompts written below, owner generates images) -> READY (pack in `packs/<slug>/`) -> MADE (episode logged).
The Screenwriter and the Story Researcher fill this file. The production run takes the first READY story. Only the owner can turn NEEDS_PACK into READY (he uploads the images to the chat; Claude in the owner's chat processes them into `packs/`).

| slug | status | hook line | sources |
|---|---|---|---|
| glue-origin | MADE 2026-12-16 | This man made the worst glue ever, and the world still can't live without it. | episodes/2026-12-16-glue-origin/sources.md |
| earth-measured-with-stick | READY (pack in packs/earth-measured-with-stick/) | Two thousand years ago, a librarian measured the whole Earth with a stick. | stories-sources/earth-measured-with-stick.md |
| ocean-floor-map | NEEDS_PACK `sent` | She wasn't allowed on the ship, so she mapped the ocean floor from her desk. | stories-sources/ocean-floor-map.md |
| sea-clock-carpenter | NEEDS_PACK `sent` | The sea's biggest puzzle was solved by a carpenter with a clock. | stories-sources/sea-clock-carpenter.md |

## Candidate ideas (UNVERIFIED, each must be verified with web search before it becomes VERIFIED)
- radar chocolate-bar origin of the microwave oven (details of the popular version may be folklore, check)
- the toy spring that fell off a shelf (coiled spring toy)
- modelling clay that began as a wallpaper cleaner
- bubble wrap that began as textured wallpaper
- cornflakes from stale wheat
- the Antikythera mechanism: a shipwreck lump that turned out to be an ancient gear computer
- Mary Anning and the sea monster bones she dug out of a cliff
- Henrietta Leavitt: pulsing stars as a ruler for the universe
- the Piltdown Man hoax that fooled experts for about 40 years
- Champollion and the Rosetta Stone: how one stone unlocked hieroglyphs
(The research desk keeps adding "failure became a hit" and "genius mistake" stories; each needs one hero, one twist, one sentence payoff.)

## Script rules
Hook line in the first 3 s that states the twist (a viewer must want the answer). Then 5 beats: (1) setup, (2) the problem or the surprise, (3) the obstacle or the common belief, (4) the turn, (5) the payoff, (6) callback to the hook. (Beat names are flexible: `glue-origin` used failure/nobody-wants-it/spark.) ~100-110 words, plain short sentences, no brand names. Every beat must be drawable with ONE hero + at most ONE helper + backgrounds + props.

## Script: earth-measured-with-stick
Hook: Two thousand years ago, a librarian measured the whole Earth with a stick.
1. Two thousand years ago, a librarian measured the whole Earth. With a stick. (hero, library)
2. He worked in Egypt's great library. One day he read about a deep well in the south. (reading scroll, library)
3. At noon on midsummer day, the sun lit the very bottom of that well. No shadow at all. (well, sun straight down)
4. The same day, in his own city, a stick did cast a shadow. A small one, one fiftieth of a circle. (stick and shadow)
5. Walkers had counted the road between the two towns: five thousand stadia. He multiplied by fifty. (desert road, hero calculates)
6. Two hundred fifty thousand: the size of the world. Historians still argue about his unit, but it landed remarkably close. A stick, a well, and one great question. (clay globe, triumph, back to the stick)
Word count: about 105. Facts: see sources file. Callback: ends on the stick, like the hook.

## Script: ocean-floor-map
Hook: She wasn't allowed on the ship, so she mapped the ocean floor from her desk.
1. She wasn't allowed on the ship, so she mapped the ocean floor from her desk. (hero at drafting table)
2. In the 1950s, Marie worked at a sea science lab. Women could not join its research ships. (lab office, ship background)
3. So her partner sailed and measured the depth. She stayed ashore and plotted thousands of numbers by hand. (second character on ship, hero drawing)
4. A mountain chain rose out of the map. And down its middle, a deep valley. A valley means the sea floor is splitting apart. (map with valley)
5. Her partner dismissed it as girl talk. Then he plotted earthquakes. They lined up inside her valley. (shock, red dots on map)
6. She was right. The woman who couldn't board the ship drew what the ship found. (joy, back to the desk)
Word count: about 100. Facts: see sources file. Callback: ends at the desk and the ship.

## Script: sea-clock-carpenter
Hook: The sea's biggest puzzle was solved by a carpenter with a clock.
1. The sea's biggest puzzle was solved by a carpenter with a clock. (hero with clock, workshop)
2. In 1714, the government offered up to twenty thousand pounds. The goal: find a ship's position east to west. (meeting hall, bag of coins)
3. Sailors could not tell, and ships got lost. Everyone knew the key was time. But clocks failed on wild waves. (ship deck, clock stopped)
4. John Harrison was a carpenter who taught himself clockmaking. He spent years building clock after clock. (workshop, hero building)
5. His fourth sailed to Jamaica for two months. It lost just five seconds. (ship, island harbor, joy)
6. The judges called it a fluke and asked for another test. A carpenter's clock. Five seconds. Not luck. (three judges, hero smug, clock)
Word count: about 100. Facts: see sources file. Callback: "carpenter with a clock" returns in the last line. No villain named: the Board's doubt is sourced, the rest of the dispute is not used.


## Prompts: earth-measured-with-stick
sent 2026-12-16
Story: ancient Alexandria, a librarian, a well, a stick. Pack of 8 images (no second character).

**1. Hero full body**
```
Full body character sheet, one character standing in a relaxed neutral pose, front view, a man of about 45 named Eratosthenes: tanned skin, short curly grey-brown hair, short neat grey-brown beard, large dark eyes, kind curious face, wearing a knee-length cream-white ancient Greek tunic with a blue border at the hem and neckline, brown leather sandals, a brown rope belt with a small rolled scroll tucked in, on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**2. Hero emotion grid 3x2**
```
Emotion sheet, 3 columns by 2 rows of head-and-shoulders portraits of the SAME character, a man of about 45 named Eratosthenes: tanned skin, short curly grey-brown hair, short neat grey-brown beard, large dark eyes, kind curious face, wearing a knee-length cream-white ancient Greek tunic with a blue border at the hem and neckline, brown leather sandals, a brown rope belt with a small rolled scroll tucked in. Expressions in order: calm, shock, smug, panic, joy, sad. Every cell has a flat pure green (#00B140) background, same size and camera distance, no text, no frames. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**4. Poses sheet 2x2**
```
Pose sheet, 2 columns by 2 rows, the SAME character in full body: a man of about 45 named Eratosthenes: tanned skin, short curly grey-brown hair, short neat grey-brown beard, large dark eyes, kind curious face, wearing a knee-length cream-white ancient Greek tunic with a blue border at the hem and neckline, brown leather sandals, a brown rope belt with a small rolled scroll tucked in. Poses: pointing with one arm, holding a rolled papyrus scroll in one hand, shrugging with open hands, both arms raised in triumph. Every cell flat pure green (#00B140) background, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6a. Background**
```
Interior of a grand ancient library in Alexandria around 240 BC: tall stone columns, shelves of rolled papyrus scrolls, a long wooden table with an oil lamp, warm golden light from high windows, sand-and-blue color palette. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6b. Background**
```
A sunny stone courtyard in a small southern Egyptian town, flat paved ground, mud-brick walls, a stone-ringed round well in the middle seen from the front, bright noon sun, a few palm trees behind the wall, deep blue sky. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6c. Background**
```
A bright open square in an ancient Egyptian coastal city at noon, plain pale paving stones in the foreground, white buildings with flat roofs, blue sea and sky in the distance, long open space on the ground where a shadow could fall. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6d. Background**
```
A long straight dusty caravan road through the Egyptian desert, sand dunes on both sides, the road running to a hazy horizon, pale orange sky, a few small stones at the roadside. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**7. Props sheet**
```
Props sheet, each object drawn big, separate and fully visible with space between them, a tall straight wooden stick standing upright in a small stone base with a short dark shadow beside it; a cutaway of a deep round stone well seen from the side, with a bright beam of sunlight shining straight down to the water at the bottom; a rolled papyrus scroll; a clay ball model of the Earth on a little wooden stand; a long coiled measuring rope with knots; a pair of simple clay oil lamps; a round sun with friendly rays and parallel straight rays drawn coming from it, all on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```


## Prompts: ocean-floor-map
sent 2026-12-16
Story: 1950s science lab, a mapmaker who is not allowed on the ship, her colleague (second character), a map of the seafloor. Pack of 10 images.

**1. Hero full body**
```
Full body character sheet, one character standing in a relaxed neutral pose, front view, a woman of about 35 named Marie Tharp, 1950s style: wavy shoulder-length dark brown hair with a side parting, round brown-framed glasses, warm friendly face, wearing a mustard-yellow cardigan over a white blouse, a dark teal knee-length skirt, flat brown shoes, a pencil tucked behind her ear, on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**2. Hero emotion grid 3x2**
```
Emotion sheet, 3 columns by 2 rows of head-and-shoulders portraits of the SAME character, a woman of about 35 named Marie Tharp, 1950s style: wavy shoulder-length dark brown hair with a side parting, round brown-framed glasses, warm friendly face, wearing a mustard-yellow cardigan over a white blouse, a dark teal knee-length skirt, flat brown shoes, a pencil tucked behind her ear. Expressions in order: calm, shock, smug, panic, joy, sad. Every cell has a flat pure green (#00B140) background, same size and camera distance, no text, no frames. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**3a. Second character full body**
```
Full body character sheet, one character standing in a relaxed neutral pose, front view, a man of about 35 named Bruce, a 1950s ocean scientist: short brown crew-cut hair, a bit of stubble, strong jaw, wearing a thick navy-blue knit sweater under an olive-green canvas jacket, grey work trousers and orange rubber boots, a stopwatch on a cord around his neck, on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**3b. Second character emotion grid 3x2**
```
Emotion sheet, 3 columns by 2 rows of head-and-shoulders portraits of the SAME character, a man of about 35 named Bruce, a 1950s ocean scientist: short brown crew-cut hair, a bit of stubble, strong jaw, wearing a thick navy-blue knit sweater under an olive-green canvas jacket, grey work trousers and orange rubber boots, a stopwatch on a cord around his neck. Expressions in order: calm, shock, smug, panic, joy, sad. Every cell has a flat pure green (#00B140) background, same size and camera distance, no text, no frames. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**4. Poses sheet 2x2**
```
Pose sheet, 2 columns by 2 rows, the SAME character in full body: a woman of about 35 named Marie Tharp, 1950s style: wavy shoulder-length dark brown hair with a side parting, round brown-framed glasses, warm friendly face, wearing a mustard-yellow cardigan over a white blouse, a dark teal knee-length skirt, flat brown shoes, a pencil tucked behind her ear. Poses: pointing with one arm, holding a large rolled map in one hand and a pencil in the other, shrugging with open hands, both arms raised in triumph. Every cell flat pure green (#00B140) background, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6a. Background**
```
A 1950s science laboratory office: a large sloped drafting table covered with a huge half-drawn map, a desk lamp, shelves with rolls of paper and rulers, a big window, warm cream-and-teal colors, mid-century furniture. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6b. Background**
```
The deck of a small 1950s research ship at sea in daylight: wooden deck, a winch and a rope, a cable going over the side, a lifebuoy hanging on the rail, wide grey-blue ocean and sky behind, no people. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6c. Background**
```
A cartoon cross-section view of the deep Atlantic ocean: dark blue water at the top fading to deep navy, a long underwater mountain range in the middle of the sea floor with a deep V-shaped valley down its center, glowing orange-red cracks at the bottom of the valley, no creatures, no text. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6d. Background**
```
A 1950s meeting room in a science building: a long wooden table with chairs, a big empty wall-mounted blackboard, a window with blinds letting in stripes of light, a rotary desk phone, teal and yellow colors. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**7. Props sheet**
```
Props sheet, each object drawn big, separate and fully visible with space between them, a big unrolled paper map of the ocean floor with a long ridge and a V-shaped valley down the middle (no text on it); a stack of paper tapes covered with wavy lines; a pencil and a ruler; a round old-fashioned desk lamp; a ship's sonar device (a box with a long wavy sound line coming out of it); a map of the Atlantic with many small red dots lined up along the valley; a coffee cup; a globe of the Earth, all on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```


## Prompts: sea-clock-carpenter
sent 2026-12-16
Story: 1700s England, a carpenter who builds a clock, a ship, a board of judges. Pack of 9 images (no second character; an extras sheet of judges).

**1. Hero full body**
```
Full body character sheet, one character standing in a relaxed neutral pose, front view, a man of about 45 named John Harrison, 18th-century English craftsman: long thin nose, tired kind eyes, short brown hair tied at the back with a black ribbon (no wig), wearing a cream linen shirt with rolled-up sleeves, a brown waistcoat, a brown leather work apron, knee-length dark breeches, white stockings, black shoes with buckles, a tiny screwdriver tucked behind his ear, on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**2. Hero emotion grid 3x2**
```
Emotion sheet, 3 columns by 2 rows of head-and-shoulders portraits of the SAME character, a man of about 45 named John Harrison, 18th-century English craftsman: long thin nose, tired kind eyes, short brown hair tied at the back with a black ribbon (no wig), wearing a cream linen shirt with rolled-up sleeves, a brown waistcoat, a brown leather work apron, knee-length dark breeches, white stockings, black shoes with buckles, a tiny screwdriver tucked behind his ear. Expressions in order: calm, shock, smug, panic, joy, sad. Every cell has a flat pure green (#00B140) background, same size and camera distance, no text, no frames. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**4. Poses sheet 2x2**
```
Pose sheet, 2 columns by 2 rows, the SAME character in full body: a man of about 45 named John Harrison, 18th-century English craftsman: long thin nose, tired kind eyes, short brown hair tied at the back with a black ribbon (no wig), wearing a cream linen shirt with rolled-up sleeves, a brown waistcoat, a brown leather work apron, knee-length dark breeches, white stockings, black shoes with buckles, a tiny screwdriver tucked behind his ear. Poses: pointing with one arm, holding a round brass pocket-watch-like sea clock in both hands, shrugging with open hands, both arms raised in triumph. Every cell flat pure green (#00B140) background, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**5. Extras sheet**
```
Extras sheet, three different stern men standing side by side with space between them, 18th-century English judges: each wears a tall curled white powdered wig, a long black coat with white neck cloth, and black buckled shoes; one holds a feather quill pen, one holds a thick ledger book, one crosses his arms and raises one eyebrow; they look doubtful and unimpressed, full body, on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6a. Background**
```
A cluttered 18th-century English clockmaker's workshop: a wooden workbench covered with brass gears and small tools, a big wall of ticking clocks and wooden pendulum clocks, a leaded window with soft daylight, wooden beams, warm brown and brass colors. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6b. Background**
```
The deck of an 18th-century wooden sailing ship at sea in rough waves: big wooden mast and rigging, tilted horizon, grey-blue stormy sky and white-capped waves, no people, no text. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6c. Background**
```
A formal 18th-century London meeting hall: a long polished table with green cloth, high-backed wooden chairs, tall arched windows, dark wooden walls, a large painting-sized blank map frame on the wall, candles, no people. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**6d. Background**
```
A calm blue tropical sea and a green hilly island with a small wooden harbor in the distance under a bright sunny sky, a wooden jetty in the foreground, warm and cheerful colors, no people, no ships. Vertical 9:16 composition, empty scene with no people and no text, a bit of empty floor space in the lower third for characters to stand. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```

**7. Props sheet**
```
Props sheet, each object drawn big, separate and fully visible with space between them, a round brass sea clock with a white face, black hands and a visible tiny balance wheel inside; a small pocket watch on a chain; a heavy tall pendulum clock made of wood; a hand-drawn old sea chart on parchment with a compass rose and a wavy coastline (no text); a leather bag with gold coins; a feather quill pen and inkwell; a wooden sextant; a sealed wooden chest with brass corners, all on a flat pure green (#00B140) background, nothing else in frame, no text. Flat 2D cartoon illustration, thick dark outlines, bold saturated colors, simple shading, big expressive head with large eyes, slightly textured paper feel
```



## Direction: earth-measured-with-stick (FINAL, owner's director pass 2026-12-16; production follows this)
9:16, ~40 s. Rules: hook in 1-2 s (close-up of Eratosthenes holding a stick + title); last frame = first frame (same background, pose, stick, composition) for a seamless loop; titles in the lower third, 3-5 words, key word coloured, never over the face; transitions 0.3 s crossfade or pan, no effects; quiet synthesized music, short SFX; alternate close, medium and wide shots; no long static shots; maths shown graphically; no random characters; same character design everywhere.
Narration (final, replaces the script above; facts checked in stories-sources/earth-measured-with-stick.md; "travelers estimated" = walkers/caravan distance per sources; never claim exact accuracy):
"Two thousand years ago, a librarian measured the whole Earth. With a stick. He worked in Egypt's great library. One day, he read about a well far to the south. At noon on midsummer day, sunlight reached the very bottom. No shadow. But in Alexandria, on that same day, another stick cast a small shadow. Just one fiftieth of a circle. Travelers estimated the distance between the two cities at five thousand stadia. He multiplied by fifty. Two hundred fifty thousand stadia. His estimate came remarkably close to Earth's circumference. A stick. A shadow. And one brilliant idea."
| s | scene | camera | title | sound |
|---|---|---|---|---|
| 0-4 | library, close-up of Eratosthenes with stick, sly smile | fast close-up, slow pull-back; stick revealed on "stick" | HE MEASURED THE EARTH. | ding on "stick" |
| 4-9 | reading scroll; schematic well fades in | pan scroll -> well | A WELL IN THE SOUTH | papyrus rustle |
| 9-15 | well cutaway, vertical sunbeam to the water, he enters surprised | slow move down the beam | NO SHADOW. ANYWHERE. | rising tone, silence on "No shadow" |
| 15-22 | Alexandria square, stick with short shadow, he points; animated diagram: angle 7.2 deg between ray and stick = 1/50 of a circle | close-up of shadow -> diagram | JUST 1/50 OF A CIRCLE | tick when shadow appears |
| 22-30 | desert road Alexandria-Syene wide, then him calculating; numbers appear 5,000 / x 50 / = 250,000 | fly over road, push in to formula | 5,000 x 50 | soft steps, click on result |
| 30-40 | library, he holds a small Earth model, calm triumph; titles 250,000 STADIA then ONE BRILLIANT IDEA. | slow pull-back, ends on the first-frame composition | (as left) | soft chord, silence |
Open production notes (research desk): (1) loop vs Earth model: the 30-40 s shot has the globe in his hand, so for the loop dissolve the globe out in the last 1-2 s and land on the 0 s frame (stick in hand, same pose); (2) the pack has no "holding a stick" pose: the engine must composite the stick prop (props sheet) into his hand, or the owner generates one extra pose "holding a long wooden stick upright"; (3) the 7.2 deg diagram and the number titles are drawn by the engine, not Gemini; (4) Syene not named on screen, "the south" only.
