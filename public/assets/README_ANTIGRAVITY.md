# Football: Fantastic FCs — Master Game Design, Feature Matrix & Engineering Reference (`README_ANTIGRAVITY.md`)

> **Project Title:** `Football: Fantastic FCs` (`Global Football Edition`)
> **Developer Attribution:** `@2026. Developed by MrLuke1618.`
> **Genre Identity:** `Sports • RPG • Arcade • Single Player • Simulation`
> **Living Architecture Ledger:** **ACTIVE** — *Maintained and appended on every update starting `2026-11-24`.*

---

## Section 1 — Project Identity, Vision & Multi-Genre Design Philosophy

### 1.1 Vision & Genre Pillars
**Football: Fantastic FCs** unifies deep tactical club & international squad building, real-time 2D stickman pitch simulation, character RPG progression, and broadcast-grade presentation into a single cohesive widescreen console experience:

| Pillar | Core Role in the Experience |
| :--- | :--- |
| **Sports** | Authentic rules across **24 Global, Continental & Domestic Competitions**, **398 Playable Teams** (`184` Domestic & Continental Clubs + `214` Calibrated World Nations), regulation pitch markings, offside/pressing geometry, and penalty shootouts. |
| **RPG** | **Become a Legend** (`65 → 99 OVR` custom superstar career), **50 Evolvable Non-Humanoid Mascots** (`Lv.1–10` across 3 visual evolution stages), **75 Wearable Armory Gear Items**, **50 Head Coach Couture Styles**, **50 Positional PlayStyle Badges**, and **8 Stadium Tiers**. |
| **Arcade** | Instant **60 FPS** 22-stickman top-down action, **3.5s Freeze-Frame Hero Moments** on 1v1 breakaways, `Q / W / E` Touchline Shouts, `C / Space` **Call for Pass** override, and **5-second Slow-Motion Goal Replays**. |
| **Single Player** | **50 Isolated Career Passport Save Slots** (defaulting Slot `#01` to `Playground`), **100 Claimable Career Milestones**, **12 Immortal Dynasty Legacy Quests**, **50 Viral Drama Scenarios**, and **24 Boardroom & Press Dilemmas**. |
| **Simulation** | **20 Formations**, **32 Tactical Philosophies**, **5-Family Rock-Paper-Scissors Counter Matrix** (`POS`, `PRS`, `DIR`, `LOW`, `INV`), **AI Anti-Meta Scout Counter-Lock**, squad stamina/injury rehab loops, and **12-Metric Full-Time Broadcast Telemetry**. |

### 1.2 Dual Progression Philosophy
Players can toggle freely at any time between two complementary play modes without losing career progress:
1. **Stress-Free Casual Mode (`CASUAL`):**
   - Relaxed trophy hunting, storytelling, custom celebrations, and squad collection.
   - Grants forgiving stamina conservation, reduced knock/injury incidence, a gentle `+1.8 OVR` match simulation cushion, and zero relegation game-over pressure.
2. **High-Score Competitive Dynasty Mode (`COMPETITIVE`):**
   - Designed for tactical purists climbing the **15-Tier Hall-of-Fame Benchmark Ladder** up to `50,000+ PTS` (*Grandmaster Vittorio Valenti*).
   - Computes a dynamic **`1.00x – 3.50x` Competitive Tactical Multiplier** rewarding live `1x/2x` play over instant simulation, manual tactical counter-picking (`+18%` Hard-Counter Edge), Giant-Killer upsets (`>= 8 Base OVR` underdog gap), Touchline Shouts, mid-match adaptations, and Hero Moment conversions.

### 1.3 Core UI/UX Golden Rules
- **Zero-Scroll Edge-to-Edge Widescreen Viewport:** Framed at `97vw × 95dvh` (`max-w-[1840px] max-h-[1040px]`) on desktop and `100vw × 100dvh` with `>= 48px × 48px` touch targets and `px-8` safe-zone margins on mobile (`useIsMobile()`).
- **100% Solid Opaque Surfaces:** Every backdrop, modal, card, and HUD bar uses solid `#020617` (`slate-950`) and `#0f172a` (`slate-900`) surfaces—eliminating translucent glass blur muddiness for razor-sharp contrast over pitch canvases.
- **Unified 3-Tier Console Color Hierarchy:**
  - **Tier 1 (Primary Action CTAs):** Solid Emerald (`#10b981` fill, `#020617` bold text, crisp highlight border) reserved strictly for primary forward actions (*Kick Off Match*, *Continue*, *Sign Star*).
  - **Tier 2 (Championship, Economy & Mode Indicators):** Amber-Gold (`#f59e0b` / `#fbbf24`) highlighting Dynasty Points, Club Credits (`CR`), Trophy emblems, and the Casual/Competitive mode toggle.
  - **Tier 3 (Utility & Secondary Controls):** Dark-Slate (`#0f172a`) with Emerald-trim borders (`border-emerald-500/35`) for navigation steppers, filters, language switcher, Advisor, Settings, and Help.
- **Universal Fixed Widescreen Live Preview Stage (`<ModeLivePreviewFrame>` — `46dvh`):** Shared across all **16 Modes** and the **16-Slide `? Help` Guide**, pairing a live animated 60 FPS canvas stage on top with **1-chunk-at-a-time `◀ PREV` / `NEXT ▶` steppers** + direct-jump `<select>` menus below, and enforcing a strict **`>= 12px` mobile-readable typography floor**.

---

## Section 2 — Complete Codebase & Module Architecture

Every module in the workspace has a clean, strictly typed responsibility boundary:

| Module File | Exact Architectural Role |
| :--- | :--- |
| `App.tsx` | Master session & career state machine; symmetrical **`4×4` 16-Mode Main Menu Hub**; 60 FPS ref-cached `update(dt)` / `draw(ctx)` simulation orchestrator; Pre-Match Readiness workflow; Live Match HUD & Match Options popover; Penalty Shootout loop; 3-slide Post-Match Broadcast Report; and **50-Slot Career Passport** serializer. |
| `PitchCanvas.tsx` | Live 22-stickman + referee 2D tactical pitch renderer; ball flight, spin, vertical bounce (`z`/`vz`) & turf friction physics; pass/shot trajectory arcs; stamina & boost rings; national flag kit pattern mapping; touchline wave effects; **Become a Legend** `4x` pass-priority weighting & attacking run boost; and **12-Metric Broadcast Telemetry** aggregator. |
| `UIWidgets.tsx` | Bespoke live stage canvases (`TransferScoutStageCanvas`, `TrophyVaultModePanel`, `AuthenticTournamentHubPanel`, `PassportModePanel`, `ClubAdvisorChatbotModal`), **24 Luxury Sculptural Tournament Cups** with exterior orbiting starlight (`<TournamentCupEmblem />`), multi-line collision-free `drawWrappedOutlinedLabel` typography engine, and interactive tournament bracket/table viewers. |
| `uiComponents.tsx` | Universal `<ModeLivePreviewFrame>` (`46dvh` live canvas wrapper), **17 Bespoke Animated Mode & Help Preview Canvases** (`BentoModePreviewCanvas`), **13 Non-Humanoid Mascot Anatomy Rigs**, **75 Armory Gear Visualizers**, **50 Head Coach Couture Renderers**, **Pre-Match Tactical Readiness Modal** (9 live-animated pillar cards + H2H Tunnel Clash), **Halftime Dressing Room Modal**, **Hero Moment Freeze Overlay**, **5s Goal Replay Modal**, **Console Settings Modal**, and **16-Slide Animated `? Help` Carousel**. |
| `constants.ts` | Global theme tokens, `CANVAS_UNICODE_FONT_FAMILY`, match physics constants, **24 Asset Bindings** (`ASSETS` & `JUKEBOX_TRACKS` `#1–#20`), **50 Head Coach Couture Specs** (`COACH_FASHION_STYLES`), **75 Locker Room Armory Specs** (`OUTFIT_CATALOG`: `25` Shirts, `25` Boots, `25` Accessories), **50 Non-Humanoid Mascot Specs** (`CLUB_MASCOTS`), **24 Tournament Definitions** (`TOURNAMENTS` & `TOURNAMENT_TROPHY_VISUALS`), **60 Global Transfer Stars** (`TRANSFER_MARKET`), and **184 Named Club Seeds** (`DOMESTIC_CLUB_SEEDS`). |
| `clubsData.ts` | Unified **398-Team Registry** (`184` Domestic & Continental Clubs + `214` World Nations), **20 Formations** (`FORMATIONS`), **32 Tactical Philosophies** (`TACTICAL_PHILOSOPHIES`), **5-Family Tactical Counter Matrix**, **50 Positional PlayStyles** (`PLAYSTYLE_TRAITS_CATALOG`), **32 Training Drills**, **8 Buyable Stadiums**, **4 Incremental Club Facilities** (`Lv.1–5`), **24 Multi-Region Youth Wonderkid Generator**, **100 Milestones**, and **5-Pillar Team Synergy Calculator**. |
| `worldNationsData.ts` | Complete **214 World Nations** cultural database (confederations, cities, stadiums, national colors, landmarks, ultras, derby rivals, 4-line cultural battle poems) and the **100 Stickman Goal Celebrations** choreography catalog (`STICKMAN_100_CELEBRATIONS` + 50v50 Jukebox Dance-Battle partitioner). |
| `worldRankings.ts` | Authentic **214-Nation Men's World Ranking** baseline table, tier calibration (`S+` through `Emerging`), deterministic calendar-seeded daily ranking drift (`syncDailyWorldRankings`), and dynamic post-match ranking point exchange (`recordCareerWorldRankingMatchResult`). |
| `countryFlags.tsx` | Crisp procedural SVG `<CountryFlag />`, `<ClubLogo />`, `<KitJersey />`, and HTML5 Canvas `drawCountryFlagOnCanvas` renderer covering all **214+ World Nations & Territories** with authentic heraldic stripes, crosses, stars, crescents, and emblems. |
| `tournamentEngine.ts` | Authentic multi-stage **24-Tournament Simulation Engine** supporting 4 competition structures: `GROUP_AND_KNOCKOUT` (`48`-Nation 12-Group A–L + 8 Best 3rd-Place → R32 → Final; `32`/`24`/`16`/`10`-Team cups), `SWISS_LEAGUE_AND_KNOCKOUT` (`36`-Club 6/8-MD Swiss League Phase + Ranks 9–24 Play-Offs → R16 → Final), `PURE_LEAGUE` (`20`-Club 19-MD & `18`-Club 17-MD tables), and `PURE_KNOCKOUT` (`32`-Club & `4`-Nation single-elimination brackets with penalty tiebreakers). |
| `scenariosBank.ts` *(Social & Sponsor Data)* | **55+ Live `FootyFeed` Social Threads**, **50 Interactive Viral Drama Scenarios**, **32 Pre-Match Heat Talk Face-Offs**, **24 Boardroom & Press Dilemmas**, **10 Tiered Commercial Sponsors** with LED perimeter banners & performance clauses, and **12 Immortal Dynasty Legacy Quests**. |
| `utils/helper.tsx` *(Audio, Input & Canvas Core)* | `GameAudio` singleton: hybrid instant-start HTML5 `<audio>` + sample-accurate **Web Audio Dual-Source Full-Duration Loop Scheduler** (`measureFullTrackBounds` + 512-sample smoothstep equal-power S-curve tail-to-intro bridge), 3-band BiquadFilter mastering EQ + DynamicsCompressor limiter (`STADIUM_PUNCH`, `FESTIVAL_HYPE`, `BROADCAST_CLEAN`), procedural match/crowd/whistle SFX, `0–100%` BGM/SFX/Voice mixer, `prepareCanvas` DPR scaler, `createFixedStepper`, `useInput`, `useIsMobile`, `<Overlay>`, and `<MenuOverlay>`. |
| `commentaryBank.ts` & `commentaryTTS.ts` | **1,140+ Dynamic Dual-Commentator Exchanges** for play-by-play host **Leo** and tactical analyst **Max** across **22 Languages**, paired with Web Speech API voice synthesis, per-commentator pitch/rate/voice cycling, and proportional BGM ducking (`0.16x` while speaking). |
| `i18nData.ts` & `i18nUiStrings.tsx` | Instant **`< 16ms` 22-Language Reactive Localization** (`en`, `vi`, `es`, `fr`, `de`, `it`, `pt`, `nl`, `tr`, `pl`, `id`, `ms`, `th`, `ja`, `ko`, `zh`, `ar`, `hi`, `ru`, `sv`, `el`, `tl`), `LanguageProvider`, RTL layout awareness (`ar`), and a self-mutation-safe synchronous `useLayoutEffect` + `MutationObserver` DOM/Attribute/Canvas `fillText`/`strokeText` translation bridge. |
| `multilingualInput.tsx` | OS IME composition-safe `<MultilingualNameInput />` (`isComposing` / `keyCode 229` guards), grapheme-cluster-safe `sliceGraphemes` (`Intl.Segmenter` / `Array.from`), toggleable **Virtual Native Script Pad** with live **Japanese Romaji-to-Hiragana/Katakana** & **Vietnamese Telex** automata, native character rows for all 22 languages, and international Unicode canvas font stacks. |
| `advisorChatbot.ts` | Real-time telemetry & credit-aware **Club Tactical & Financial Advisor (`💬 Advisor`)** inspecting exact `CR`, squad knocks/stamina, opponent counter-family, sponsor eligibility, and unclaimed milestone rewards to output ranked ROI action cards and 1-click mode deep-links. |
| `tv.tsx`, `types.ts`, `utils/usePlayground.ts` | Spatial D-pad / TV remote focus rover (`useTvFocusRover`), shared TypeScript domain models (`SaveProfilesRegistry`, `TournamentRunState`), and host platform lifecycle/resume integration (`usePlayground`, `usePlaygroundGameLifecycle`, `usePlaygroundResume`). |

---

## Section 3 — Complete Breakdown of All 16 Game Modes (`4×4` Grid) + Live Match & Modals

### 3.1 Symmetrical `4×4` Main Menu Hub (`01` – `16`)
Every mode opens inside the unified zero-scroll stage (`Top Bar` + `Fixed 46dvh Live Animated Canvas` + `Bottom 1-Item-at-a-Time Action Deck`):

1. **`01. Squad & XI`** — Manage up to a **26-man club roster** (`11` Starters + `5` Bench + `10` Reserves). Swap lineups, inspect positional familiarity (`100%` natural role vs. `-8%` out-of-position), equip up to **3 PlayStyle Badges** per player from the **50-Badge Catalog**, run Whole-Squad (`250 CR`) or Unit-Line (`120 CR`) training camps, trigger Sports Science Recovery (`100 CR`), or heal injured players in the Medical Clinic (`80 CR/MD`).
2. **`02. Tactics & Systems`** — Configure **20 Formations** (`4-3-3`, `3-2-4-1`, `4-2-3-1`, `3-4-2-1`, `4-4-2-DIA`, etc.), **32 Tactical Philosophies**, **10 Custom Match Balls** with distinct flight/seam geometry, **50 Head Coach Couture Styles**, and **4 Hardcore Tactical Sliders** (*Defensive Line Height*, *Pressing Trigger*, *Pass Directness*, *Match Tempo*), plus 1-click **Assistant Auto-Counter**.
3. **`03. Training Center`** — Activate **1 of 32 Specialized Stickman Training Drills** before kickoff. Each drill renders bespoke animated pitch cones/hurdles/rondos, boosts specific next-match multipliers & permanent player stats, can unlock positional PlayStyles, and carries authentic stamina/injury trade-offs.
4. **`04. Transfers & Youth`** — Dual-deck scouting hub featuring **60 Global Transfer Stars** across 4 market tiers (`400 CR` Matchday-1 Bargain Gems up to `12,000 CR` `94 OVR` World Superstars) and **24 Youth Academy Wonderkids** (`Ages 16–19`, up to `97 POT`) across **6 Global Scouting Camps** (*Domestic Hometown*, *South American Flair*, *European Tactical Lab*, *African Athletic*, *Asian Technical*, *North America & Oceania*) with 1 free scout dispatch per matchday.
5. **`05. Stadium & Club`** — Tour and unlock **8 Architectural Stadium Tiers** (*Hometown Heritage Ground* up to *Cyber Superdome* & *World Cathedral*) and upgrade **4 Incremental Club Facilities** (`Levels 1–5`: *Stadium Expansion*, *Youth Academy Lab*, *Sports Science Clinic*, *Tactical Analytics Suite*).
6. **`06. Locker Room & Armory`** — Customize Home/Away national & club kits, equip **75 Wearable Pro Gear Items** (`25` Kit Cuts & Sleeve Tech with short/long toggles, `25` Pro Football Boots including 24K sparkle cleats, and `25` On-Pitch Accessories including protective masks, goggles, GPS pods, and captain halos) individually or across the entire Starting XI, choose **50 Head Coach Couture Styles** (`Lv.1–5` Mastery), set Stadium Ambience instruments, and recite cultural battle poetry for `5/5` morale.
7. **`07. Celebrations (100)`** — Interactive choreography theater showcasing **100 Multi-Stickman Goal Celebrations** across signature slides, acrobatics, cultural dances, props, and team formations, with category filtering, randomizer, and instant assignment.
8. **`08. Stadium Music (20)`** — Full **20-Track Studio Soundtrack Jukebox** (`#1 United Under The Lights` official theme + `#2–#10` Global Stadium Anthems + `#11–#20` Festival EDM & Rave Tracks) featuring live beat-synced **50 vs. 50 Stickman Dance-Battle Stage**, scrubbable full-duration progress bar, *Loop Current Song* vs. *20-Song Radio Mix*, 3 Mastering EQ Presets, and `0–100%` BGM mixer.
9. **`09. Tournaments (24)`** — Full multi-stage tournament hub across **24 Authentic Competitions**:
   - *Global & Intercontinental (4):* `Global World Nations Cup` (48 Nations), `World Club Intercontinental Cup` (32 Clubs), `Olympic Summer U-23 Gold Cup` (16 Nations), `Finalissima Continental Super Trophy` (4 Champions).
   - *Continental National Cups (7):* `European Nations Championship` (24), `Copa América Continental Trophy` (16), `Africa Cup of Nations` (24), `Asian Nations Cup` (24), `North & Central American Gold Cup` (16), `ASEAN Southeast Asian Championship` (10), `Arab & Gulf Nations Cup` (16).
   - *Continental Club Cups (6):* `European Elite Club Cup` (36-Club Swiss), `European Continental Trophy` (36-Club Swiss), `European Conference Shield` (36-Club Swiss), `South American Liberators Cup` (32), `Asian Elite Club Cup` (24), `African Club Super Cup` (16).
   - *Domestic Top-Flight Leagues & Knockout Cups (7):* `English Top-Flight First Division` (20), `Spanish Primera División` (20), `Italian Calcio First Division` (20), `German First Division` (18), `French Première Division` (18), `Brazilian Série A National League` (20), `Historic English Knockout Cup` (32).
10. **`10. Social & Viral (`FootyFeed`)`** — Build club following (`125K → Multi-Million Fans`) across **55+ Live `FootyFeed` Threads** (*Spicy Clap Back*, *Classy PR Salute*, or *Creator Highlight Monetization*), resolve **50 Interactive Viral Drama Scenarios**, and lock in **32 Pre-Match Heat Talk Face-Offs** with live match buffs and high-stakes credit wagers.
11. **`11. Mascot Sanctuary`** — Adopt, feed, train, and evolve **50 Non-Humanoid Cultural & Mythic Mascots** (`Lv.1–10` across *Cub/Hatchling*, *Prime Guardian*, and *Mythic Sovereign* stages), unlocking passive team sprint/shot/tackle/stamina buffs, injury protection, and live touchline animations.
12. **`12. Become a Legend`** — Create a custom superstar (`First/Last Name` in any script, `214` Nationalities, `FWD / MID / DEF / GK`, Shirt `#1–99`, Skin Tone, Hair Style & Color, 3 PlayStyles, and Armory Gear). Starts as a fair **`65 OVR` Rookie** (resettable anytime) and grows to **`99 OVR`** via match XP, Skill Points (`SP`), and `100 CR` attribute sessions, backed by `4x` CPU teammate pass priority on the pitch.
13. **`13. Sponsors & Board`** — Manage 3 live Stakeholder Approval meters (*Press & Media*, *Investors Syndicate*, *Nation/Club Holders*), execute Matchday PR/ROI/Open-Training actions (`+600–800 CR`), resolve **24 Boardroom Dilemmas**, and sign **10 Tiered Commercial Sponsors** with signing advances, per-match payouts, performance clauses, and live stadium perimeter LED banners.
14. **`14. World Atlas (214)`** — Explore all **214 Calibrated World Nations** by confederation, inspect live daily-synced **Men's World Ranking** points & movement badges, preview national Home/Away kits & cultural poet verses, and command any nation in 1 click.
15. **`15. Trophy Vault`** — 3D-styled sculptural museum displaying all **24 Bespoke Luxury Tournament Cups** (earning `+150 CR/match` passive Museum Tour Revenue per distinct cup won), **100 Claimable Career Milestones**, **12 Immortal Dynasty Legacy Quests**, and the **15-Tier Hall-of-Fame Leaderboard**.
16. **`16. Career Passport (50 Slots)`** — Device-local multi-user profile manager supporting **50 Isolated Career Slots (`#01` – `#50`, defaulting `#01` to `Playground`)** with instant switching, copying to empty slots, inline multilingual renaming via the Virtual Native Script Pad, per-slot reset, and instant switching across all **398 Clubs & Nations**.

### 3.2 Pre-Match Readiness, Live Match Engine, Post-Match Telemetry & Global Modals
- **Pre-Match Tactical Readiness Modal:** Displays **9 Live-Animated Readiness Pillar Cards** (*Squad XI*, *Tactical Counter*, *Training Drill*, *Stadium Fortress*, *Armory & Coach*, *Mascot Aura*, *Legend Focus*, *Sponsors & Clauses*, *Heat Talk Buff*) plus a full-stage **Head-to-Head Tunnel & Tactical Clash** preview and 1-click deep-links to customize any pillar before kickoff.
- **Live 2D Match Engine & Controls:**
  - **22 Autonomous Stickmen + Match Referee + 2 Pacing Touchline Coaches + Active Touchline Mascot** inside a cheering stadium bowl with scarves, flashbulbs, tifo smoke, and localized chants.
  - **Speed & Tactical Dock:** `1x / 2x / 4x` simulation speed, live Formation & Mentality cycling, **`🙋 Call for Pass [C / Space]`** for your Created Legend, **`Q` Encourage / `W` Demand More / `E` Tighten Up** Touchline Shouts, 1-click Quick Substitution (`3` max), **`⏪ 5s Slow-Mo Goal Replay`**, **`🔥 2D Positional Heatmap & Passing Web`**, and **`⚙️ Match Options`** (live BGM/SFX sliders + `15%` External Music preset, Auto-Sub, AI Assistant Coach, Hero Moments toggle).
  - **45' Halftime Dressing Room Modal:** Choose from 4 animated stickman locker-room team talks (*Passion & Pride*, *Hairdryer Treatment*, *Tactical Chalkboard*, *Calm Composure*) granting second-half tactical multipliers.
  - **3.5s Freeze-Frame Hero Moments:** Slow-motion 1v1 breakaway spotlight offering *Finesse Top-Bins*, *Sweat Square Pass*, or *Chip/Dribble Keeper* (`+50 CR` style bonus).
  - **Interactive Penalty Shootout:** Two-phase corner reticle aiming + oscillating power bar for both player kicks and goalkeeper dives, including *Penalty Psychic* AI-lean hints.
- **12-Metric Post-Match Broadcast Report (3 Zero-Scroll Slides):**
  - *Slide 1 (Broadcast Stats):* Dual comparison bars for Possession %, Expected Goals (`xG`), Total Shots, Shots on Target, Big Chances, Passes & Accuracy %, Tackles & Interceptions, GK Saves, Corners & Set Pieces, Fouls & Offsides, Team Distance (`km`), and Avg Stamina %, plus minute-by-minute goal & assist timelines.
  - *Slide 2 (Itemized Treasury & Stakeholders):* Exact breakdown of Match Result CR, Stadium/Mascot Gate CR, Sponsors & Armory Gear CR, Triggered Performance Clauses, Museum Tour Revenue, Giant-Killer Bonus, and Stakeholder Meter deltas.
  - *Slide 3 (Man of the Match & Fitness):* Animated Post-Match Stickman Celebration scene, MOTM spotlight card, squad knocks summary, Legend XP/SP gains, and 1-click Sports Science Recovery.
- **Global Assistant & Reference Modals:**
  - **`💬 Advisor` Chatbot:** State-aware tactical & budget assistant with 6 quick-topic chips and natural-language Q&A.
  - **`⚙️ Settings` Console Modal:** 50-Slot Save Profile manager, `0–100%` BGM/SFX/Voice sliders, `15%` External Music preset, Match Duration (`90s / 180s / 300s`), Leo/Max voice cycling, and 22-language selector.
  - **`? Help` Master Guide:** 16-slide stickman-animated visual tutorial covering every mechanic and mode.

---

## Section 4 — Comprehensive Catalogue of Engineering & Game-Dev Techniques Used

1. **Responsive DPR-Scaled HTML5 `<canvas>` Architecture (`ResizeObserver` + `devicePixelRatio` Crisp Rendering):**
   - `prepareCanvas` and per-widget `ResizeObserver` hooks dynamically multiply logical canvas dimensions (`1600×900` pitch and responsive `46dvh` preview stages) by `window.devicePixelRatio` and apply `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)` so stickman linework, vector crests, and small badges render razor-sharp on Retina, 4K, and mobile OLED displays.
   - High-frequency simulation entities (`pitchPlayersRef`, `ballRef`, `particlesRef`, `coachesRef`, `replayRingBufferRef`) live strictly inside `useRef` containers stepped via `createFixedStepper(1000 / 60, 5)` so the 60 FPS loop never triggers React virtual-DOM re-render bottlenecks.

2. **Procedural Stickman Kinematics, National Flag Kit Mapping & 75-Item Wearable Layer Compositing:**
   - Every stickman footballer, referee, and head coach is procedurally rigged with sinusoidal stride cycles, velocity-lean vectors, kicking/diving poses, and cel-shaded ink outlines (`drawMatchStickmanPlayer`, `drawStickmanCoachCanvas`).
   - Jerseys dynamically map each team's `countryCode` or club palette across 7 geometric kit patterns (`SOLID`, `STRIPES`, `HOOPS`, `SASH`, `HALVED`, `CHEVRON`, `QUARTERS`) with automatic Home/Away kit-clash detection (`isKitClash`).
   - On top of the base athlete rig, `computePlayerGearBonuses` composites **25 Shirt Sleeve/Collar Cuts** (sleeveless, 3/4 raglan, lace-up, turtleneck, padded GK armor), **25 Boot Silhouettes** (laceless knit collars, fold-over tongues, 24K golden footstep sparkles), and **25 Accessories** (carbon striker masks, aero visors, kinesio tape, GPS vests, captain armbands).

3. **13 Non-Humanoid Mascot Procedural Skeleton & Particle Rigs (`Lv.1–10` 3-Stage RPG Evolution):**
   - Strictly zero humanoid costumes: all **50 Mascots** map onto **13 bespoke non-humanoid procedural anatomy rigs** (`EASTERN_DRAGON`, `WINGED_WYVERN`, `MANED_LION`, `STEALTH_FELINE`, `HOWLING_CANINE`, `NINE_TAILED_KITSUNE`, `SOARING_RAPTOR`, `TROPICAL_AVIAN`, `ARMORED_ELEPHANT`, `HORNED_UNGULATE`, `CHARGING_BULL_BEAR`, `BOUNDING_MARSUPIAL_LEMUR`, `PEGASUS_MARINE_CHIMERA`) with coat patterns (`SCALES`, `ROSETTES`, `STRIPES`, `KORU_BIOLUM`) and ambient aura particles scaling across 3 RPG evolution tiers (`Lv.1–3`, `Lv.4–7`, `Lv.8–10`).

4. **24 Bespoke Multi-Stop Metallic Gradient Silverware Silhouettes with Exterior Orbiting Starlight:**
   - Each of the **24 Tournaments** has a unique sculptural silhouette (`SPIRAL_WORLD_GLOBE`, `BIG_EARS_AMPHORA`, `LOTUS_PETAL_CHALICE`, `HEX_STAR_SHIELD_PLATE`, `SAMBA_CROWN_CHALICE`, etc.) rendered via multi-stop linear/radial gold, sterling-silver, and gemstone gradients, tiered mahogany/marble pedestals, and animated exterior orbiting starlight sparkles.

5. **Collision-Free Multi-Line Outlined Canvas Typography (`drawWrappedOutlinedLabel` + `20px–30px` Foot-to-Label Air Gap):**
   - Canvas labels use `drawWrappedOutlinedLabel` with heavy dark-slate `strokeText` halos (`lineJoin = 'round'`) behind crisp high-contrast `fillText`, automatic pixel-width word/grapheme wrapping, a strict **`20px–30px` vertical air gap** below stickman feet/shadows so labels never collide with boots, and `CANVAS_UNICODE_FONT_FAMILY` covering Latin, Vietnamese, CJK, Arabic, Devanagari, Cyrillic, Thai, and Greek scripts.

6. **5-Family Tactical Rock-Paper-Scissors Counter Matrix & Positional Familiarity Math:**
   - All **32 Tactical Philosophies** and **20 Formations** resolve into 5 tactical families: **Positional (`POS`)**, **High-Press (`PRS`)**, **Direct Transition (`DIR`)**, **Low-Block Fortress (`LOW`)**, and **Inverted Box Overload (`INV`)**.
   - Winning the pre-match or mid-match tactical matchup grants a **`+18%` Hard-Counter Edge** to pass completion, interception radius, and shot creation. Conversely, spamming the exact same formation + philosophy for `3+` consecutive matches or holding `> 62%` possession for `25+` minutes triggers an **AI Scout Counter-Lock** until the player adapts on the touchline.
   - Out-of-position starters receive a clean `-8%` familiarity multiplier (`0.92x`) while natural-role starters operate at `100%` (`1.00x`).

7. **Become a Legend `4x` CPU Teammate Pass-Priority Utility Weighting & Manual `Call for Pass` Override:**
   - `evaluateLegendPassPriorityWeight` multiplies AI teammate pass-selection utility by **`3.5x – 4.5x`** when scanning for the player's Created Legend (`isLegendSquadPlayer`) in open forward channels, while `computeLegendAttackingRunBoost` bends off-ball runs into prime 18-yard scoring pockets.
   - Pressing **`C`**, **`Space`**, or the **`🙋 Call Pass`** HUD button triggers an immediate `0.92` pass-probability override, raises the Legend's arm with a golden `PASS!` halo ring, and launches a leading through-ball to their feet.

8. **Hybrid Zero-Click HTML5 `<audio>` Startup + Sample-Accurate Web Audio Full-Duration S-Curve Tail-Bridge Looping & Proportional Commentary Ducking:**
   - Starts playback immediately on page load via an HTML5 `<audio>` deck at `0.00s`, while asynchronously fetching and decoding the `.mp3` into an `AudioBuffer`.
   - `measureFullTrackBounds` preserves **100% of every song's intro, body, and outro**, trimming only pure digital encoder padding (`< 0.002 RMS` in the final `<= 0.5s`).
   - Once `AudioContext` is running, playback hands over at the exact matching `currentTime` to a dual-source `AudioBufferSourceNode` scheduler that bridges the natural `~1.8s` outro tail into `0.00s` of the next pass using complementary 512-sample smoothstep equal-power sine/cosine S-curves ($\sin^2\theta + \cos^2\theta = 1$), routed through a 3-band BiquadFilter mastering EQ + DynamicsCompressor limiter and proportional TTS ducking (`0.16x` during speech, `0.42x` on live pitch).

9. **Dual-Layer 22-Language Instant Localization (`LanguageProvider` + Canonical-Preserving `WeakMap` + `MutationObserver` Synchronous DOM & Canvas Bridge):**
   - Switching languages in `<InstantLanguageSelect>` updates UI dictionary tokens in `< 16ms` via React context while a synchronous `useLayoutEffect` + `MutationObserver` bridge translates dynamic text nodes, attributes (`placeholder`, `title`, `aria-label`), and Canvas 2D `fillText`/`strokeText` calls—caching canonical source strings in a `WeakMap<Node, string>` and guarding against self-mutation loops.

10. **IME Composition-Safe Multilingual Text Input (`isComposing` / `keyCode 229` Guards, Grapheme-Safe Slicing & Live Romaji/Telex Automata):**
    - Global keyboard shortcuts (`Escape`, `Space`, `C`, `Q/W/E`, `1/2/3`, arrow rovers) inspect `event.isComposing || event.keyCode === 229` and focused `<input>/<textarea>/<select>` elements so CJK, Vietnamese, Arabic, Hindi, Korean, and Thai OS IME composition is never interrupted.
    - `sliceGraphemes` uses `Intl.Segmenter` (with `Array.from` code-point fallback) so multi-byte surrogates and combining marks never split into `U+FFFD` replacement characters, paired with built-in **Japanese Romaji-to-Kana** and **Vietnamese Telex** live converters inside `<MultilingualNameInput />`.

11. **Compact Delta-Based 50-Slot `localStorage` Career Profile Serialization with Quota-Safe Fallbacks:**
    - `PROFILES_REGISTRY_KEY` indexes lightweight `ProfileSlotSummary` metadata for all **50 Passport Slots**, while `fffc_profile_slot_{1..50}` stores full per-slot career payloads.
    - Before serialization, `squadsByClub` is pruned to retain only clubs with custom goals, assists, Wonderkids, Legends, or equipped Armory gear—preventing `localStorage` 5MB quota exhaustion even when all 50 slots are populated—and updates in-memory state first so restricted/sandboxed storage never blocks gameplay.

12. **Deterministic Daily Calendar-Seeded World Ranking Drift (`214` Nations):**
    - `syncDailyWorldRankings` hashes the current ISO calendar date (`YYYY-MM-DD`) to compute deterministic daily international fixture micro-movements across all **214 Nations**, layered with persistent user career match results (`recordCareerWorldRankingMatchResult`) so global standings feel alive every day.

13. **Heuristic State-Inspection Club Advisor Engine (`0 CR` Bootstrapper & Exact-Cost ROI Scorer):**
    - `advisorChatbot.ts` inspects live treasury `CR`, injured/fatigued starters, tactical counter verdict, unsigned eligible sponsors, free matchday youth scout availability, and unclaimed Trophy Vault milestones—providing zero-cost `0 CR` bootstrapping actions when broke (`+2,100 CR` from Matchday Stakeholder Actions + Free Wonderkid Scout + Auto-Counter) and ranked CR-per-OVR ROI upgrades when funded.

---

## Section 5 — Asset Library Inventory (`24` Registered Media Assets)

### 5.1 Visual Vector Assets (`4` Image Assets in `assets/images/`)
| # | Asset ID | File Path | Role in Game |
| :---: | :--- | :--- | :--- |
| 1 | `premier_division_shield` | `assets/images/premier_division_shield.png` | League & Club Dossier header crest emblem (`655×758` aspect ratio preserved). |
| 2 | `dynasty_cup_trophy` | `assets/images/dynasty_cup_trophy.png` | Championship silverware emblem across Cup headers and Victory ceremonies (`682×630`). |
| 3 | `match_soccer_ball` | `assets/images/match_soccer_ball.png` | Broadcast header & shootout match ball emblem (`690×691`). |
| 4 | `manager_tactical_board_icon` | `assets/images/manager_tactical_board_icon.png` | Formation & tactical clipboard badge (`813×541`). |

### 5.2 Studio Soundtrack Assets (`20` Full-Duration Tracks in `assets/audio/`)
| # | Asset ID | Title & Artist | BPM & Musical Style | File Path |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `bgm_united_under_the_lights` | **United Under The Lights** — *The Fantastic FCs Orchestra & Brass* | `128 BPM` • Official Stadium Unity Theme (`#1` Default) | `assets/audio/bgm_united_under_the_lights.mp3` |
| 2 | `bgm_one_pitch_one_world` | **Carnival Cup Brass Chant** — *Copa Brass & Surdo Collective* | `128 BPM` • Latin-Cup Brass Call-and-Response Anthem | `assets/audio/bgm_one_pitch_one_world.mp3` |
| 3 | `bgm_hearts_of_the_stadium` | **Terrace Seven-Stomp Anthem** — *Terrace Floodlight Riff Kings* | `124 BPM` • E-Minor Octave Bass-Riff & Stadium Stomp | `assets/audio/bgm_hearts_of_the_stadium.mp3` |
| 4 | `bgm_rhythm_of_the_beautiful_game` | **Savanna Golden Pitch Groove** — *Ubuntu Soukous & Brass Ensemble* | `127 BPM` • Afro-Stadium Soukous Guitar & Marimba | `assets/audio/bgm_rhythm_of_the_beautiful_game.mp3` |
| 5 | `bgm_anthem_of_sixty_four_dreams` | **Floodlight Walkout Fanfare** — *Continental Philharmonic & Beats* | `126 BPM` • Baroque String Ostinato & Royal Fanfare | `assets/audio/bgm_anthem_of_sixty_four_dreams.mp3` |
| 6 | `bgm_saturday_terrace_brotherhood` | **Matchday Indie Kickoff** — *Saturday 3PM Britpop Club* | `130 BPM` • Britpop Breakbeat & Indie Guitar Charger | `assets/audio/bgm_saturday_terrace_brotherhood.mp3` |
| 7 | `bgm_golden_goal_horizon` | **Copacabana Goalazo Drop** — *Maracanã Sound System* | `132 BPM` • Brazilian Batucada Samba-House & Horn Drop | `assets/audio/bgm_golden_goal_horizon.mp3` |
| 8 | `bgm_rising_dragons_of_the_pitch` | **Summer Euro Festival Horizon** — *Continental Riviera House* | `128 BPM` • Euphoric Summer Tournament Piano House | `assets/audio/bgm_rising_dragons_of_the_pitch.mp3` |
| 9 | `bgm_grassroots_to_glory` | **Joga Bonito Freestyle Soul** — *Mas Que Nada Cage Collective* | `120 BPM` • Bossa-Funk Breakbeat, Pandeiro & Flute/Horns | `assets/audio/bgm_grassroots_to_glory.mp3` |
| 10 | `bgm_legends_of_unity_finale` | **Wavin' Flags of Glory** — *Global Trophy-Lift Choir & Brass* | `124 BPM` • Upright Piano, Tom-Tom March & Trophy Brass | `assets/audio/bgm_legends_of_unity_finale.mp3` |
| 11 | `bgm_edm_festival_mainstage` | **Mainstage Horizon Rush** — *Aurora Supersaw Collective* | `128 BPM` • Mainstage Progressive House Supersaw EDM | `assets/audio/bgm_edm_festival_mainstage.mp3` |
| 12 | `bgm_edm_bigroom_pyro_drop` | **Big-Room Pyro Stadium Drop** — *Titan Bass & Pyro Crew* | `130 BPM` • Big-Room Brass-Synth Stabs & Sub-Kick Drop | `assets/audio/bgm_edm_bigroom_pyro_drop.mp3` |
| 13 | `bgm_edm_future_house_bounce` | **Future House Metallic Bounce** — *Neon Hexagon Groove* | `126 BPM` • Swung Shuffle Hi-Hats & Metallic FM Bass | `assets/audio/bgm_edm_future_house_bounce.mp3` |
| 14 | `bgm_edm_latin_carnival_house` | **Latin Carnival Tech-House** — *Sol & Trompeta Syndicate* | `128 BPM` • Tropical Conga Tech-House & Blazing Trumpets | `assets/audio/bgm_edm_latin_carnival_house.mp3` |
| 15 | `bgm_edm_disco_laser_funk` | **Nu-Disco Laser Funk** — *Riviera Mirrorball Club* | `124 BPM` • Octave Slap-Bass, Funk Guitar & Disco Strings | `assets/audio/bgm_edm_disco_laser_funk.mp3` |
| 16 | `bgm_edm_floodlight_trance_rave` | **Floodlight Trance Rave 138** — *Elysium Laser Orchestra* | `138 BPM` • Gated Synth Arpeggios & Hands-Up Trance Lead | `assets/audio/bgm_edm_floodlight_trance_rave.mp3` |
| 17 | `bgm_edm_afro_house_festival` | **Afro-House Log-Drum Festival** — *Savanna & Sunrise Sound* | `125 BPM` • Amapiano Log-Drum Sub-Bass & Marimba Plucks | `assets/audio/bgm_edm_afro_house_festival.mp3` |
| 18 | `bgm_edm_cyber_electro_arena` | **Cyber Electro Synthwave Arena** — *HyperGrid 2088* | `132 BPM` • Gritty Sawtooth Electro Bass & Neon Synth Lead | `assets/audio/bgm_edm_cyber_electro_arena.mp3` |
| 19 | `bgm_edm_skyline_dnb_rush` | **Skyline Drum & Bass Rush** — *SubZero Velocity UK* | `172 BPM` • Liquid Piano Chords, Fast Breakbeats & Reese Sub | `assets/audio/bgm_edm_skyline_dnb_rush.mp3` |
| 20 | `bgm_edm_trophy_rave_finale` | **Trophy Rave Finale** — *Grand Cathedral Festival All-Stars* | `128 BPM` • Royal Trophy Fanfare + Festival Supersaw Finale | `assets/audio/bgm_edm_trophy_rave_finale.mp3` |

---

## Section 6 — Living Update & Architecture Changelog

> ### 📌 MANDATORY MAINTENANCE PROTOCOL (EFFECTIVE `2026-11-24` ONWARD)
> **Every future code, content, UI/UX, audio, localization, balance, or asset update to `Football: Fantastic FCs` MUST append a dated, versioned entry to Section 6 of `README_ANTIGRAVITY.md` (kept synchronized across `assets/README_ANTIGRAVITY.md`, `public/assets/README_ANTIGRAVITY.md`, and `README_ANTIGRAVITY.md`).**
> Each entry must list: **(1) Date & Version**, **(2) Modified Files**, **(3) New/Updated Features & Balance Changes**, and **(4) Engineering Techniques Introduced or Refined**.

### `v1.0.0 — 2026-11-24` *(Baseline Master Architecture & Full 16-Mode Global Release)*
- **Deliverable Initialized:** Authored `README_ANTIGRAVITY.md` in the asset library (`assets/README_ANTIGRAVITY.md`, `public/assets/README_ANTIGRAVITY.md`, and project root `README_ANTIGRAVITY.md`) as the living architectural and game-design source of truth.
- **Complete Feature State Logged:**
  - **Symmetrical `4×4` 16-Mode Console Hub:** `01. Squad & XI` through `16. Career Passport` standardized on `<ModeLivePreviewFrame>` (`46dvh` live canvas + 1-item-at-a-time steppers + `>= 12px` mobile-readable HUD typography + two-line PlayStyle sub-deck cards) with streamlined top navigation.
  - **Teams & Competitions:** **398 Playable Teams** (`184` Domestic & Continental Clubs + `214` Calibrated World Nations with daily-synced rankings) competing across **24 Multi-Stage Tournaments** (`48`-Nation 12-Group A–L, `36`-Club Swiss League Phase, `32/24/20/18/16/10/4`-Team leagues & knockouts) with **24 Bespoke Sculptural Cups** & exterior orbiting starlight.
  - **Deep RPG & Customization:** **Become a Legend** (`65 → 99 OVR` with `4x` pass priority & `Call for Pass`), **50 Non-Humanoid Mascots** (`13` procedural rigs, `Lv.1–10`), **75 Locker Room Armory Items** (`25` Shirts, `25` Boots, `25` Accessories), **50 Head Coach Couture Styles**, **50 Positional PlayStyles**, **32 Tactical Philosophies**, **20 Formations**, **32 Training Drills**, **100 Stickman Celebrations**, **100 Claimable Milestones**, and **12 Dynasty Legacies**.
  - **Social, Boardroom & AI Systems:** **`FootyFeed` Social Studio** (`55+` threads, `50` viral scenarios, `32` Heat Talk face-offs), **Sponsors & Board** (`10` sponsors + `24` dilemmas), and the credit/telemetry-aware **`💬 Advisor` Chatbot**.
  - **Audio, Localization & Persistence:** **20 Full-Duration Studio Songs** with Web Audio dual-source S-curve tail-bridge looping & `0–100%` BGM/SFX/Voice mixer (`15%` external music preset), **1,140+ Leo & Max Commentary Exchanges**, instant **22-Language Localization** + `MutationObserver` DOM/Canvas bridge, IME-safe `<MultilingualNameInput />` with Romaji/Telex pads, and **50 Isolated Career Passport Slots** (Slot `#01` defaulting to `Playground` and `20px–30px` foot-to-label canvas clearance).

### `v1.1.0 — 2026-11-24` *(iOS App Store Edition, Behind-Shooter Set Pieces, Through Balls, Crosses, Offside & VAR)*
- **Modified Files:** `App.tsx`, `uiComponents.tsx`, `setPieceAndVarEngine.tsx`, `utils/helper.tsx`, `utils/nativeHaptics.ts`, `utils/nativeStorage.ts`, `utils/batteryMode.ts`, `utils/gamepadBridge.ts`, `utils/ControllerHudOverlay.tsx`, `index.tsx`, `index.html`, `index.css`, `capacitor.config.ts`, `ios/App/App/Info.plist`, `ios/App/App/PrivacyInfo.xcprivacy`, `ios/App/ci_scripts/ci_post_clone.sh`.
- **New/Updated Features & Balance Changes:**
  - **Main Menu Matchup & Command Row Cleanup:** Consolidated the Matchup Row onto 1 symmetrical non-wrapping line and merged the Casual/Competitive toggle into the Command Row beside Readiness for +56px mode card breathing room.
  - **Live Match Attacking Delivery Controls:** Added **Through Ball (`[T]` / `⚡ Through (T)`)** weighted lead passes behind the defensive line and **Wing Crossing (`[X]` / `🎯 Cross (X)`)** curved aerial deliveries into the 6-yard box.
  - **Real-Time Offside & Linesman Flag Engine:** Added second-last-defender snapshotting on forward passes with visible touchline Assistant Referee checkered flag, dashed Offside Laser Line, and indirect free kicks.
  - **Behind-the-Shooter 3D Set-Piece Camera & Mini-Games:** Added 3D-perspective behind-the-shooter camera for both **Direct Free Kicks** (jumping wall + curl/knuckleball spin + power bar) and **Penalty Kicks** (both regulation-time penalties and post-90' shootouts), plus **Swinging Corner Kicks** (In-Swinger / Out-Swinger / Short Corner).
  - **📺 VAR Review System & Specialists:** Added 2.5s animated VAR reviews (Semi-Automated Offside lines, Touchline Monitor penalty checks, and manager reactions), **VAR Frequency** setting in Settings, **5/5 Set-Piece Specialists** in Mode 02, and Slide 17 in `? Help`.
  - **iOS Native Polish:** Added Taptic Engine haptics toggle, 30 FPS Battery Saver mode, live Bluetooth Controller HUD map, offline JSON Career Backup/Restore, custom opaque 1024×1024 AppIcon & 2732×2732 Splash, and App Store Connect docs.
