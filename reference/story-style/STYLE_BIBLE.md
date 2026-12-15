# STYLE BIBLE: narrated "story" Shorts (reference: 20 shorts of the Ricks Clips format)
Measured on 20 reference shorts, 34,464 frames, 720x1280, 30 fps, 39-67 s each (median about 60 s), 19.5 minutes in total.
Script: analyze_video.py (OpenCV; per-frame brightness, contrast, saturation, warmth, sharpness, frame difference, camera shift by phase correlation).
Contact sheets: hooks_01-10.jpg, hooks_11-20.jpg (frames at 0, 0.5, 1, 2, 4 and 10 s of every video).
USE THE STYLE, NEVER THE CONTENT: do not copy their characters, scripts, titles, jokes, thumbnails or designs (see COMPLIANCE CHECKLIST in PIPELINE.md). Build our own characters and world.

## 1. What the format is
- A 2D cartoon cast (round white head, two dot eyes, thin stick limbs, simple clothes) acting inside a rich, lit 3D-looking world. Flat characters + deep world is the signature.
- One narrator (calm, deadpan, fast) tells a short true-sounding story with a surprising action and a payoff. Facts are framed as a story with a person and a mistake, not as a list.
- One big word at a time on screen, bottom third, white bold text with a dark outline, switching about 2-3 words a second in sync with the voice.

## 2. Hard numbers
| thing | value |
|---|---|
| length | 39-67 s, 14 of 20 between 55 and 66 s |
| frame rate | 30 fps, 720x1280 |
| average brightness (0-255) | 117 (range 66-153), contrast (std) 50 |
| saturation (HSV mean) | 45% (range 28-65%) |
| colour temperature | varies by story: warm (R minus B up to +62) or cold (down to -32); each video commits to one palette |
| sharpness (Laplacian variance, full frame) | median 577 (range 340-1,360): crisp edges, not blurry |
| black frames | 0.0% (no fades to black) |
| static camera frames (shift < 0.3 px and almost no change) | only 2.5% |
| camera shift | median 1.5 px per frame, 90th percentile 7 px, fast moves (>15 px/frame) in 4% of frames |
| hard cuts | rare: 56 in 20 videos (many videos have none). Scenes change by camera moves, whip pans, dolly-ins and objects crossing the frame |
| first hard cut | typically after 14-35 s; the hook is carried by motion and the voice, not by cutting |
| last frame vs first frame | not a loop (they end on the punchline) |

## 3. The hook (first 1.5 s)
- Frame 0 already shows the character in the situation with the first word on screen (no logo, no title card, no black).
- The first shot is a CLOSE or medium shot of the face or a hero object (a cheque, a button, a gun, a bait shop counter), then the camera pulls out or whips to show the world by about 1.5-2 s.
- The first sentence names the strange fact or a clear stake ("If you ...", "A man ...", "He ..."). Words change roughly every 0.5 s from the very first frame.
- The camera never rests: slow push-in or drift from frame 1.

## 4. Camera and motion
- Continuous camera movement in nearly every frame (slow push-in, orbit, tilt, whip pan to the next place).
- Scene-to-scene links by an object, light flash or whip pan; the story hops to a new location every 3-6 s (about 12 locations in a minute).
- Characters pose with big simple gestures; faces are the acting (eyebrows, eye size, a grin).
- Inserts: a close-up of the key object (ticket, button, clock, coin) every 5-8 s to make the point readable without sound.

## 5. Light and colour
- Strong key light and a coloured mood per story (golden hour, night blue, interior lamp with a cone of light, saturated candy interior). Visible depth of field and light bloom on bright spots.
- Backgrounds are detailed and stylised (wood, stone, grass, tiles with texture), characters stay flat with a thick dark outline; the contrast between the flat hero and the textured world makes the hero pop.
- Palette per episode: 3-4 main colours plus one accent (for example a red button or a gold object).

## 6. Text and sound
- Captions: one word (sometimes two), centered in the lower third, bold sans, white fill, dark outline, a pop-in scale on each change. Key nouns can use a highlight colour.
- No other text except in-world signs, numbers and labels (a cheque amount, a ticket, a clock).
- Voice: calm, matter-of-fact male English narration at a fast pace, followed by a sharp last line that invites an argument (this drives comments).
- Music: low, quiet bed under the voice, with hits for impacts (a thud, a whoosh on whip pans).

## 7. Story shape (about 60 s)
1. 0-3 s: hook, a stake or a strange claim.
2. 3-15 s: set-up of the person and the problem.
3. 15-45 s: escalation in 3-4 beats, each in a new location with a new visual gag.
4. 45-58 s: twist or payoff (the "hidden reason" or the smart trick).
5. last 2-3 s: a punchy line that ends with an arguable statement.

## 8. How WE apply it (our own world, never their cast)
- Our cast: keep a small set of our own recurring characters (granny, Dad, courier Dev) as the cartoon cast; world in our PS2-style 3D with a coloured mood per episode.
- Narration with the local Kokoro voice (English), one-word captions in the lower third, 30 fps, 1080x1920.
- First frame: hero already in the situation, first word visible. No title card before the story.
- Camera always moving, hard cuts only on purpose; no fades to black.
- Length for the test: 30-45 s first, then see retention; not 60 s until the hook works.
- Compliance checklist in PIPELINE.md applies to every story (facts verified, varied structure, original work).
