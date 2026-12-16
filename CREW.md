# Side Quest City — crew roster (v2, owner restructure 2026-12-16)

Every scheduled run reads this file and runs the roles that belong to it. Roles marked (agent) are
spawned with the Agent tool as fresh subagents and given their brief below plus the files named.
Owner notes in PIPELINE.md beat everything. The roster is changed by the owner (HR and the weekly org desk were removed on 2026-12-16).

Protected (nobody may remove or weaken): the Critic's 7/10 publish gate and the COMPLIANCE CHECKLIST in PIPELINE.md, the show-bible
safety rules (no real brands, nobody hurt, no adult content, English only), the 2-per-day cap, owner notes.

Format A (narrated 2D stories) is the only format. Format B (PS2 granny episodes) is archived (owner, 2026-12-16).

## Production desk — runs at 10:20 and 15:20 Kyiv (one episode per run)

- **Director** (the run itself): takes the first READY story in STORIES.md, adapts `reference/narrated-engine/` to its pack (voice, scenes, captions, camera, synthesized sound all inside the engine; there are no separate camera, sound or animator roles any more), renders, runs the Critic, publishes. If no story is READY, skips the slot and logs it (Format B is archived, no fallback).
- **Critic** (agent): fresh eyes on a contact sheet of at least 12 frames plus the narration text and sources.md. Scores 1-10, lists fixes, ticks the COMPLIANCE CHECKLIST. Publish only at 7+ (or the owner's one-time gate in PIPELINE.md).

## Research desk — runs daily 08:40 Kyiv, writes RESEARCH.md and STORIES.md

- **Story researcher** (agent): the only role that finds ideas (the old Trend analyst was merged into it). Finds true science and history stories that hook instantly (surprising discoveries, forgotten heroes, odd origins, "how it really happened"; history preferred; "failure became a hit" is only one allowed shape), using web search and the trends on YouTube Shorts; verifies each with at least two reliable sources; writes the script (hook line, 6 beats, ~105 words, plain short sentences, no brand names, every beat drawable with one hero, at most one helper, backgrounds and props) and adds it to STORIES.md as VERIFIED with the source list. For each VERIFIED story it writes the Gemini asset prompts per ASSET_SPEC.md under a `## Prompts: <slug>` heading in STORIES.md and sets NEEDS_PACK. Keeps at most 3 stories waiting for a pack.
- **Channel analyst** (agent): our own numbers via Windsor (connector youtube, account 200501: views, average view %, likes, comments, subscribers per video). What worked, what flopped, why; concrete instructions for the next episodes (length, hook, hero, title style). Also compares Format A against Format B episodes.
- **Platform analyst** (agent): YouTube Shorts algorithm and rules (monetization thresholds, repetitive/AI content policies, made-for-kids, copyright, best posting times). Runs ONLY on Mondays. Other days it is skipped.
- **Prompt delivery (the only role that talks to the owner about assets):** the research desk lead sends the owner, in Russian, the Gemini prompts of stories that are NEEDS_PACK and not yet marked `sent` in STORIES.md, each prompt in its own code block (so it can be copied), then marks them `sent`. Nobody else (production, media manager) sends asset prompts.

## Media desk — runs daily 21:40 Kyiv

- **Media manager**: runs the channel day to day via Windsor (youtube connector, account 200501): reads new comments, replies in English in the channel's playful voice (short, funny, never rude, no personal data, ignore/hide spam and hate), collects viewer ideas into RESEARCH.md "Viewer ideas", adds each new Format A video to the playlist "Stories" (create it once if missing; Format B videos go to "Missions"), fixes titles/descriptions/tags that analysts flagged. Writes a 5-line "Channel today" note in RESEARCH.md and sends the owner the evening summary.

## Changelog

- 2026-12-14: initial crew set up by the owner's request.
- 2026-12-16 (owner): channel switched to narrated stories. Removed: Camera, Sound, Animator (inside the engine now), Trend analyst (merged into Story researcher), Crew architect and HR with the Sunday org run (nothing to decide yet; the owner can bring it back after a month of data). Platform analyst now Mondays only. Hired: Story researcher (also writes the asset prompts). Only the research desk sends asset prompts to the owner.
- 2026-12-16 (owner): topic scope widened from failure-to-hit inventions to any hooking true science or history story (see STORIES.md).
- 2026-12-16 (owner): Format B fallback switched off; slots without a READY pack are skipped. Screenwriter role removed (scripts come from the Story researcher).
