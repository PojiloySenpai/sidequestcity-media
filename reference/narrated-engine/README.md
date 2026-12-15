# Narrated-story engine (Format A), built 2026-12-16 with the owner

Reference implementation for episode `glue-origin` (approved by the owner). Copy these four scripts next to a new pack and ADAPT them
(the way `reference/granny-chase-scene.html` is used for Format B). Never re-publish a finished story with new text.

Pipeline per episode (all synthetic, all local, no network needed except fact checks and the upload):
1. `voice_*.py`: Kokoro TTS (`kokoro-onnx`; model files `k.onnx` and `v.bin`, voice `bm_george`, `lang="en-gb"`, speed 1.1). One list `S` of (beat, sentence) lines; it writes `voice.wav` and `voice.json` with word timings and beat starts. Beat 0 is the hook.
2. `prep_*.py`: turns the owner's generated sheets (green-screen characters, emotion grids, props, backgrounds) into transparent PNG cut-outs by flood-filling the green from the border. Used once per pack. The finished pack of the first story is in `packs/glue-origin/`, so you do not need to rerun it for that story.
3. `film_*.py`: composites at 1080x1920, 30 fps, per frame with OpenCV: backgrounds, puppet figures (bob and sway), emotion close-ups (face low, captions ABOVE the head), drawn props (calendar flip, glue blob, strips, sticky notes), one-word captions from `voice.json` (Archivo Black, key words yellow), comic pops (PLOP!, RIP!, OOPS!, STUCK!, BOOM!), time-warp of the scene timeline onto the beat starts of the voice. Run `python3 film.py snap t1,t2,...` for a contact sheet `snap.jpg`, `python3 film.py render raw.mp4` for the full render (about 1.5 min).
4. `sfx_*.py`: synthesized whooshes, thuds, pops, music bed, mapped onto the same beat starts. Writes `sfx_new.wav`.
5. Mux: `ffmpeg -i raw.mp4 -i voice.wav -i sfx.wav -filter_complex "[1:a]aresample=44100,volume=1.5,apad[v];[2:a]aresample=44100,volume=.8[s];[v][s]amix=inputs=2:duration=longest:normalize=0,atrim=0:<T>,alimiter=limit=.95[a]" -map 0:v -map "[a]" -c:v libx264 -preset veryfast -crf 25 -c:a aac -b:a 160k -movflags +faststart final.mp4`

Style rules learned from the owner (do not break):
- Never jerky: slow smooth camera, one push-in per beat, whip blur only on cuts. No mouth flapping (narration only).
- First frame = the payoff image plus the hook line. Last frame calls back to the first (loop), here the crossed-out sign.
- Every sentence has its own picture; if the narration says it, the viewer must SEE it (glue on the wall, finger peel, year 1974 on "six years").
- Captions sit above close-up faces, never on the mouth.
- No brand names in voice, captions or pictures. Facts only from `sources.md`.
Fonts: Archivo Black (`/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/`).
