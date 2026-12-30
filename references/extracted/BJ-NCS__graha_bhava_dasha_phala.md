---
source_id: BJ-NCS
title: Bharatiya Jyotish, Dr. Nemichandra Shastri
edition: Bharatiya Jnanpith, 9th edition, 1981
pages: "121-123, 177-181, 195, 198-202, 254-266, 366, 376-377, 379-385"
topic: judging a bhava, graha in bhava and rashi, Vimshottari and its results, rise of fortune
retrieved: 2026-12-26
---

# Results of the chart

Read from the OCR text of the scanned book on jainqq.org (Bharatiya Jyotish,
002676). Printed page = scan page minus 17 (minus 18 for pp. 177-200). The author is a Digambar scholar.
The book collects the common Indian jyotish rules; it does not present them as
agama, and neither does the app.

The Hindi and English sentences are in `src/data/jyotishReadings.ts`. They are
paraphrases, not quotations. The method is in `src/lib/readingEngine.ts`.

## Rules used

| Subject | Pages | Used for |
|---|---|---|
| Nature of the rashis | 121-123 | temperament |
| Friend, neutral, enemy | 195 | the state of a house lord |
| Vimshottari order, years, balance at birth | 198-202 | current and next period |
| Aspects; exaltation, moolatrikona, own sign, debility | 254-255 | reasons for a verdict |
| What each bhava covers | 255-256 | the twelve areas of life |
| Judging a bhava by occupant, lord and aspect | 257 | strong, mixed, needs effort |
| Moon and Sun in each rashi | 258 | temperament |
| Each graha in each bhava | 261-266 | strengths and cautions |
| Rise of fortune by the ninth lord | 366 | the turning-point year |
| Rising sign: nature and fortunate ages | 376-377 | opening line, course of life |
| Results of a period by the graha's rashi and by house ruled | 379-384 | period text |
| Which third of a period shows most | 384 | period text |
| Sub-period by benefic and malefic, sixth and eighth | 384-385 | sub-period text |

## What is the app's own

- Every rule counts as one point. A total of +2 or more is "strong", -2 or less is
  "needs effort", anything between is "mixed". The book lists the rules without
  weighing them.
- The one-line headline for each verdict in each house.
- The karma named beside each house and the practice given with it. The pairing is
  applied interpretation, not agama.

## Left out on purpose

The book also speaks of disease, injury, early death, length of life, harm to
parents, a spouse or children, childlessness, caste, bodily looks and sexual
conduct. None of it is in the app. An entry holding nothing else is left empty.
Gemstones are left out too. Statements that sound certain in the book are given
as tendencies, and the graha is a sign (nimitta), never a cause.

## Gaps in the scan

p. 381 (scan 398) runs from Virgo straight to Scorpio in the period of Mercury, so Libra has no
result; it is empty in the data. For Rahu in Capricorn, p. 382 (scan 399), the scan splits the line:
"मकर का राहु हो तो सिर में रोग," goes on further down with "वातरोग, आर्थिक संकट". Only the money
trouble is used; disease is left out as everywhere.

## Chalit, pp. 177-181

- The first house is centred on the rising degree, the tenth on the meridian degree;
  the fourth is opposite the tenth.
- One sixth of the arc from the first to the fourth, added step by step, gives the end
  of house 1, middle of 2, end of 2, middle of 3, end of 3, middle of 4. What is left of
  30 degrees after that sixth does the same for houses 4-6. Houses 7-12 are opposite.
- "चलित चक्र की जन्मपत्री में अत्यावश्यकता रहती है। चलित के बिना ग्रहों के स्थान का ठीक ज्ञान नहीं हो सकता है।" (p. 180)
- Note on p. 180: a graha on a boundary is weak; before it, it gives the result of the
  house behind, past it, of the house ahead; the result is full at the middle.
- Worked example, pp. 178-181: rising 4-23-25-27, tenth 1-24-43-21. `check-chalit`
  reproduces all 24 middles and boundaries.
