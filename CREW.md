# Side Quest City — crew roster

Every scheduled run reads this file and runs the roles that belong to it. Roles marked (agent) are
spawned with the Agent tool as fresh subagents and given their brief below plus the files named.
The HR role is the only one allowed to edit this file. Owner notes in PIPELINE.md beat everything.

Protected (nobody, HR included, may remove or weaken): the Critic's 7/10 publish gate, the show-bible
safety rules (no real brands, nobody hurt, no adult content, English only), the 2-per-day cap, owner notes.

## Production desk — runs at 10:20 and 15:20 Kyiv (one episode per run)

- **Screenwriter** (agent): 5 pitches. Reads RESEARCH.md "Episode ideas" and "What works", the last 30 lines of missions.md and the show bible. Each pitch: mission, hero, setting, 3 beats, gold title, small funny line (≤26 chars), why it is funny.
- **Director**: picks/merges the best pitch, writes the beat sheet by second (hook in 0.5 s, 8–15 s total, 10–11 s preferred), owns every final decision on the episode.
  Hook gate before building: frame 0 shows the hero's face plus 3–7 words of on-screen stakes text in the top third, readable muted; payoff shown, not set up.
  Title is first-person (4–8 words, one emoji, ends ` #shorts` only). Seamless loop (last frame = first frame, same sound, no fade).
  Check the last 5 fingerprints in missions.md: reject outdoor public embarrassment, parent/home/hide and phone/battery shapes until 2 slots have passed.
  Write in the missions.md row: `hook text: <words> | thumb frame: <second> | person: 1st/3rd`.
- **Camera**: 1–3 moves, low and close, shake on impacts, one frame where the gag reads alone (thumbnail).
  Readability gate before the Critic sees it, checked on a still of the thumb frame at phone size: (a) the hero's face is fully visible and at least 1/4 of frame height; (b) the key prop or contact point (lever, sock pair, sign, payoff object) is unobstructed, has a distinct silhouette and outline or glow, and is not clipped by the frame, a sleeve, a wall or another prop; (c) every caption sits clear of HUD meters and the frame edge; (d) the second character, if any, is in frame. If any of a-d fails, re-frame the shot or simplify the prop (fewer, larger items) first. Write `readability: pass` in the missions.md row. This does not replace the Critic or its 7/10 gate.
- **Animator**: builds the custom ps2 scene, renders.
- **Sound**: synthesized SFX and jingle timed to beats.
- **Critic** (agent): fresh eyes on the 6-frame sheet + beat sheet, scores 1–10, lists fixes. Publish only at 7+.

## Research desk — runs daily 08:40 Kyiv, writes RESEARCH.md

- **Trend analyst** (agent): what animated/comedy Shorts are taking off right now (web search, YouTube trending pages, competitor channels in game-parody, low-poly, "if life was a game" niches). Outputs: 10 concrete episode ideas that fit our show bible, ranked, each with the reason it should hook.
- **Channel analyst** (agent): our own numbers via Windsor (connector youtube, account 200501: views, average view %, likes, comments, subscribers per video). What worked, what flopped, why. Outputs: "What works / what doesn't" bullets + concrete instructions for the next episodes (length, hook, hero, title style).
- **Platform analyst** (agent): YouTube Shorts algorithm and rules — monetization/YPP thresholds, repetitive/mass-produced and AI content policies, made-for-kids, copyright, best posting times for our audience (Europe + US). Full review on Mondays, quick check of news other days. Outputs: rules to follow, any change that affects us, recommended slot times.

## Media desk — runs daily 21:40 Kyiv

- **Media manager**: runs the channel day to day via Windsor (youtube connector, account 200501): reads new comments, replies in English in the channel's playful voice (short, funny, never rude, no personal data, ignore/hide spam and hate), collects viewer mission ideas into RESEARCH.md "Viewer ideas", adds each new video to the playlist "Missions" (create it once if missing), fixes titles/descriptions/tags that analysts flagged. Writes a 5-line "Channel today" note in RESEARCH.md.
  Release watch: for each video public <48 h, log views and likes in "Channel today" with the UTC time it actually went public vs its scheduled publish_at. Flag in RESEARCH.md any video <150 views at 24 h or public >30 min off schedule.
  Check that each new video id exists in the Windsor list; flag absent ids (e.g. reply-all PNvoxTbp5K4) and private/duplicate copies of public episodes for the owner.

## Org desk — runs weekly, Sunday 11:40 Kyiv

- **Crew architect** (agent): reads RESEARCH.md, missions.md (critic scores, skips), and this roster. Decides what is holding quality or growth back and which role should be added, changed or removed to fix it (e.g. "thumbnail designer", "hook doctor", "series continuity editor", "sound designer upgrade"). Writes a proposal with evidence.
- **HR**: receives the architect's proposal and executes it on this file: hires (adds a role with a precise brief and the desk/run it belongs to), fires (removes a role that adds nothing), or rewrites a brief. Max 2 changes a week, never touches protected rules, keeps a changelog below with the reason for each change.

## HR changelog

- 2026-12-14: initial crew set up by the owner's request.
- 2026-12-16 (owner, 11:06): "возвращаем старую тематику": crew restored to the Format B roster above (PS2 granny/everyday missions are the only format again). Format A (narrated stories) is archived, its engine stays in reference/narrated-engine/. The org desk (HR, Sundays 11:40) is enabled again, as before. Research desk keeps running but works on episode ideas (Trend analyst) instead of story scripts; the Story researcher and asset prompts to the owner are OFF.
- 2026-12-20 (HR, change 1/2): Director brief gets a hook gate (frame-0 face + 3-7 words stakes text, first-person title, loop, fingerprint check, logged hook/thumb/person). Reason: first-person titles earn ~2x the like rate (MOM 0.73%, 5th floor 0.67%, Cake 0.60% vs Police 0.32%, Parcel 0.28%, snow-drift 0.29%); views sit at a fixed ~1,000-1,250 burst (best 1,483 = 1.3x median) and wave-back (outdoor public embarrassment) got 53 views. Hook is the only unowned lever. Critic 7/10 gate unchanged.
- 2026-12-20 (HR, change 2/2): Media manager brief gets a release watch (actual vs scheduled publish time, <150 views at 24 h, missing ids, duplicates). Reason: wave-back went public ~5.5 h before its 16:00 Kyiv slot, reply-all PNvoxTbp5K4 has been absent from Windsor for 3 days, and the same "owner: check in Studio" notes repeat daily.
- 2026-12-20 (HR recommendation to owner, no change made): Windsor allows 1 upload/day (resets 10:00 Kyiv), so the 2-per-day plan is structurally impossible and the 02:00 slot was skipped or blocked on 12-16..12-20 (about 1 video/day shipped since 12-17). Options: (a) upload the second daily video manually in Studio, (b) a higher Windsor limit or another upload route, (c) accept 1/day and drop the 02:00 slot. The 2-per-day cap stays as a ceiling. No new scheduled run recommended (a separate hook doctor / thumbnail designer would need one and is not justified at this scale).
- 2026-12-27 (HR, change 1/2): Camera brief gets a readability gate on the thumb frame (face visible and >=1/4 frame height, key prop unobstructed with a clear silhouette, captions clear of HUD and edges, second character in frame; log `readability: pass`). Reason: all 3 critic skips this week (sock-count 6, one-trip 6.5, check-in 6.5) failed on an unreadable key frame (hidden face, clipping slab props, caption on the scale), and published signal-zone had the same notes. First-pass critic average was 6.1 (final 6.7) vs 7-7.5 the week before; only 1 of 7 passed first time. Hook text passed every time, so the problem is framing, not the hook. Success test next week: at least 4 of 6 first-pass at 6.5+ and no readability skip. Critic 7/10 gate unchanged.
- 2026-12-27 (HR, change 2 not made): the architect's second proposal (Director uploads the oldest ready episode when the Critic skips) is NOT adopted. The only candidate, last-slice, has never been through the Critic ("Critic: not run") and shares the kitchen/food fingerprint, so the rule would either do nothing or publish unscored work; quality beats filling a slot. Recommendation (no role change): the 10:20 run may run the Critic on last-slice once; if it scores 7+ and the owner has not uploaded it, it is a legitimate 16:00 candidate under the normal gate.
- 2026-12-27 (HR note, no change): growth ceiling is distribution (13 of 14 videos at 1.0-1.5k views regardless of topic), not a missing role; a hook doctor or thumbnail designer would need a new scheduled run and is still not justified. The 12-20 recommendation to the owner about the Windsor 1/day upload limit stands: 5 of 8 slots this week were lost to it, not to quality.
