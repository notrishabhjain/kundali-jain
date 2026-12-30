# Jain Jyotish Source Manifest

This directory is the **single source of truth** for the Digambar Jain doctrinal data
that grounds the Kundali Engine. Every rule, constant, narrative line, and prediction
in `src/engine/*` and `android/.../domain/engine/*` must trace back to a citation here.

## How to use this manifest

- When writing engine logic that asserts a Jain doctrinal point, **add a comment with
  the source row id from the table below** (e.g. `// Source: TLP-1 §...`).
- If the doctrine you need isn't in any source here yet, mark the code with
  `// [REQUIRES_RESEARCH] <what's missing>` per the Codex Master Prompt's C4 rule —
  never invent.
- Every source PDF lives in the shared Drive folder
  [Kundali reference](https://drive.google.com/drive/folders/1G_isWlwv0THph069_M2Tpo305BCaOwco).
  Use the Drive ID column to fetch a specific file.

## OCR status legend

| Status | Meaning |
| :-: | --- |
| `ocr` | PDF has a usable text layer; readable directly. |
| `scanned` | Scanned PDF with no OCR layer; needs OCR run before citation. |
| `partial` | OCR present but unreliable (Gujarati/Hindi script with low fidelity). |
| `unknown` | Not yet probed. |

## Catalog

### Primary canonical texts (Digambar Agam + classical works)

| Source id | Title | Drive id | Size | OCR | Feeds engine modules |
| :-: | --- | --- | :-: | :-: | --- |
| TLP-1 | Tiloyapannatti (तिलोयपण्णत्ती) — Vol 1 | `1w6cDJt_DoGUgPimjYxYNBgCh_qVKOpk_` | 15 MB | scanned | cosmology, jyotishi-dev counts, dvipa-lokas, planetary system |
| TLP-2 | Tiloyapannatti Part 2 | `1oYAyEc28Nm26w6MSPxPIM5rX1D-KGdj1` | 35 MB | scanned | cosmology continued |
| TLP-3 | Tiloyapannatti Vol 3 (AC7132) | `1HZ6_DB6fvHvE-ciIALiuj1ptFQjsSsLJ` | 33 MB | scanned | cosmology, time-cycle (aras) |
| TLP-T | Tiloyapannatti — text ed. (486682) | `1qGtmOmH2RxSyRU3yqvF4k10yAAgy5uk2` | 59 MB | scanned | full text, all parts |
| TLP-1943 | Tiloyapannatti Part-i No-1 (1943) | `1DHzfqAB6-YFfV3CjJqVYO9nWFUw5E8xq` | 59 MB | scanned | older edition of vol 1 |
| TRK | Trilokasara (त्रिलोकसार) | `1-2kPaQvuYUZUJcYYFRZ_2gVB6sqBiksI` | 33 MB | scanned | cosmology, time-cycle, jiva-types |
| SKD | Shatkhandagama (षट्खण्डागम) | `1y7QrlApeXMv35hNbvbI4uhqHSrRVmY8o` | 61 MB | scanned | **8-karma theory (foundation)**, karma siddhanta, udaya/satta/nirjara |
| CPS | Chandra Pragnapati + Surya Pragnapati (Agam 16+17) | `1KBbLomzN0JHCt1nVyAKwnTxusvpbPvBe` | 19 MB | scanned | sun/moon motion, tithi/nakshatra calculation, panchang |
| GSS-1 | Ganita Sara Sangraha — Mahaviracharya — Hindi tr. | `1Pkj1AvT5pSIrtQusUtFli1l3GSdjVs1v` | 42 MB | scanned | Jain mathematics, planetary arithmetic |
| GSS-2 | Ganita Sara Sangraha — alt. high-res ed. | `1teXN0zXRfpCjlRTlYyu3yc4eR_a71_fH` | 35 MB | scanned | same |

### Survey & commentary works

| Source id | Title | Drive id | Size | OCR | Feeds engine modules |
| :-: | --- | --- | :-: | :-: | --- |
| JJSD | Jain Jyotish Sahitya: Ek Drushti | `1hN020yqNmnEKLOT9FFDw3aBulIhvdA7V` | 0.7 MB | scanned | survey of Jain jyotish literature |
| JJPP | Jain Jyotish: Pragati aur Parampara | `127GOAH0K64WS7Q-0Nd1IzLZ6i8iaw8MO` | 1.7 MB | scanned | doctrinal frame of Jain jyotish tradition |
| JSS | Jyotish Sar Sangrah (Manuscript, Ram Narayan Paliyar) | `1mk9NH07yIFCdOK0KpfRP5kZkZFuP9U72` | 110 MB | scanned | classical jyotish synthesis |
| BJ-NCS | Bharatiya Jyotish, Dr. Nemichandra Shastri, Bharatiya Jnanpith, 9th ed. 1981 (text on jainqq.org, 002676) | not in Drive | n/a | OCR text | direct readings: bhava, graha, Vimshottari; see `references/extracted/BJ-NCS__graha_bhava_dasha_phala.md`, `BJ-NCS__house_rules.md`, `BJ-NCS__strength_and_vargas.md`, `BJ-NCS__panchang_muhurta.md` |
| PD-VSS | Phaladeepika, Mantreswara, tr. V. Subrahmanya Sastri, 1950 (text on wisdomlib.org). **Vedic; comparison only** | not in Drive | n/a | OCR text, not proofread | the Vedic column of the comparison screen; see `references/extracted/PD-VSS__phaladeepika_rules.md` |
| BJ-NCS-1 | Bharatiya Jyotish — Nemi Chandra Shastri (33 MB ed.) | `1GvUo4QOmSRPzyMgNVeoxAbTrUZZSipyb` | 33 MB | scanned | tirthankar nakshatras, kalyanak data, jain calendar |
| BJ-NCS-2 | Bharatiya Jyotish — Nemi Chandra Shastri (46 MB ed.) | `1nMrD9hoaX-Acd2KCnrBh-_jhb0XlG1NJ` | 46 MB | scanned | same, alt. edition |

### Calendar / almanac

| Source id | Title | Drive id | Size | OCR | Feeds engine modules |
| :-: | --- | --- | :-: | :-: | --- |
| CP-1950-2050 | Shatabdi Panchang 1950-2050 (शताब्दी पंचांग) | `1oSEoun2Uc7N-MLlhW4FN1U-JJyytFq_o` | 147 MB | scanned | **tithi/nakshatra ground-truth for any date 1950-2050** — use to validate computed panchang |

### User research compilations

> **Precedence rule (user directive, 2026-07-10):** where a user research report
> contradicts pre-existing app code or the Codex Master Prompt distillation, the
> **report is primary** and the code must follow the report. PARITY-REPORT-2026 is
> the most recent and takes precedence over RESEARCH-REPORT-2025 where they conflict
> (e.g. the Stoka/Lava micro-unit hierarchy). Since 2026-12-30 an agama that was read
> directly outranks the reports; see TLP-7 below.

| Source id | Title | Location | OCR | Feeds engine modules |
| :-: | --- | --- | :-: | --- |
| PARITY-REPORT-2026 | System Architecture and Doctrinal Integration Blueprint for the Unified Jain Kundali Engine | `references/extracted/PARITY-REPORT-2026__unified_engine_blueprint.txt` | ocr | **SUPERSEDED 2026-12-27 by GKK and TLP-1:** its dasha year allotments, Tithi Pravāh phase coefficient and 1.4× modifier, none of which has a text behind it. **PRIMARY for:** Meeus Ch. 15 sunrise; true tithi boundary resolution (Kshaya/Vriddhi); Ishtakaal unit hierarchy (Ghati→Pala→Vipala/Prāna→7 Stokas→7 Lavas); rikta-tithi muhurta exclusion + karma scoring; 14 gunasthanas; 12 vratas; 16 kashayas; 6 leshyas; 12 bhavanas; 148 uttara-prakritis; Gunasthana classifier (Sarvarthasiddhi axes); Bhaktamar shlokas 1–24 riddhi/mantra catalog; structured festival schema; enhancer activation; AST narrative composer |
| RESEARCH-REPORT-2025 | Computational Specification and Architectural Core of a Jain Kundali Application | `references/extracted/Research_Report__computational_specification.md` | ocr | Panch Samvay, graha→karma mapping, Ishtakaal formula, Jain sidereal geometry (28 nakshatras, unequal muhurta spans from SP-1), Venus Mandala (6) + Veethi (3) from Bhadrabahu Samhita, Netrarogi Yogas (5), Bhaktamar Stotra remedial matrix (9 shlokas with execution parameters) |
| TIRTHANKARA-NAK-VERIFY | Verification of the 24 Tirthankara birth-nakshatra table against the published record | `references/extracted/TIRTHANKARA_NAKSHATRA__verification.md` | derived | **Superseded 2026-12-13 by TLP-1-KALYANAKA.** Web-assembled; three of its pins (#3, #12, #19) were wrong against the primary text. |
| TLP-1-KALYANAKA | Tiloyapannatti 4/526-549, 4/644-667, 4/679-701 — janma, diksha and kevala nakshatras of all 24 Tirthankaras, with Padmapurana / Harivamshapurana / Mahapurana variants, transcribed via JainKosh's तीर्थंकर परिचय सारणी | `references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md` | transcription | Pins all 24 in `check:tirthankara`. Transcription of the primary, not an OCR of it — re-check if a printed edition is OCR'd. |
| GKK | Gommatasara Karmakanda §20-21, 69-85, 127, 155-162, 192-195 — order, similes, nokarma, sthiti, ābādhā, niṣeka and share of the eight karmas | `references/extracted/GKK__abadha_nisheka_udaya_nokarma.md` | transcription | `src/data/karmaUdaya.ts`, `src/lib/dashaEngine.ts`, `src/lib/karmaEngine.ts`, Android `SourcedDoctrine.kt`. Online text; compare with print. |
| NGV | Navagraha-arishta-nivaraka vidhan (Hindi) and Navagraha-shanti stotra (Sanskrit) | `references/extracted/NGV__navagraha_vidhan.md` | transcription | `src/data/navagrahaVidhan.ts`, Android `SourcedDoctrine.kt`. Online text; compare with print. |
| SNG-2026 | Songadh Digambar calendar 2026 (Jain Tithi Darpan) | `references/extracted/SNG-2026__digambar_calendar.md` | text | Printed parva dates; pins the day rule in `src/lib/jainCalendar.ts`. Enforced by `check:calendar`. |
| EOJ-2024 | Digambar kalyanak calendar 2024, Jambudweep Hastinapur | `references/extracted/EOJ-2024__kalyanak_calendar.md` | text | Kalyanak tithis in `src/data/tirthankaras.ts` and the day rule. Enforced by `check:calendar`. |
| VVS | Vrata Vidhana Sangraha, via JainKosh | `references/extracted/VVS__vrat_vidhan_sangraha.md` | transcription | `src/data/jainFestivals.ts`, Android `SourcedCalendar.kt`. Compare with print. |
| BKT-DJW | Bhaktamar Stotra, Digambar 48-verse recension — verified Sanskrit text of all 48 verses with traditional benefit titles, from DigJainWiki | `references/extracted/BKT-DJW__bhaktamar_48_digambar.md` | transcription | Each verse accepted only when its audio anchor and its ॥N॥ agree; 48/48. Sole source of verse text in the engine (`src/data/bhaktamarDigambarText.ts`); enforced by `check:bhaktamar`. |
| NAKSHATRA-3WAY | Three-way reconciliation: engine vs the repo's own authoring files vs the published record | `references/extracted/NAKSHATRA_SOURCES__three_way_analysis.md` | derived | Establishes that `tirthankar_data.md` and `JAIN NAKSHATRA RULING FRAMEWORK.md` are NOT authoritative for birth nakshatra; resolves #19 Mallinatha; shows the param_shubha rule was never implemented. |
| BKT-1 | Bhaktamar Stotra — Manatunga Acharya (48 shlokas) | Replaced by BKT-DJW for the text; riddhis and mantras from encyclopediaofjainism.com | transcription | `src/data/bhaktamar.ts`, Android `SourcedBhaktamar.kt` |
| BDS-1 | Bhadrabahu Samhita, ed. and tr. Dr. Nemichandra Shastri, Bharatiya Jnanpith | jainqq.org 023114; `references/extracted/BDS__venus_saturn_graha.md` | OCR text | Venus mandalas and vithis in `src/data/jainCosmology.ts`; the grahas give notice and do not cause (introduction p. 19) |
| TLP-7, TRK | Tiloyapannatti 7 and Trilokasara: spans of 28 stars, heights, Rahu and Ketu | jainqq.org 001275, 090512, 007269; `references/extracted/TLP-7__nakshatra_spans_graha_heights.md` | OCR text | `src/data/jainCosmology.ts`, `src/data/grahas.ts`, Android `JainCosmologyData.kt`. **Overrides PARITY-REPORT-2026** on four spans and on stoka and lava, despite the precedence rule above: both agamas contradict the report |
| KPC-1 | Kevalajnana Prashna Chudamani, ed. Dr. Nemichandra Shastri, with his appendices | jainqq.org 002323; `references/extracted/BJ-NCS__panchang_muhurta.md` | OCR text | amrita-siddhi, faults of a muhurta, time for a mantra: `src/lib/muhurtaEngine.ts` |
| PP-1 | Pratishtha Pradip, Pt. Nathulal Jain, 1988 | jainqq.org 002630; same extract | OCR text | six-ghati rule in `src/lib/jainCalendar.ts`; sarvartha-siddhi and ravi yoga |
| MC-1 | Muhurta Chintamani, Rama Daivajna. **Not a Jain book** | jainqq.org 002342; same extract | OCR text | durmuhurta and abhijit only, labelled on screen |
| EOJ-VRAT | Karma-nivaran, Karma-dahan and Bhaktamar vrats, riddhis and the Adinath puja, Encyclopedia of Jainism | encyclopediaofjainism.com; `references/extracted/EOJ__karma_vrat_and_practice.md` | web text | `src/data/sadhana.ts`, `src/data/practice.ts`, `src/data/bhaktamar.ts` |
| SS-1 | Surya Siddhanta 9.6-9, 10.1. **Not a Jain book** | link in `src/data/sources.ts` | web text | degrees of combustion in `src/lib/combustion.ts` |
| SP-1 | Surya Prajnapti (सूर्य प्रज्ञप्ति) | Referenced via CPS + RESEARCH-REPORT-2025 | scanned | Jain sidereal geometry: 28 nakshatras, Shravana-first ordering, unequal muhurta spans, summer solstice epoch. |
| JP-1 | Jambudvipa Prajnapti (जम्बूद्वीप प्रज्ञप्ति) | Referenced via CPS + RESEARCH-REPORT-2025 | scanned | Jain terrestrial cosmology: Jambudvipa geography, Meru-centred concentric model underlying the sidereal projection; cited alongside SP-1 in `src/data/jainCosmology.ts`. |

### Compendia & misc

| Source id | Title | Drive id | Size | OCR | Notes |
| :-: | --- | --- | :-: | :-: | --- |
| C-7173 | Large compendium 7173.pdf | `1GFmTQUAlh4dO5is3tqJ_W0h25LuGL7k2` | 315 MB | scanned | exact contents unverified |
| C-7173c | Same, compressed | `1Z71Ohdt3QK2jlrSwYHfPIisaolN30wj6` | 159 MB | scanned | same |
| JSM | Jain Samudrika ke Panch Granth | `1hEien9iQDyHVa0rMHMVZcOcDJ63VDkW1` | 8.2 MB | partial | Gujarati OCR; palmistry/body-sign — limited jyotish relevance |
| JEB-2316 | jainebooks.org 2316 | `1sVLxEE3e7PehF2aKL5o1OyUM9N_m9cMl` | 6.7 MB | scanned | needs probe |

## OCR workflow (when needed)

The scanned PDFs above need OCR before any citation can be drawn from them. Recommended:

1. Run `ocrmypdf --language san+hin+eng <input>.pdf <output>.pdf` for Sanskrit + Hindi + English.
2. Extract sections with `pdftotext -layout <output>.pdf <output>.txt`.
3. Save the relevant chapter/verse range as `references/extracted/<source-id>__<topic>.md`
   with a YAML front-matter:
   ```yaml
   ---
   source_id: TLP-1
   title: Tiloyapannatti Vol 1
   pages: 142-158
   topic: jyotishi-dev counts in jambudvipa
   ---
   ```
4. Reference that extracted file from the engine code as
   `// Source: references/extracted/<file>`.

## Doctrinal rules already cited (from the Codex Master Prompt)

The Codex Master Prompt
(`Jain_Kundali_Codex_Master_Prompt`) is itself a curated
distillation of the 131-page knowledge base. Until the canonical books are OCR'd,
that master prompt is the working source for:

- The 4 quality tests (Pandit / Generic / Action / Depth).
- The 5 absolute constraints (Digambar-only, no-false-promises, Pancham-Kaal honesty,
  source-fidelity, extend-not-replace).
- Namokar mantra full Prakrit text + 5-pada → karma mapping.
- Uvasaggaharam Stotra all 5 gathas with karma mapping.
- Siddhachakra (Navadevata) yantra structure + Pratishtha + Navpad Oli.
- Panch Kalyanak Puja arghya mantras (5 templates).
- 6 Aras of Avasarpini (Pancham Kaal = 5th, max 125 yrs lifespan).
- 108-day Navkar Sadhana phase plan.

When citing the master prompt itself, use id `MP-§<section>`
(e.g. `MP-§F1` for the Namokar block).
