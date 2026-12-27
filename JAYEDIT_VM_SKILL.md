---
name: jayedit-all-in-one-producer
description: Portable Linux VM-ready All-in-One AI Tools, GitHub Repos & SKILL.md researcher, scriptwriter, carousel producer, and video editor for JAYEDIT. Runs Step 0 Linux VM setup (ffmpeg, Python venv, Playwright Chromium, Kokoro TTS am_michael --speed 1.04, faster-whisper, reportlab, music bed, TOPICS.md), pitches 5 proven 30-day topics (2 stronger Long-Form 9-12 min + 3 punchy Short-Form 12-45s), presents full script or slide deck for approval FIRST, locks Hybrid Trust Mode (Tool #1 named, Tools #2+ "★ UNLOCK IN HUB") + Comment "TOOLS" -> https://tinyurl.com/jayedit0423, builds 1080x1350 Static PNG or Live Animated MP4 Carousels 100% locally, edits 9:16 Shorts and 16:9 Long-Form videos (Google Flow talking-head drop or faceless motion graphics + real website captures), enforces mandatory QA Gate, and outputs ready-to-download / n8n-uploadable deliverables. Single-file SKILL.md for Gemini, Claude Code, or Codex CLI.
---

# JAYEDIT — Linux VM All-in-One Producer (`SKILL.md`)

A self-contained, portable end-to-end research, scriptwriting, carousel, and video production engine for **JAYEDIT** covering **AI Tools, Free GitHub Open-Source Repos, `SKILL.md` Packs, Apps, and Websites** across:
- **Short-Form Video (`9:16`, `12–45s`):** YouTube Shorts, TikTok, Instagram Reels, Facebook Reels
- **Long-Form Video (`16:9`, `9–12 mins`):** YouTube & Facebook (Screen-Share UI Demo / Documentary style)
- **Static Carousels (`1080×1350`, `4:5` PNG):** Instagram, Facebook Page, TikTok Photo Mode, X
- **Live Animated Carousels (`1080×1350`, `4:5` looping MP4 + SFX):** Instagram, Facebook, TikTok, LinkedIn

---

## Linux VM Workspace & Reference Paths

Workspace root: `./jayedit/` (create in current working directory if missing)
- **Standalone Skill (this file):** `./jayedit/SKILL.md`
- **Topic Deduplication Log:** `./jayedit/TOPICS.md` (always check before pitching)
- **Models Folder (Kokoro ONNX):** `./jayedit/models/` (`kokoro-v1.0.onnx`, `voices-v1.0.bin`)
- **Background Music Folder:** `./jayedit/music/` (`jayedit-cyber-synth.wav`, `jayedit-lofi-bed.wav`)
- **Google Flow Drop Folder:** `./jayedit/flow-agent/` (user uploads raw Flow `.mp4` clips or image `.zip` packs here, AND **QA contact sheets `qa_sheet_*.jpg` MUST be saved directly here**)
- **Scripts, Carousels, Rig, Projects & Outputs:** `./jayedit/scripts/`, `./jayedit/carousels/`, `./jayedit/rig/`, `./jayedit/projects/`, `./jayedit/output/`

---

## Locked JAYEDIT Brand & Funnel Rules

1. **Locked Theme:** Charcoal-Gold (`#121316` dark background + `#F5A623` warm gold accent + `#FFFFFF` crisp white text, `#9CA3AF` muted gray secondary text).
2. **Hybrid Trust Mode (Tool Roundups & Guides):**
   - **Tool #1:** Named clearly and demonstrated honestly to prove immediate value.
   - **Tools #2+:** Teased by capability/benefit and marked **`★ UNLOCK IN HUB`** so viewers convert via CTA.
   - *(Exception: If the user explicitly asks for a single-tool deep-dive tutorial where all tools must be named, follow the user's request.)*
3. **Locked CTA:** **`Comment "TOOLS" -> https://tinyurl.com/jayedit0423`** (included in final slide/outro + pinned comment + caption).
4. **Locked TTS Engine (When using AI Voiceover):** Local **Kokoro TTS** (`kokoro-onnx`), voice **`am_michael`**, speed **`--speed 1.04`**, word-synced captions via `faster-whisper`.
5. **Pure-Spoken vs. Edited Mode:**
   - If the user asks for **Pure-Spoken Google Flow Talking-Head** (`jayedit-flow-producer` style): clean cuts, crisp framing, **NO SFX, NO background music, NO motion animations**.
   - Otherwise (Edited Shorts, Long-Form Screen-Share/Docu, Live Carousels): use `sidechaincompress` ducked music, subtle procedural SFX, kinetic callouts, and **`-14 LUFS`** audio master.

---

## STEP 0 — MANDATORY LINUX VM PRE-FLIGHT SETUP & AUTO-INSTALL (RUN FIRST)

**CRITICAL RULE: DO NOT pitch topics or write scripts until Step 0 is 100% complete and verified.**

### 0.1 Create Workspace Folders
```bash
mkdir -p ./jayedit/{scripts,flow-agent,carousels,rig,projects,music,models,output}
```

### 0.2 Install System Packages (Linux / Debian / Ubuntu)
```bash
sudo apt-get update && sudo apt-get install -y \
  ffmpeg python3-venv python3-pip unzip curl nodejs npm fonts-dejavu fonts-liberation
```
*(Drop `sudo` if running as root.)*

### 0.3 Create Python `.venv` & Install Packages + Playwright Chromium
```bash
python3 -m venv ./jayedit/.venv
./jayedit/.venv/bin/pip install --upgrade pip
./jayedit/.venv/bin/pip install pillow kokoro-onnx soundfile reportlab faster-whisper numpy playwright
./jayedit/.venv/bin/playwright install chromium
npm install -g hyperframes || npx --yes hyperframes --version
```
*(If `playwright install-deps chromium` is needed for shared libs on a fresh VM, run `sudo ./jayedit/.venv/bin/playwright install-deps chromium`.)*

### 0.4 Download Kokoro TTS Models (`am_michael`)
```bash
[ -f ./jayedit/models/kokoro-v1.0.onnx ] || curl -L -o ./jayedit/models/kokoro-v1.0.onnx \
  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx

[ -f ./jayedit/models/voices-v1.0.bin ] || curl -L -o ./jayedit/models/voices-v1.0.bin \
  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

### 0.5 Initialize `TOPICS.md` & Royalty-Free Music Beds
- If `./jayedit/TOPICS.md` does not exist, create it with header `# JAYEDIT Used Topics Log` so no topic ever repeats.
- If `./jayedit/music/jayedit-lofi-bed.wav` does not exist, synthesize a clean `70s+`, `44.1kHz` stereo royalty-free ambient synthwave/lo-fi chord bed using `numpy` + `soundfile`.

### 0.6 Print Verification Checklist
Verify `ffmpeg`, `ffprobe`, `playwright` Chromium, Kokoro models, `.venv` packages, `TOPICS.md`, and `music/*.wav`. Print a concise **`✅ Environment Ready`** checklist, then proceed directly to Step 1.

---

## STEP 1 — LIVE 30-DAY RESEARCH & 5-TOPIC PITCH

Whenever the user starts without a specific topic (or asks for trending ideas):
1. **Cross-Check `./jayedit/TOPICS.md`:** Zero repeat topics.
2. **Run a Live 30-Day Web Search:** Search for proven viral **AI tools, free GitHub open-source repos, `SKILL.md` agent packs, apps, and websites** published or trending within the **last 30 days** (YouTube, GitHub Trending, Hacker News, Reddit, X, Product Hunt). **NEVER invent view counts, star counts, or URLs.**
3. **Pitch EXACTLY 5 PROVEN TOPICS:**
   - **2 STRONGER LONG-FORM TOPICS (`9–12 mins`, `16:9`):** Deep-dive tutorials, multi-tool stacks, or workflow teardowns with real proof and a Value Bomb around minute 6–7.
   - **3 PUNCHY SHORT-FORM / CAROUSEL TOPICS (`12–45s`, `9:16` or `4:5` Carousel):** High-velocity hooks built for saves, shares, and `"TOOLS"` comments.
4. **Required Details for Each Topic:** Title/Hook, Verified 30-Day Proof (source, real metric/stars/views, clickable URL), Tool #1 + Hub Tease angle, and 1-sentence Why It Wins.
5. **Pause in Plain Chat Text (NO Popup Chooser):** Ask the user to pick:
   - Topic number (`1–5`) or custom topic
   - Format (**A: Short-Form Video `9:16`** | **B: Long-Form Video `16:9`** | **C: Static Carousel `4:5` PNG** | **D: Live Animated Carousel `4:5` MP4**)
   - Language (**English** or **Taglish**)

---

## STEP 2 — FULL SCRIPT / SLIDE DECK & MANDATORY USER APPROVAL GATE

**CRITICAL RULE: ALWAYS write and present the COMPLETE script or slide-by-slide carousel text FIRST. DO NOT start rendering, TTS, or prompt generation until the user explicitly approves.**

- **Format A — Short-Form Script (`12–45s`, `~35–115` words):**
  - `0–3s` Bold Scroll-Stop Hook (max 8 words on screen)
  - `3–15s` Proof / Live Demo (Tool #1 named + shown in action)
  - `15–32s` Value Stack (Tools #2+ teased as `★ UNLOCK IN HUB`)
  - `32–42s` CTA (`Comment "TOOLS"` + link in bio `https://tinyurl.com/jayedit0423`)
- **Format B — Long-Form Script (`9–12 mins`, `~1,300–1,650` words):**
  - `0:00–0:20` Cold Proof Hook + Open Loop → `0:20–6:00` Chaptered Step-by-Step Stack (`[PATTERN INTERRUPT]` every 60–90s) → `6:00–7:30` Value Bomb → `7:30–10:30` Workflow Integration + `https://tinyurl.com/jayedit0423` CTA. Include YouTube Chapters & visual beats.
- **Format C / D — Carousel Slide Deck (`6–8` slides, `1080×1350`):**
  - Slide 1: High-CTR Cover Headline + gold badge (`#F5A623`) + swipe arrow
  - Slide 2: Tool #1 Named + exact use case / screenshot / workflow diagram
  - Slides 3–6: Tools #2+ marked `★ UNLOCK IN HUB` with clear outcome cards / comparison charts
  - Final Slide: Bold CTA — `Comment "TOOLS"` → `https://tinyurl.com/jayedit0423`

Save draft to `./jayedit/scripts/<slug>.md` and pause for approval.

---

## STEP 2.5 — FULL PLATFORM METADATA & THUMBNAIL PACK

Immediately after script/deck approval, generate and save to `./jayedit/projects/<slug>/metadata.md`:
1. **YouTube:** SEO Title + 2 Alt Titles, Full Description (with `https://tinyurl.com/jayedit0423`), Pinned Comment, and **script-specific YouTube Tags verified at `470–499 / 500` characters**.
2. **Facebook / Instagram / TikTok / X:** Tailored captions featuring **`Comment "TOOLS"`** + `https://tinyurl.com/jayedit0423` + targeted hashtags.
3. **Thumbnail Concepts (`thumbnail_A` & `thumbnail_B`):** Bold 2–4 word overlay text in `#121316` + `#F5A623` JAYEDIT palette.

---

## STEP 3 — PRODUCTION PIPELINE (BY CHOSEN FORMAT)

### Path 1 — Static Carousel (`4:5` PNG) or Live Animated Carousel (`4:5` MP4) [100% Local in VM]
- Build clean `1080×1350` HTML/CSS slides in JAYEDIT's locked `#121316` charcoal + `#F5A623` gold theme (with real captured website screenshots via Playwright if showcasing a web tool/GitHub repo).
- **Static Mode:** Capture crisp `1080×1350` PNGs (`slide_01.png` … `slide_0N.png`) using Playwright Chromium.
- **Live Animated Mode:** Render smooth CSS/HTML keyframe animations (kinetic type pops, card slides, subtle light sweeps) into looping `1080×1350` `30 fps` MP4s (`slide_01.mp4` … `slide_0N.mp4`) with procedural `numpy` + `soundfile` SFX whooshes/pops and soft ducked background audio (`-14 LUFS`).

### Path 2 — Video (`9:16` Short-Form or `16:9` Long-Form)
Choose based on whether the user wants their **Google Flow Talking-Head** or **Faceless Motion-Graphic / Screen-Capture**:
- **Option A — Faceless AI Explainer + Real Website Captures [100% Local in VM]:**
  - Capture real live tool/GitHub UI screenshots/scroll clips via Playwright Chromium.
  - Generate Kokoro TTS (`am_michael --speed 1.04`) + `faster-whisper` word timestamps for crisp word-highlighted captions (`#F5A623` active word).
  - Build custom motion-graphic B-roll (stats, speed bars, workflow diagrams in `#121316 + #F5A623`) and composite in FFmpeg (`-crf 21`, `30 fps`, ducked music via `sidechaincompress`, `-14 LUFS`).
- **Option B — Google Flow Talking-Head (`jayedit-flow-producer` + `jayeditshort`/`jayeditlong`/`jayeditdocu`):**
  - Output **ONE copy-paste-ready Google Flow prompt pack** (Omni 2.1 Flash, 720p, 16:9 for talking-head clips — or **`Nano Banana 3`** with `Nano Banana 2.1` fallback for B-roll/thumbnails) matched to the approved script beats.
  - Wait for the user to upload the generated `.mp4` / `.zip` files into `./jayedit/flow-agent/`.
  - Edit in the requested style: **Pure-Spoken** (clean jump cuts only, NO SFX/music/animations) OR **Edited Short/Long-Form/Docu** (dynamic framing, word-anchored real UI captures, captions, SFX, ducked music, `-14 LUFS`).
- **Option C — JAYEDIT Presenter Rig Mode (Lip-Sync & Reactions — 100% Local in VM):**
  - Ask the user to upload **`JAYEDIT_Presenter_Rig_Pack.zip`** into `./jayedit/rig/` (if not already unzipped there) and extract it (`unzip -o JAYEDIT_Presenter_Rig_Pack.zip -d ./jayedit/rig/`).
  - Generate Kokoro TTS (`am_michael --speed 1.04`) + `faster-whisper` word/audio-energy timestamps.
  - Drive the animated presenter rig using the pose set in `./jayedit/rig/poses/` (`pose_talk.png`, `pose_talk_closed.png`, `pose_blink.png` for speech/blinking, and beat-matched reactions `pose_point.png`, `pose_shock.png`, `pose_think.png`, `pose_thumbsup.png`, `pose_count3.png`) via `full_lively_rig.html` / `render_full_orca_rig.py` or HyperFrames/Playwright + FFmpeg transparent overlay (`colorkey` / alpha PNG sequence).
  - Composite the lively presenter corner/split overlay over real Playwright website captures and motion-graphic B-roll (`#121316 + #F5A623`), add word-synced captions + `slide_sfx.wav` + ducked music, and master to **`-14 LUFS`**.

---

## STEP 3.5 — MANDATORY QA GATE (BEFORE FINAL EXPORT)

**HARD LOCK: NEVER deliver final files until QA passes 100%.**
1. **Carousels:** Render a thumbnail grid (`qa_sheet_carousel.jpg`) in `./jayedit/flow-agent/` and verify zero text overflow, high contrast (`#FFFFFF` / `#F5A623` on `#121316`), accurate Hybrid Trust labels (`Tool #1` named, `Tools #2+` `★ UNLOCK IN HUB`), and `Comment "TOOLS"` CTA on the last slide.
2. **Videos:** Generate 3×3 QA contact sheets (`qa_sheet_*.jpg`) in `./jayedit/flow-agent/`, verify caption safe zones, audio loudness (`-14 LUFS`), zero black-frame transitions, and word-to-visual sync. Fix any failed slide/clip before final export.

---

## STEP 4 — FINAL DELIVERABLES, `TOPICS.md` LOG & OPTIONAL DRIVE UPLOAD

1. **Save Clean Deliverables** inside `./jayedit/output/<YYYY-MM-DD>_<slug>/`:
   - Video (`FINAL_<slug>_9x16.mp4` or `FINAL_<slug>_16x9.mp4`) + `thumbnail_A.png` + `thumbnail_B.png` + `FINAL_<slug>.srt` + `metadata.md`
   - OR Carousel slides (`slide_01.png`… / `slide_01.mp4`…) + zipped pack `JAYEDIT_<slug>_carousel.zip` + `metadata.md`
2. **Google Drive Auto-Upload (Optional):** If `gdrive` or `rclone` is authenticated in the VM and the user provides a target Drive Folder ID, upload automatically; otherwise print the exact local VM paths ready for download.
3. **Log Topic:** Append `<YYYY-MM-DD> | <Topic Title> | <Format> | <Source URL>` to `./jayedit/TOPICS.md`.

---

## PLATFORM POLICY & CHANNEL-SAFETY CHECK (MANDATORY)

1. **Honest Claims:** Never exaggerate capabilities of AI tools or invent fake earnings/results.
2. **Copyright-Safe Assets:** Use only local Playwright captures of public tool pages/repos, Flow-generated clips, system fonts, and local royalty-free music/SFX.
3. **Clean Disclosures:** Follow platform rules on AI-generated content when applicable.
