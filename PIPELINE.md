# Side Quest City — production pipeline (read fully before every run)

YouTube channel **Side Quest City** (@SideQuestCitys; the short-lived rename to "Wait, Really?" was undone by the owner on 2026-12-16). Faceless, English-only Shorts. Main format again (owner, 2026-12-16 11:06): the PS2 'Side Quest City' missions described below.
Format: ordinary people do everyday errands as if they were missions in a PS2-era open-world game
(soft low-res 3D, wet neon night streets, wanted stars, gold **MISSION PASSED** title + one funny
small line). Audience: teens and young adults worldwide. NOT made for kids.

The owner handed the channel over to full automation. Each run makes **one** finished Short and
schedules it. Quality beats quantity: if the episode is not funny or looks broken, skip the slot and
log why. Never publish something you would not watch twice.

## FORMAT (owner, 2026-12-16 11:06): back to the original PS2 missions

The narrated-story experiment (Format A: `glue-origin`, `earth-measured-with-stick`) did not take off, so the owner returned the channel to **Format B: PS2-style everyday missions** (granny, Dad, courier Dev, 8-15 s, MISSION PASSED / FAILED). Format B is the ONLY format again; Format A is ARCHIVED (engine in `reference/narrated-engine/`, packs in `packs/`, do not produce it, do not ask the owner for asset packs). Use sections 1-6 below as before; the title pattern is the old one (hook first, ends with ` #shorts`) and the description follows the old pattern. The episodes `glue-origin` and `earth-measured-with-stick` were uploaded by the owner himself: never upload them. If no episode passes the Critic's 7/10 gate, skip the slot and log why.

## 0. Which slot is this run

Runs fire at 10:20 and 15:20 Europe/Kyiv. Slots are aimed at the English-speaking audience (US evening / morning):
- run before 13:00 Kyiv (the 10:20 run) → slot **16:00 Kyiv** today (09:00 New York)
- run after 13:00 Kyiv (the 15:20 run) → slot **02:00 Kyiv the NEXT calendar day** (19:00 New York the day before)
Convert the slot to an ISO time with the correct UTC offset: in winter (late Oct to late March) Kyiv is UTC+02:00, in summer UTC+03:00.
In December use +02:00. Print the final `publish_at` string and double-check it before uploading (an hour of error publishes the video early).
If the slot is already less than 25 minutes away, schedule the next free slot instead.
In missions.md write the slot as its Kyiv date and time (for example `2026-12-16 02:00`).
Check `missions.md`: if this slot already has an entry, do nothing and stop.

## 1. Setup (fresh cloud session)

```bash
REPO=/home/claude/sidequestcity-media            # clone of PojiloySenpai/sidequestcity-media (main)
PS2=$(dirname "$(find / -path '*animation-skills/skills/ps2/SKILL.md' 2>/dev/null | head -1)")
KIT=$(python3 -c 'import os,sys;print(os.path.realpath(os.path.join(sys.argv[1],"..","..","kit")))' "$PS2")
# GSAP: the kit's setup.sh fetches it from a CDN that is blocked; take it from npm instead
[ -s "$KIT/vendor/gsap.min.js" ] || (mkdir -p /tmp/g && cd /tmp/g && npm i gsap@3.12.5 --silent && mkdir -p "$KIT/vendor" && cp node_modules/gsap/dist/gsap.min.js "$KIT/vendor/")
[ -d "$KIT/node_modules/three" ] || (cd "$KIT" && npm install --silent --no-audit --no-fund)
# Chrome: hyperframes cannot download one; point it at the preinstalled headless shell
export HYPERFRAMES_BROWSER_PATH=$(ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1)
```
Load the `animation-skills:ps2` skill with the Skill tool and read it: it documents the whole kit
(people, cars, city, effects, HUD, timing helpers). `reference/granny-chase-scene.html` is a finished,
working custom scene (episode 1) to copy patterns from.

Known kit gotchas (already solved in the reference scene):
- `Stage.render` clamps the ghost frame time to `Math.max(0, …)`. If your scene uses negative time,
  change it to `Math.max(-99, …)` or the car doubles on screen.
- `build.py` makes 4.4 s + `hold`. For a longer film set `"hold"` in the spec.
- Hide the button prompt and the radar in the HUD (`pr.style.visibility='hidden'`, radar
  `display='none'`). The owner does not want them. Wanted stars and the title stay.
- Snapshots: `python3 "$PS2/build.py" spec.json --snap 1,3,5` (fast). Full render takes 3–4 min.

## 2. The crew

The current roster and every role's brief live in **CREW.md** (HR may change it weekly). Read it and run the
*Production desk* roles. Also read **RESEARCH.md** (ideas, what works, platform rules) before pitching.
The defaults below apply when CREW.md does not say otherwise.


1. **Screenwriter** (Agent, general-purpose). Give it this file's *Show bible* section and the
   last 30 lines of `missions.md`. It returns 5 pitches, each: mission name, hero, setting,
   3-beat story (setup → escalation → absurd payoff), the gold title, the small funny line (≤26
   chars), why it is funny in one sentence. No repeats of logged missions.
2. **Director** (you). Pick the strongest pitch (or merge two). Write a beat sheet by second:
   hook in the first 0.5 s, escalation, the payoff/crash, title at the end. 8–15 s total.
3. **Camera** (you). Plan 1–3 camera moves: low, close, wide lens, shake on impacts. At least one
   moment where the gag reads clearly in a single frame (that frame is the thumbnail).
4. **Animator** (you). Build the scene as a custom template next to a spec (see the ps2 skill
   "Make another scene"). Keep the kit's style kit untouched. New props/places from `Build()`.
5. **Sound**. Adapt `reference/granny-chase-sfx.py`: synthesized engine/siren/whoosh/impacts/
   jingle timed to your beats. Mux with `ffmpeg -map 0:v -map 1:a -c:v copy -c:a aac`.
6. **Critic** (Agent, general-purpose, fresh eyes). Give it the 6-frame contact sheet + beat sheet.
   It answers: Is the gag readable with sound off? Is the first frame a hook? Anything broken
   (doubles, clipping, cut-off text, empty frames, frames outside the red safe box)? Score 1–10.
   Below 7 → fix and re-check (max 2 loops). Still below 7 → skip the slot, log it.

## 3. Show bible

- Recurring star: **Granny** (white bun, pink cardigan, big pink glasses, beige sedan BABA 77).
  About half the episodes feature her; others introduce new everyday heroes (a courier, a dad at
  IKEA, a student late for the exam, a cat, a neighbour with a drill…). Recurring heroes are good.
- Missions are everyday errands treated as life-or-death: sales, queues, last bus, Wi-Fi password,
  parking spot, Black Friday, taking out the trash, getting home before mom, etc.
- Joke rule: the payoff line must flip the epic action into something petty ("made it to the 50% sale").
  Also allowed: **MISSION FAILED** with a funny reason, "+RESPECT", "NEW HIGH SCORE".
- Text: English only, short. No other languages on screen or in metadata.
- No real brands, games, logos or characters (no GTA, Rockstar, Roblox, Sims, IKEA name on screen…).
  Draw your own city and shop names.
- Nobody gets hurt: fruit, boxes, hubcaps fly; people jump aside; cars crumple cartoonishly.
- Not made for kids, but nothing adult: no swearing, no alcohol/drugs, no sexual jokes, no politics.
- Every episode must look and feel different (place, hero, gag). Never re-upload the same scene with
  new text: YouTube demonetizes repetitive, mass-produced content.

## 4. Publish

1. Compress: `ffmpeg -i final.mp4 -c:v libx264 -preset veryfast -crf 24 -c:a copy -movflags +faststart out.mp4` (target < 20 MB).
2. Host it on the `drop` branch, which only ever holds the pending files (so the repo stays small):
   ```bash
   cd /tmp && rm -rf drop && mkdir drop && cd drop && git init -q -b drop && cp /path/out.mp4 "<YYYY-MM-DD>-<HHMM>-<slug>.mp4" \
     && git add . && git -c user.name=sqc-bot -c user.email=bot@users.noreply.github.com commit -qm drop \
     && git remote add origin https://github.com/PojiloySenpai/sidequestcity-media && git push -f origin drop
   ```
   URL: `https://raw.githubusercontent.com/PojiloySenpai/sidequestcity-media/drop/<file>`
   (check it with `curl -sI` → 200 before uploading).
3. Upload with Windsor (`youtube_upload_video` in the Windsor.ai for Social Media connector,
   load it with ToolSearch), account **200501**:
   - `privacy_status: "private"`, `publish_at: <slot ISO time>` (YouTube publishes it at the slot)
   - `made_for_kids: false`, `category_id: "23"` (Comedy)
   - title ≤ 70 chars, hook first, ends with ` #shorts`, e.g. `Granny vs Police: 50% Sale Edition 👵🚓 #shorts`
   - description: 2 short story lines, `MISSION PASSED.` line, `New missions every week. Subscribe to Side Quest City.`, then 5–6 hashtags (#shorts first)
   - tags: 8–10 relevant
4. Log the result in `missions.md` (append one line) and push to `main`:
   `| date | slot | mission | hero | title | video id or SKIPPED + reason | critic score |`

If anything outside your control fails (Windsor error, render crash twice), log it and stop. Never
retry an upload that may have succeeded: check `missions.md` and the Windsor result first.

## 5. Owner notes

Ideas or bans from the owner are appended below. They override everything above.

- 2026-12-14: 2 videos a day. Funny, high quality, must hook. English only. No button prompt / radar on screen.
- 2026-12-14 (owner, after episode 1: 172 views, 1 like, 0 comments in the first 45 min): hook is too slow.
  1. Hook in the first 0.5 s: hero's face close and moving + a short on-screen mission card that states the stakes (e.g. "MISSION: 50% SALE ENDS IN 60 SEC"). Short English caption text is allowed for this.
  2. Payoff by 4–5 s, then the gold title and the funny line. Total 8–12 s.
  3. Make it loop: the last frame should cut cleanly back into the first so viewers rewatch.
  4. Media manager: right after an episode goes public, post a question comment from the channel under it that invites replies (e.g. "What should Granny's next mission be? 👵 Best idea becomes the next episode").
  Analysts: verify these with the real retention data as soon as it is available and adjust.

- 2026-12-15 (owner): switched posting slots to 16:00 and 02:00 Kyiv to hit the English-speaking audience. One-week test; research desk compares views and likes per 1,000 views by slot against the old 13:00 / 19:00 slots (episodes 1-3) and reports in RESEARCH.md. Episode 3 went public about an hour early, so always check the UTC offset of publish_at.

- 2026-12-15 (owner, ONE-TIME): the first episode made AFTER "Dad's 2 AM Cake Heist Ended in Salad" (the next run, 10:20 Kyiv on 2026-12-16, slot 16:00) must be noticeably better and more carefully made than the previous ones. For that one episode only: (1) the screenwriter pitches 5 ideas and the director picks the funniest with the clearest hook in the first 0.5 s and a loopable ending; (2) the critic gate is **9/10, not 7**; fix and re-check up to 4 loops instead of 2; (3) check every beat on stills (face visible at 0.0 s, stakes readable, payoff by 4-5 s, nothing clipped or doubled); (4) if it is still below 9 after the loops, SKIP the slot, log SKIPPED with the critic's notes, and do not publish a weaker one. After this episode is logged (published or skipped) the normal 7/10 gate applies again. Mark that row in missions.md with "(9+ gate)".

## COMPLIANCE CHECKLIST (owner rule, 2026-12-16, non-negotiable)
The owner wants the channel to follow every YouTube rule. The critic must tick every line below before an episode is published; one failed line = fix or SKIP. HR and the crew architect may add lines but never remove or weaken any of them.
1. **Original work.** Own script, own characters, own jokes, own music and SFX. Style may be inspired by other channels (pace, framing, captions) but never copy their characters, scripts, titles, thumbnails or on-screen designs. No real brands, logos, movie or game characters, no copyrighted music or images.
2. **Variation (no template factory).** Each episode has a different story, hero or setting and a different structure. Never publish two episodes in a row with the same joke shape, the same ending or the same title pattern. Note a one-line "format fingerprint" in missions.md and compare with the last 5 rows.
3. **Facts verified.** Any factual claim in a narrated story is checked against at least one reliable source with web search; write sources into episodes/<id>/sources.md. If a fact cannot be verified, change the claim or skip the story. No health, finance, legal, political or news claims. No conspiracy or invented "true stories". Real people only if long dead and portrayed fairly; never mock living people.
4. **Safe content.** Nobody gets hurt in a distressing way, no gore, no swearing, no adult themes, nothing aimed at kids, not "made for kids". No distressing or shock content.
5. **Honest metadata.** The title and thumbnail frame must match what the video shows. No misleading clickbait, no tag stuffing, no competitor names in tags. Description: one line about the story plus "Animated story. Narration is a synthetic voice."
6. **Voice.** Use the local Kokoro voice only (licence allows it). No cloning of real people's voices. The narrator is a made-up character.
7. **No fake engagement.** No botted views, likes or subs, no sub-for-sub, no "like or something bad happens" prompts. A genuine question in the first comment is fine.
8. **Volume.** Maximum 2 uploads a day, one per slot. No re-uploading old videos or near-duplicates.
9. **Unsure about any rule?** Look it up on support.google.com/youtube before publishing. When in doubt, skip and log the reason.

- 2026-12-16 (owner): "переобуваем канал": the channel switches to narrated stories (Format A, see FORMAT UPDATE at the top). Owner generates the asset packs in Gemini and sends them to Claude in his own chat; agents queue stories in STORIES.md and the owner is asked for packs. Smooth camera, no mouth flapping, every sentence illustrated, hook in the first 2 s and a callback ending are owner requirements.

- 2026-12-16 (owner): story topics are any true, verified, hooking science or history stories (history preferred), not only failures that became hits. Channel name and description are being updated to match.

- 2026-12-16 (owner): channel name is now **Wait, Really?** (tagline: True stories from science and history). Use that name in descriptions and comments. Format A description: story line(s), `Animated story. Narration is a synthetic voice.`, hashtags. Channel description: `True stories from science and history that sound made up, but aren't. Short animated Shorts, a new one every day.` plus the synthetic-voice line. Playlist for story episodes: `Stories` (create once; keep `Missions` for Format B).
- 2026-12-16 11:06 (owner): "возвращаем старую тематику": Format B (PS2 missions) is the only format again; narrated stories are archived. The channel name in Studio is changed back by the owner (Side Quest City). Ignore the earlier owner notes about Format A, the 9/10 gate for the next story episode, the "Stories" playlist and the channel name "Wait, Really?". Playlist for episodes: "Missions".
- 2026-12-16 17:10 (owner): the episode "23 missed calls from MOM" (fZQigt1T0_A, made outside the pipeline) got ~1,000 views in 2 hours, far above everything else. Next missions should copy its recipe: a relatable situation every viewer knows (phone, parents, school/work, the 'oh no' moment), a hook readable in the first second, a clear one-line gag. Research desk: analyse it as the benchmark episode and report what it does differently.
- 2026-12-16 17:20 (owner): recipe of the benchmark episode "23 missed calls from MOM" (fZQigt1T0_A): ~10 s seamless loop (last frame = first frame, same ringtone, no fade), the hook is on-screen text readable in the first frame ("23 MISSED CALLS FROM MOM"), five shots with a HUD line each (ESCAPE MOM, HIDE UNTIL SAFE, MOM HAS FOUND YOU), a young guy as hero plus a strict mother (character sheets from Nano Banana, script written in ChatGPT, scene built with the ps2 kit), wanted stars, WASTED ending with a one-line twist ("SHE WAS BEHIND YOU"), almost no dialogue. It got 1,000 views in 2 hours. Production desk: prefer this shape (short loop, relatable situation, one gag, first-frame hook text) and a young hero alongside the granny. Keep all safety/compliance rules.

- 2026-12-21 (research desk): safety note only, no rule relaxed. Several videos went public hours before their slot; send `publish_at` as UTC with a Z suffix (16:00 Kyiv = `14:00:00Z`, 02:00 Kyiv = `00:00:00Z` in winter) and re-check it before upload. No YouTube rule change found this week that makes current practice riskier.
