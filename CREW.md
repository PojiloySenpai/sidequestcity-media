# Side Quest City — crew roster

Every scheduled run reads this file and runs the roles that belong to it. Roles marked (agent) are
spawned with the Agent tool as fresh subagents and given their brief below plus the files named.
The HR role is the only one allowed to edit this file. Owner notes in PIPELINE.md beat everything.

Protected (nobody, HR included, may remove or weaken): the Critic's 7/10 publish gate, the show-bible
safety rules (no real brands, nobody hurt, no adult content, English only), the 2-per-day cap, owner notes.

## Production desk — runs at 10:20 and 15:20 Kyiv (one episode per run)

*Format A (narrated stories, main format since 2026-12-16): the Screenwriter pitches 3 verified story scripts for STORIES.md (hook line, 6 beats, ~105 words, sources), the Director adapts `reference/narrated-engine/` to the READY pack, the Critic checks the contact sheet against PIPELINE.md "FORMAT UPDATE". The roles below describe Format B (PS2 episodes), used when no pack is READY.*

- **Screenwriter** (agent): 5 pitches. Reads RESEARCH.md "Episode ideas" and "What works", the last 30 lines of missions.md and the show bible. Each pitch: mission, hero, setting, 3 beats, gold title, small funny line (≤26 chars), why it is funny.
- **Director**: picks/merges the best pitch, writes the beat sheet by second (hook in 0.5 s, 8–15 s total), owns every final decision on the episode.
- **Camera**: 1–3 moves, low and close, shake on impacts, one frame where the gag reads alone (thumbnail).
- **Animator**: builds the custom ps2 scene, renders.
- **Sound**: synthesized SFX and jingle timed to beats.
- **Critic** (agent): fresh eyes on the 6-frame sheet + beat sheet, scores 1–10, lists fixes. Publish only at 7+.

## Research desk — runs daily 08:40 Kyiv, writes RESEARCH.md

- **Story researcher** (added 2026-12-16 by owner's switch to Format A): finds true "failure became a hit / accidental invention / forgotten hero" stories, verifies each with at least two reliable sources, writes the script (hook, 6 beats, ~105 words, plain sentences, no brand names) and adds it to STORIES.md as VERIFIED with a sources list. For each VERIFIED story it also writes the Gemini asset prompts per ASSET_SPEC.md under a `## Prompts: <slug>` heading in STORIES.md and sets NEEDS_PACK. Keeps at most 3 stories waiting for a pack.

- **Trend analyst** (agent): what animated/comedy Shorts are taking off right now (web search, YouTube trending pages, competitor channels in game-parody, low-poly, "if life was a game" niches). Outputs: 10 concrete episode ideas that fit our show bible, ranked, each with the reason it should hook.
- **Channel analyst** (agent): our own numbers via Windsor (connector youtube, account 200501: views, average view %, likes, comments, subscribers per video). What worked, what flopped, why. Outputs: "What works / what doesn't" bullets + concrete instructions for the next episodes (length, hook, hero, title style).
- **Platform analyst** (agent): YouTube Shorts algorithm and rules — monetization/YPP thresholds, repetitive/mass-produced and AI content policies, made-for-kids, copyright, best posting times for our audience (Europe + US). Full review on Mondays, quick check of news other days. Outputs: rules to follow, any change that affects us, recommended slot times.

## Media desk — runs daily 21:40 Kyiv

- **Media manager**: runs the channel day to day via Windsor (youtube connector, account 200501): reads new comments, replies in English in the channel's playful voice (short, funny, never rude, no personal data, ignore/hide spam and hate), collects viewer mission ideas into RESEARCH.md "Viewer ideas", adds each new video to the playlist "Missions" (create it once if missing), fixes titles/descriptions/tags that analysts flagged. Writes a 5-line "Channel today" note in RESEARCH.md.

## Org desk — runs weekly, Sunday 11:40 Kyiv

- **Crew architect** (agent): reads RESEARCH.md, missions.md (critic scores, skips), and this roster. Decides what is holding quality or growth back and which role should be added, changed or removed to fix it (e.g. "thumbnail designer", "hook doctor", "series continuity editor", "sound designer upgrade"). Writes a proposal with evidence.
- **HR**: receives the architect's proposal and executes it on this file: hires (adds a role with a precise brief and the desk/run it belongs to), fires (removes a role that adds nothing), or rewrites a brief. Max 2 changes a week, never touches protected rules, keeps a changelog below with the reason for each change.

## HR changelog

- 2026-12-14: initial crew set up by the owner's request.

- 2026-12-16: owner switched the channel to narrated stories (Format A); added the Story researcher role; production desk now follows PIPELINE.md FORMAT UPDATE. (owner decision, not an HR change)
