# Digambar Jain Jyotish Kundali — CLAUDE.md

## Project Purpose
A production-quality Digambar Jain spiritual kundali app. No generic horoscope — every output is grounded in Jain Agam, karma-siddhanta, and the user's actual birth data.

## Stack
- React 19 + TypeScript + Tailwind CSS v4 + Vite
- No backend. The only network calls: a place lookup for a city missing from the offline
  list, and the Android app's check for a new release
- State: React Context (KundaliContext) + localStorage persistence
- PDF: jsPDF + html-to-image
- Animations: motion/react (Framer Motion v12)

## Tirthankara birth nakshatras follow Tiloyapannatti
All 24 are pinned to Tiloyapannatti 4/526-549, transcribed via JainKosh's
तीर्थंकर परिचय सारणी into
`references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md`. Where
Padmapurana, Harivamshapurana or Mahapurana differ, the engine follows TLP and
records the variant. `check-tirthankara-table` enforces all 24. The authoring
file `tirthankar_data.md` below is NOT authoritative for these values — it was
wrong on #19 Malli, and regenerating from it would reintroduce errors.

## Reference Data Files (in Downloads/)
- `tirthankar_data.md` → `src/data/tirthankaras.ts`
- `aras.md` → `src/data/aras.ts`
- `graha.md` → `src/data/grahas.ts`
- `JAIN NAKSHATRA RULING FRAMEWORK.md` → `src/data/nakshatras.ts`
- `jain_sadhana_complete_data.md` → `src/data/sadhana.ts` (Phase 2)

## Canonical doctrinal sources (`references/`)

**`references/sources.md`** is the source-of-truth manifest cataloguing every Digambar
Jain primary text used to ground this engine — Tiloyapannatti, Trilokasara,
Shatkhandagama, Chandra/Surya Pragnapati, Ganita Sara Sangraha, Bharatiya Jyotish,
Shatabdi Panchang 1950-2050, and the Codex Master Prompt distillation.

**Rules for using references in code:**
- Any doctrinal assertion (karma rule, nakshatra-tirthankar mapping, dasha law,
  remedy prescription, mantra text) in `src/engine/*` or
  `android/.../domain/engine/*` MUST carry a citation comment of the form
  `// Source: <source-id> §<section>` (e.g. `// Source: MP-§F1` or
  `// Source: TLP-1 ch. 7`).
- If a required doctrinal point is **not yet** in any catalogued source, mark the
  code with `// [REQUIRES_RESEARCH] <what is missing>` and surface it in the PR
  description. Never invent spiritual data (Codex Master Prompt constraint C4).
- When a new extraction is produced (OCR'd chapter, NotebookLM-saved note,
  pasted Q&A), save it under `references/extracted/<source-id>__<topic>.md`
  with the YAML front-matter shown in `references/sources.md`, then update the
  citation in `sources.md` so it's discoverable.

## Architecture
```
src/
  context/KundaliContext.tsx   — shared state (profile + panchang)
  lib/analysisSynthesizer.ts   — Moon calc, dasha calc, narrative gen
  lib/astronomy.ts             — single source of astronomical truth (Meeus)
  lib/jainCalendar.ts          — which day a tithi, parva or kalyanak is observed
  lib/planets.ts               — 9 grahas (Standish/JPL) + lagna + bhavas
  lib/bhaktamarSelector.ts     — nakshatra-driven shloka selection
  data/
    nakshatras.ts              — 27+1 nakshatras with Jain framework
    tirthankaras.ts            — 24 tirthankaras, full data
    aras.ts                    — 6 aras of time cycle
    grahas.ts                  — 9 grahas with Jain descriptions
    jyotishReadings.ts         — direct readings, Hindi and English pairs (BJ-NCS)
    cities.ts                  — offline birth places, same list as CityData.kt
  i18n/                        — en.json dictionary, translator, JSX runtime that applies it
  lib/readingEngine.ts         — chart → strengths, cautions, periods, with reasons
  lib/chalit.ts                — house boundaries, BJ-NCS pp. 177-181
  lib/vedicEngine.ts           — the same chart by the Vedic Phaladeepika, comparison only
  data/bhaktamar.ts            — 48 verses with their riddhi and mantra
  data/practice.ts             — jaap, meditation, puja and the 108-day plan, each from a text
  data/houseRules.ts           — the book's 139 special rules for the houses
  lib/vargas.ts, lib/strength.ts, lib/combustion.ts — ten vargas, six strengths, combust grahas
  lib/ashtakavarga.ts          — points for the Vedic column only
  data/sources.ts, data/fieldSources.ts — the links behind every source icon
  lib/native.ts                — bridge to the Android app
  components/
    Kundali.tsx                — five groups of screens, bottom bar on phones
    Overview.tsx               — first screen: chart, rashi, who you are, now
    LifeReadings.tsx           — twelve areas of life with reasons and practice
    VedicComparison.tsx        — Jain and Vedic readings side by side
    GrahaStrength.tsx          — six strengths and ten vargas of each graha
    PracticeUi.tsx             — panels, facts and steps shared by the practice screens
    FieldInfo.tsx              — the source icon; in the PDF, a number into its source list
    ChartDiagram.tsx           — north Indian chart
    VartamanTab.tsx            — today and the running periods
    BirthChart.tsx, GrahaChart.tsx — chart details
    KarmaAshtadal.tsx, KarmaProfile.tsx, RemedyTab.tsx, DharmaMarg.tsx
    VratCalendar.tsx, MuhurtaCalculator.tsx, TirthaYatra.tsx
    PrintReport.tsx, FullPrintableReport.tsx — PDF
android/                       — shows these same screens from bundled files
                                 (`npm run build:android`), plus native tools: jaap
                                 counter, meditation timer, mantras, anushthaan,
                                 karma milan, profiles, settings, updater
```

## Jain Jyotish Rules (NOT Vedic)
1. **No Vedic devas** — nakshatras are governed by Jyotishi Devs, not Vedic devas.
   **Grahas and lagna are computed** (decision of 2026-09-14). Computing where a
   planet was is astronomy, not Vedic practice, and Jain cosmology has its own
   tradition of it (Surya Prajnapti, Tiloyapannatti ch. 7, Ganita Sara Sangraha).
   What G2-C1 rules out is Vedic deities, planetary causal agency and gemstone
   remedies. **Direct readings are given** (owner's decision of 2026-12-26, which
   replaces "positions only"): strengths, cautions and periods, from BJ-NCS, the
   jyotish of a Digambar scholar, each with its reasons shown. The text lives in
   `src/data/jyotishReadings.ts`, the method in `src/lib/readingEngine.ts`, and
   `check-readings` guards both. The grahas are Jyotishi Devs and
   **nimitta** — indicative, never causal: a graha does not cause a karma, it
   marks one already bound. Enforced by `check-doctrine` D12, which fails the
   build if a graha is given agency or if
   the nimitta frame disappears from the surface the user reads.
2. **8 Karmas** — Gyanavaraniya, Darshanavaraniya, Vedaniya, Mohaniya, Ayushya, Naam, Gotra, Antaraya
3. **Pancham Kaal** — We are in 5th Ara (Dusham). NO MOKSHA POSSIBLE. But Samyak Darshan, punya bandh, and Dev-gati ARE possible.
4. **Two independent nakshatra claims — never merge them.**
   - `nature` is a **muhurta grade** derived from the classical 7-Sanjna
     classification: `ashubha ← Ugra ∪ Tikshna`, `mishra ← Mishra`,
     `param_shubha ← (tirthankara-birth host) ∧ benefic Sanjna {Dhruva, Char,
     Kshipra, Mridu}`, `shubha ← remaining benefic-Sanjna stars`. It answers
     "what does this star favour?" Ordering: param_shubha > shubha > mishra > ashubha.
   - **Tirthankara-birth sanctity** is a separate fact about sacred history,
     exposed by `getBirthSanctity()` / `isTirthankaraHost()`. It answers "was a
     Tirthankara born under this star?" It is read off `tirthankaras_born` alone.

   Eight nakshatras carry Tirthankara-birth sanctity under a non-benefic Sanjna —
   Bharani, Krittika, Magha, Vishakha, Jyeshtha, Mula, Purva Ashadha, Purva
   Bhadrapada. Both
   facts are true of them at once, and both must be shown. Collapsing them into one
   enum forces a false choice and loses whichever fact loses the argument; it once
   made the app tell a Bharani birth it had "अशुभ आध्यात्मिक क्षमता" despite the star
   hosting शान्तिनाथ. Enforced by `check-doctrine` D11.
5. **Dasha** — Eight-karma cycle of 120 years. Period lengths follow greatest sthiti
   (GKK §127) at half a year per koḍākoḍī sāgara; āyu takes the remaining 5, the
   smallest share (GKK §192); 120 is the greatest lifespan as the fifth ara opens
   (TLP-1 ch. 4). Dividing a life this way and starting from the birth nakshatra are
   this app's own arrangement and must be labelled so on screen. No 1.4× factor and
   no tithi coefficient. `src/data/karmaUdaya.ts` is the one table; Android's
   `SourcedDoctrine.kt` is generated from it by `scripts/gen-android-doctrine.ts`.
   **Abhisheka** — prasuk water only (Terapanth, owner's decision 2026-12-27). No
   panchamrit, not even as an option. Enforced by D17.
   **Navagraha vidhan** — included (same decision), as worship of the 24 Jinas with
   the graha as nimitta. No gemstones, no assured result. Source: NGV. Enforced by D18.
6. **Language** — Hindi is the source; address the user as 'आप', never 'तुम'. English is
   the second language: every Hindi string needs an entry in `src/i18n/en.json`, or a
   `{hi, en}` pair. `check-english` renders every screen in English and fails on any
   Devanagari left. Digits are ASCII in both.

## What this engine may NOT assert (external audit, 15 Sep 2026)

An independent reviewer recomputed a generated chart with Swiss Ephemeris and
audited every claim for a disclosed formula. The astronomy held up; four of the
interpretive outputs did not. These are now permanent constraints:

1. **No karma percentage.** Nothing may render a measured quantity of karma.
   The weights in `karmaEngine.ts` are this engine's own and are marked
   `[REQUIRES_RESEARCH]`; sthiti-bandha is described in sagaropama, never in
   percent. The UI shows a three-value band (प्रमुख / गौण / पृष्ठभूमि) and bar
   widths derive from the band, not the key. Enforced by D13.
2. **Udaya, sattā and nirjarā are not bands of one quantity.** Sattā is the
   condition of being bound — true of all eight, always. Udaya is present
   fruition, and all eight mool prakritis are in it together too (GKK). The dasha
   and nakshatra only choose which karma to attend to (`inFocus`); never write that
   one karma "is in udaya" and the others are not. Nirjarā is shedding, and is **never** derived from a chart: it is
   what sādhana produces. Enforced by D14.
3. **No gunasthāna from a chart.** Chart-only inference reached nothing but
   stages 2 and 3 — sāsādana and miśra, both transient downfalls from right
   faith. The stage is withheld unless the person self-assesses all three
   Sarvārthasiddhi axes. Enforced by D15.
4. **No guaranteed outcome.** The general doctrine that deva-gati bandha is
   possible in Pancham Kāl is canonical and stays (rule 3). A claim about *this
   person's* gati does not — āyuṣya-karma binds at one moment from the bhāvas of
   that moment, and no calculation reaches it. The same applies to health,
   wealth, career and family: conditional framing only, never the future tense.
   Enforced by D16.

5. **Devotion is not medicine.** No remedy may treat a disease, poison or injury,
   and no mantra may ask a Jina for sons, land or influence. Every fast carries
   "शक्ति अनुसार" and the advice to ask a doctor. Enforced by D19, web and Android.
6. **Parvas and kalyanaks follow Digambar calendars.** The day comes only from
   `src/lib/jainCalendar.ts`: a tithi counts if it runs six ghati after sunrise, a
   lost tithi keeps the day it begins, a doubled one its first day, and an adhika
   month has no annual parva. So Mahavir Jayanti 2026 is 30 March here, not the
   civil holiday of 31 March. Fortnightly fasts are ashtami and chaturdashi, never
   ekadashi. No Svetambara observance. Enforced by `check-calendar`; Android's
   `SourcedCalendar.kt` is generated.
7. **Bhaktamar fears stay on verses 38-47**, whose own words name them, as courage
   and never as protection. Enforced by `check-bhaktamar`.
8. **No afterlife, faith or vow verdict on a person.** When the stage is unknown the
   predictions use stage-neutral text.

9. **Every heading and labelled value carries a source icon** (`FieldInfo`) with at least
   one link that was opened and read. An entry says what is the app's own, and is marked
   `shesh` when the original text has not been seen. Enforced by `check-sources`.
10. **The Vedic column is another tradition's claim, never advice.** It comes only from
   PD-VSS, leaves out what the Jain side leaves out, and agreement is never called proof:
   BJ-NCS itself quotes the Brihat Jataka and the Brihat Parashara Hora.
11. **A graha counts in its chalit house.** BJ-NCS p. 180 says its house cannot be known
   without the chalit. The rashi and lord of a house still come from the birth chart, and the
   main diagram stays by whole rashis, with the chalit and navamsha beside it. `check-chalit`
   and `check-strength` reproduce the book's worked examples.
12. **A pairing no text makes is the app's own and says so.** No Digambar text pairs a star or a
   graha with a karma, or sets a 40 or 108 day course. Take such a thing out or label it
   `sankalita`; never cite a text for it. Practice for a karma comes from the printed
   Karma-dahan and Karma-nivaran vrats, with water-only abhisheka and no yaksha worship.
13. **An agama that was read outranks a research report.** TLP and Trilokasara corrected four
   nakshatra spans and the order of stoka and lava on 2026-12-30. Android's star, Tirthankara,
   mantra and practice tables are generated from the web ones; do not edit them by hand.

Every constructed layer carries its label: the 8-karma dasha is `sankalita` with
boundary dates marked approximate, and graha/Tirthankara correspondences are
marked प्रयुक्त व्याख्या (applied interpretation), not āgama.

## Karma Manifestation Rule
Every karma statement MUST include:
- What it is (karma name in Devanagari)
- How it manifests in daily life (specific, not abstract)
- What sadhana reduces it (count + timing)

## Quality Gate (before marking any task done)
- [ ] Addresses 'आप' not generic
- [ ] Every karma statement has daily-life manifestation
- [ ] Every remedy has count + timing + karma connection
- [ ] All Devanagari text is complete (no English placeholders)
- [ ] Nothing from existing codebase was removed

## Key Constants
- Lahiri Ayanamsa: 23.85° (approximate for current epoch)
- Nakshatra span: 13°20' (360°/27)
- Vimshottari cycle: 120 years (Ketu 7, Shukra 20, Surya 6, Chandra 10, Mangal 7, Rahu 18, Guru 16, Shani 19, Budha 17)
- Pancham Kaal began: ~525 BCE; ends ~20,476 CE
