# Audit: is this kundali grounded in Digambar Jain sources?

**Date:** 26 December 2026 · **Code audited:** branch `claude/fix-kundali-pdf-export-r3Zxy` at `caf6c38`, web and Android · **No app code was changed.**

> **Update, 27 December 2026.** The three decisions are made and built, on web and Android.
> **A.** Karma dasha stays. Its lengths now come from Gommatasara Karmakanda; the parts with no text are labelled on screen.
> **B.** Abhisheka is plain water only. **C.** The Navagraha vidhan is in.
> Also fixed from §12: disease and poison remedies, attraction and gift-seeking mantras, afterlife and vow verdicts, Android karma percentages, gunasthana and Bhaktamar verse text.
> **Also done on 27 December:** festival months and dates and Svetambara observances (web and Android), the kalyanak dates of Appendix A, and the eight fears of Bhaktamar 38–47. The rule used for the observed day is in `references/extracted/SNG-2026__digambar_calendar.md`.
>
> **Still open:** benefits of the other Bhaktamar verses, karma → Tirthankara / yantra / tirth pairings, nakshatra lords, yaksha and yakshini names, heights and lifespans, fasting order. The tables below describe the app as it was on 26 December.

"Convergence" in the request was read as "Digambar" (dictation).

---

## 1. Verdict

**The astronomy is sound. Most of what is built on top of it is not grounded in Digambar texts.**

| Layer | Verdict |
|---|---|
| Sun, Moon, planets, lagna, tithi, nakshatra (web) | **Sound** |
| Festival and vrat calendar | **Wrong on major parvas**, web and Android |
| Karma dasha (the engine behind almost every statement) | **Invented.** No source found |
| Karma shown as "active" for a person | **Not derivable** from a birth nakshatra |
| Predictions | **Mostly templates on the invented dasha.** One still makes an afterlife claim |
| Remedies: mantra, puja, yantra, tantra | **Mostly invented pairings.** Several conflict with Digambar conduct rules |
| Tirthankara data | Birth nakshatras good on web; dates, yakshas and other fields unreliable |
| Android | Behind web, and still shows things already removed there |

**Root cause.** `references/sources.md` lists Tiloyapannatti, Trilokasara, Shatkhandagama, Bharatiya Jyotish and others as authorities, but marks the scanned books as needing OCR. None has been read. The working citations point to internal documents: "Master Engineering Specification" (about 40 times), "PARITY-REPORT-2026" (32), "GAP_CLOSING_RESEARCH" (19), the "Codex Master Prompt" (10). Those are specifications, not scripture. The automated gates check that a citation **exists**, not that the book **says it**, so all of them can pass while the content is wrong.

### The ten findings that matter most

1. The 8-karma dasha has no source, yet it drives priority, predictions, puja and mantra (§3.1).
2. The app says muni-diksha is impossible in Pancham Kaal. Mokshapahuda 76 calls the denier of a sadhu's dharma-dhyana in this era *ajnani* (§4.1).
3. An afterlife warning of tiryancha-gati is still printed from an assumed gunasthana (§5.1). **This is a defect left by my own earlier fix.**
4. Every one of 3,000 test charts matched the "low gunasthana" signal, for the same reason (§3.3).
5. Honey is prescribed for abhisheka, against a direct prohibition (§6.3).
6. वश्य-आकर्षण (attraction/subjugation) mantras are prescribed. Jnanarnava 4/52–55 condemns this (§6.2).
7. Three Bhaktamar "verses" shown to users are not the verses their numbers claim (§6.1). **I had told you these were fixed. They were not.**
8. The web calendar shows अष्टाह्निका on Mahavir Jayanti, omits Phalguna Ashtahnika, and leaves Ashtami out of vrat dates (§7).
9. Some remedies are framed as treatment for poisoning, eye disease and fever, which could delay medical care (§6.4).
10. Android still shows karma percentages and personal afterlife predictions, and has 8 of 24 birth nakshatras wrong (§9).

---

## 2. Method, and how far to trust this

- Read the code and data, ran the web engine on a sample chart and on 3,000 generated charts, and compared the Tirthankara tables by script.
- Doctrine was checked mainly on **JainKosh**, which quotes verses with numbers. It is a secondary compilation. **I have not read the original books.**
- The Drive scan of *Bharatiya Jyotish* returned 444 pages with no text, and *Jain Jyotish: Pragati aur Parampara* only watermark text. Both need OCR.
- Several Digambar puja sites could not be reached from this environment.
- Android was audited by reading code and simulating its month formula, not by running the app.

**Evidence labels:** **[V]** verse or table read on JainKosh · **[M]** measured by running code · **[C]** seen in code · **[S]** search-result summary only · **[N]** no source found, which is weaker than proof of absence.

**Severity:** **Critical** = contradicts doctrine, could cause harm, or misleads about the person. **High** = wrong fact or practice shown to users. **Medium** = inconsistent or unsupported. **Low** = wording, or not currently displayed.

---

## 3. Calculations

### 3.0 What is sound

Planet and lagna positions agreed with the Swiss Ephemeris values in the earlier external audit. The panchang back-test passes 23 of 23. All 24 web birth nakshatras match Tiloyapannatti 4/526–549 as transcribed by JainKosh. Karma maximum durations in `karmaSthitiMatrix.ts` (70 / 30 / 20 kodakodi sagara, 33 sagara for ayu) agree with the Dhavala table where I could compare them [V]. The planet heights in `jainCosmology.ts` also match.

### 3.1 The karma dasha — **Critical**

| What the repo does [C] | What sources say |
|---|---|
| First dasha lord = nakshatra number **mod 8** (`dashaEngine.ts:177`) | No text found assigning nakshatras to karmas this way [N] |
| Years 15/9/10/28/4/12/8/14. The code itself says no Agamic text states them | Sthiti is 30/30/30/70/33 sagara/20/20/30 [V]. Three karmas share 30, yet get 15, 10 and 14 years, so the years are not proportional |
| Mohaniya and Antaraya × 1.4 "for Pancham Kaal" | No source [N] |
| Tithi modifier described as up to ±15% | The formula yields at most **±7.5%** |
| Karma rises by birth-star period | Udaya depends on dravya, kshetra, kaal and bhava [V] |
| Ayushya has a mahadasha | Next-life ayu binds at up to eight *apakarsha* moments, or at the end of life [V] |

Effects: Mohaniya is lord in **36.6%** of charts [M], because its period is inflated, and a sample person gets one 38.5-year Mohaniya period.

I found no confirmation either that Digambar authors use Vimshottari. That needs *Bharatiya Jyotish* to be read.

**Fix:** remove the karma dasha from every personal conclusion. If kept, show it only as "this app's reflective cycle, not āgama", with no dates, priority or remedies depending on it.

### 3.2 "Jain zodiac projection" — **High**

The projection starts a Shravana-first list at 0° Mesha. Its nakshatra disagrees with the real one in **2,917 of 3,000 charts (97.2%)** [M]. The sample chart is Revati, but this card says Abhijit.

The span classes are also wrong. Tiloyapannatti 7/517–524 gives six 15-muhurta stars (Shatabhisha, Bharani, Ardra, Swati, Ashlesha, Jyeshtha), six 45-muhurta stars (three Uttaras, Punarvasu, Rohini, Vishakha) and fifteen 30-muhurta stars [V]. The app puts Purva Phalguni and Hasta at 15, and Shatabhisha and Jyeshtha at 30, by an earlier directive.

**Fix:** remove the card, or rebuild it on the TLP spans.

### 3.3 Priority score — **Critical**

- The weights (0.28, 0.22, 0.20 …) in `ruleScoring.ts` have no source.
- When gunasthana is unknown, the code substitutes **1** (`gunasthanaClassifier.ts:171`). The "low gunasthana" signal then matched **3,000 of 3,000** charts [M].
- Result: **58.5%** of people are told "urgent" [M].
- Another signal, `intense_karma_narrative`, scans the app's own generated text for strong words, so the app cites itself as evidence.

**Fix:** delete the score. A spiritual priority can come from what the person reports, not a birth time.

### 3.4 Muhurta — **Medium**

- The scanner penalises every day equally by the person's karma "intensity". At 30/30, 69 of 69 days were "excellent"; at 90/90, none [M]. No web screen uses it.
- Abhijit is fixed at 11:48–12:12 regardless of place or season (`muhurtaEngine.ts:243`). It should follow local midday.
- Rikta tithis, including Chaturdashi, are marked inauspicious, though Chaturdashi is a principal Jain parva.
- Gulika, Durmuhurta, Panchak, Baan, tara-bala and yoni/nadi/varna are common Indian or Hindu jyotish, not specifically Digambar. The varna item introduces caste. Label them or remove them.

---

## 4. Karma and gunasthana doctrine

### 4.1 Munis in Pancham Kaal — **Critical**

- **Repo:** "इस काल में मोक्ष और मुनि-दीक्षा संभव नहीं" (`panchamKaalGuard.ts:33`). Stages 6 and 7 are marked impossible (`gunasthanas.ts:209, 237`), called the "strict Digambar view".
- **Sources [V]:**
  - Mokshapahuda 76: in Bharata in dusshama kaal, dharma-dhyana occurs for the sadhu established in the Self; one who does not accept this is ignorant. JainKosh also cites Rayanasara 60 and Tattvanushasana 82.
  - Tiloyapannatti 4/1521–1533: the last muni, Virangaja, and aryika, Sarvashri, live at the **end** of this era.
  - JainKosh, साधु: bhava-linga is possible in Pancham Kaal.
- **Correct part:** no moksha in this era.
- **Fix:** allow stages 6–7 in principle, and correct the guard text, `CLAUDE.md` and the doctrine checks. This currently denies the standing of living Digambar munis.

### 4.2 Other doctrinal errors

| Repo says | Source says | Severity |
|---|---|---|
| Darshanavaraniya shakes faith; remedy is samyak darshan | It obscures **perception**: nine prakritis, four of darshan and five of sleep (Sarvarthasiddhi 8/7). Faith belongs to **darshana-mohaniya** [V] | High |
| Health improves by "kshayopashama" of sata vedaniya | Kshayopashama applies to ghati karmas; vedaniya is aghati | High |
| Each gunasthana has one leshya; shukla only 11–14 | Krishna/neela/kapota 1–4; peeta/padma 1–7; shukla 1–13 (Shatkhandagama 1/1/137–139) [V] | High |
| Anantanubandhi only in stage 1 | Also in stage 2, sasadana [V] | Medium |
| Mohaniya always appears as krodha at the fallback stage | An artefact of the same fallback | High |
| Gunavrata and shikshavrata lists mixed; sallekhana absent | Texts give two or three lists. Choose one and cite it: Sarvarthasiddhi 7/21, Ratnakaranda 67, or Mahapurana 10/165–166 [V] | Medium |
| Leshya cited to Uttaradhyayana | A Svetambara canonical text. Cite Shatkhandagama | Medium |

### 4.3 Nakshatra and graha statements

| Repo says | Source says | Severity |
|---|---|---|
| "जैन ज्योतिष में वैदिक अग्नि देव नहीं" and similar notes, and `CLAUDE.md` rule 1 | Trilokasara 434–435 **does list** Agni, Prajapati, Soma, Rudra, Yama and others as adhipatis [V]. The right statement is "named as presiding devas, not objects of worship" | High |
| Rahu and Ketu are "छाया ग्रह, ज्योतिषी देव नहीं" (`grahas.ts:30, 92`) | They are jyotishi vimanas moving below the Moon and Sun (Trilokasara 340, TLP 7/201), among 88 grahas [V] | High |
| Mangal at 80 yojan, Shani at 800 (`grahas.ts`) | 897 and 900 yojan [V]. The app's own cosmology file is right | Medium |
| **Three different** graha→karma tables | None sourced. They contradict each other | High |
| Card credited to "भद्रबाहु संहिता" (`BirthChart.tsx:251`) | The book was never read, and its authorship and date are disputed [S] | High |
| Graha shubh/ashubh shown as the person's state | Fixed by planet, not taken from the chart | High |

### 4.4 Is prediction permitted at all?

Tiloyapannatti 4/1002–1016 describes eight nimittas, including sky signs that indicate happiness, sorrow, birth and death [V]. So jyotish as **indication** has a place. But Rayanasara 109 faults a muni who lives by jyotish or mantra, and Jnanarnava 4/52–55 lists jyotish knowledge among distracting pursuits [V]. The present framing, *nimitta and not cause*, is right. The outputs do not keep to it.

---

## 5. Predictions

### 5.1 The gunasthana leak — **Critical**

The screen says the stage is withheld. The prediction engine uses stage 1 anyway and prints:

- "गुणस्थान 1 में … **तिर्यंच-गति का बंध बना सकता है। यह पंचम काल की कठोर वास्तविकता है**"
- "अनंतानुबंधी कषाय … **व्रत लेना संभव नहीं**"

It tells a stranger they may be reborn as an animal and cannot take vows, from a birth time. **Fix:** remove the afterlife and character branches whenever the stage is unknown, and never infer gati for a person.

### 5.2 The seven domains

| Domain | Finding | Severity |
|---|---|---|
| Spiritual | Follows the invented dasha | High |
| Health | Wrong karma terms (§4.2); disease tied to a karma period | Critical |
| Wealth | "Favourable" only means Antaraya is not dasha lord | High |
| Family | Says some states will "दीर्घकाल तक कष्ट देगा" | High |
| Career | Same template; "progress" if two karmas are absent | High |
| Character | Assumes stage 1 | Critical |
| Afterlife | See §5.1 | Critical |

Most other branches are now conditionally worded, which is better, but a careful tone does not supply a basis. Text outside the gate's reach (dasha sadhana, family, tara guidance) still uses assurance or fear.

One tara-bala message tells people to postpone surgery ("शल्य-क्रिया … टालें", `navataraEngine.ts:28`, used by the muhurta screen). **Medical timing advice should be deleted.**

---

## 6. Remedies

### 6.1 Mantra, stotra and jaap

| Finding | Detail | Severity |
|---|---|---|
| **Wrong Bhaktamar verses** | `sadhana.ts:112–113, 262–263, 362–363`, rendered in `JaapSadhana.tsx:464–477`. "29" shows दुर्वारगाढतिमिर…; the real 29 is सिंहासने मणिमयूख…. "35" shows वक्रोचितैः कुचकरैः…; the real 35 is स्वर्गापवर्ग…. "9–11" shows तुभ्यं नमस्…, which is verse 26. Android has the same labels | Critical |
| Verse benefits | Benefits on many verses from 10 to 48 differ from the traditional headings on DigJainWiki. Verses 38–46, the eight-fears group, are misaligned | High |
| Tirthankara as giver | "पुत्र-प्रदायिने पार्श्वनाथाय" (`sadhana.ts:1267`), "भूमि-लाभ-प्रदायिने" (`:1303`). A vitaraga Jina does not grant sons or land | Critical |
| Mantras ending in स्वाहा | Bhagavati Aradhana (Vijayodaya 1739) classes these as **vidya**, not mantra [V]. No traditional source found for the app's strings | High |
| Riddhi mantras | The app's do not follow the traditional 48-riddhi sequence; a printed Digambar edition is needed | High |
| Uvasaggaharam as core remedy | Mainly a Svetambara recitation. One scholar reports a Digambar attribution to Manatunga [S]. Choose deliberately and label it | Medium |
| "करेमि भंते", "खमत खामणा" | Svetambara-style forms. Use a Digambar samayika path and "उत्तम क्षमा" | High |
| Rudraksha mala | No Digambar basis found [N]. Use cotton, sandal or sphatik | High |
| 108 explained as 1×2×4×27 | The textual basis is Tattvartha Sutra 6/8: 3 × 3 × 3 × 4 = 108 [V] | High |
| Namokar pada → karma; 9/21/27/40-day counts | Invented. The language label "अर्धमागधी" should be Shauraseni for the Shatkhandagama form | Medium |
| 12,500 jaap in "नवरात्रि" | Not a Digambar parva. Name Dashalakshan or Ashtahnika | High |

### 6.2 Attraction and tantra — **Critical**

Verse 20 is titled "वश्य-आकर्षण श्लोक" with a matching mantra. Jnanarnava 4/52–55 names वशीकरण, आकर्षण, स्तंभन and yakshini-mantra pursuits among practices of those who have lost both worlds [V]. The actual verse 20 praises the Jina's knowledge. **Remove all such uses.**

### 6.3 Puja, abhisheka and yantra

| Finding | Source | Severity |
|---|---|---|
| Honey in panchamrit (`sadhana.ts:178`, `SadhanaData.kt:91`) | Honey is prohibited even as medicine (Purushartha Siddhyupaya 69–70 and Sagara Dharmamrita 2/11). Abhisheka items in Sagara Dharmamrita 6/22 are water, sugarcane juice, ghee, milk and curd [V] | Critical |
| Panchamrit prescribed to everyone | Practice differs (Terapanth/Bisapanth). Offer prasuk jal as the default | Medium |
| Tirthankara per karma | Invented and inconsistent: Mohaniya gives Parshvanath in one place and Shantinath in another | High |
| "मोहक्षय", "कुल-रक्षा", "आरोग्य-सौंदर्य", "विघ्न-नाश" yantras | None appears in the JainKosh yantra list, which has कर्म दहन, ऋषि मंडल, कलिकुंड, णमोकार, दशलाक्षणिक and others [V] | High |
| Metal yantras with worldly benefits; tulsi/belpatra; gangajal | No Digambar basis found. River and tree sanctity is lokamudhata (Ratnakaranda 22) [V] | High |
| "च्यवन कल्याणक", 14 dreams | Digambar: **गर्भ कल्याणक** and **16 dreams** (Mahapurana 12/155–161) [V] | High |
| कुल-देव दर्शन, कुंडलिनी, पूर्वजों का आशीर्वाद | Borrowed from general or Hindu lore | High |
| "धर्मेंद्र-पद्मावती" | धरणेन्द्र-पद्मावती | Medium |

**Navagraha.** A Digambar *Navagraha-arishta-nivaraka vidhan* does exist. Search summaries connect Rahu–Neminatha, Mangal–Vasupujya and Shani–Munisuvrata, and also report some Digambars objecting to it as mithyatva [S]. The app ignores this tradition and uses its own mapping. Include it only from a printed vidhan, with the disagreement stated.

### 6.4 Safety — **Critical**

These appear when the verse is allotted to a person (`remedyEngine.ts:55–74`):

- A Bhaktamar 7 remedy for poison and snakebite: give mantra-water and tie a cloth on the bite.
- Remedies for cataract and retinal disease that put water on the eyes and have the patient fast.
- Fever, long illness, pregnancy and panic-attack remedies.
- Long fasting plans with no caution for diabetes, pregnancy, age or medication.

**Fix:** delete disease and poison claims. Every fast needs "शक्ति अनुसार, गुरु एवं चिकित्सक की सलाह से".

### 6.5 Tapasya, daily practice and tirth

| Finding | Severity |
|---|---|
| Ekadashi fasting is prescribed app-wide. Jain parva fasting is on **Ashtami and Chaturdashi** (proshadhopavasa; Ratnakaranda, quoted on JainKosh) [V] | High |
| Android's fasting ladder puts बेला (two consecutive fasts) **before** a single उपवास, and uses the Svetambara term अट्ठम | Critical |
| Samayika "28 मिनट". One muhurta is 48 minutes; Kartikeyanupreksha 354 speaks of six ghadi, three times [V] | High |
| Dashavaikalika recommended (`SadhanaDashboard.tsx:68`). It is in the Svetambara canon. Use Ratnakaranda, Dravyasangraha or Chhahdhala | High |
| "मांस-मदिरा का त्याग" as a temporary diet. For a shravak this is a permanent mulguna | High |
| The eleven pratimas are absent, though they are the actual ladder for a householder | Medium |
| Tirth: Shrut Panchami given as Bhadrapada Shukla 5. It is Jyeshtha Shukla 5 (general knowledge; JainKosh has no page) | High |
| "कुण्डलपुर (नैनागिरि)" merges two tirthas; the karma → tirth mapping and "मोक्ष-ऊर्जा में स्नान" are invented | High |

---

## 7. Calendar and festivals

| Finding | Evidence | Severity |
|---|---|---|
| Ashtahnika set to Chaitra, Ashadha, Kartika | Should be **Ashadha, Kartika, Phalguna** Shukla 8–15 (Vratavidhana Sangraha p. 36) [V]. Chaitra matches the Svetambara Navpad Oli | Critical |
| **Mahavir Jayanti hidden** | On 31 March 2026 and 10 April 2025, both Chaitra Shukla 13, the web calendar shows अष्टाह्निका [M] | Critical |
| Phalguna Ashtahnika missing | 26 February 2026 shows no festival [M] | High |
| Kshamavani missing | 26 and 27 September 2026 both blank [M]. The day is Ashvina Krishna 1 [S] | High |
| Mahavir Nirvana | 9 November 2026, Amavasya at sunrise, is blank [M]. TLP gives Kartika Krishna 14 at dawn; common practice is Amavasya dawn. Pick a stated rule | High |
| Upcoming vrats skip **Ashtami** and promote Ekadashi | `analysisSynthesizer.ts:399` [C] | Critical |
| Vrat dates use a fixed 6:00 sunrise | Ignores the user's location | Medium |
| Every Shukla 11 is called the nirvana day of "many Tirthankaras" | Invented | High |
| Maun Ekadashi, Gyan Panchami, Navpad Oli, Vardhaman Ayambil | Svetambara observances. Replace with Shrut Panchami, Ratnatraya, Solahkaran, Sugandh Dashami and Anant Chaturdashi | High |
| `ViseshPujas` dates | Conflict with the app's own table: Mahavira nirvana "Kartika Krishna 1", diksha "Kartika Krishna 13" | High |

---

## 8. Tirthankara data

Compared by script with JainKosh's table, which draws on Tiloyapannatti, Harivamshapurana and Mahapurana.

**Kalyanak dates.** Of 120, 119 could be compared. **89 match at least one source; 30 match none** [M].

| Event | Match | No source match |
|---|---|---|
| Garbha | 16/24 | 8 |
| Janma | 22/24 | 2 |
| Diksha | 18/24 | 6 |
| Kevalajnana | 19/24 | 5 |
| Nirvana | 14/23 | 9 (one is Mahavira's Amavasya convention) |

Examples (S = Shukla, K = Krishna):

| Tirthankara, event | App | Sources |
|---|---|---|
| Mahavira diksha | Chaitra S13 (his birth date) | Margashirsha K10 |
| Aranatha janma | Margashirsha S10 | Margashirsha S14 |
| Munisuvrata janma | Vaishakha K12 | Ashvina S12 or Magha K12 |
| Shantinatha kevalajnana | Margashirsha S11 | Pausha S10 or S11 |
| Naminatha nirvana | Vaishakha S14 | Vaishakha K14 |
| Vasupujya garbha | Ashadha K14 | Ashadha K6 |

All 30 are in Appendix A.

**Other fields**

| Field | Finding | Severity |
|---|---|---|
| Yaksha / yakshini | Mostly not the Digambar list; it resembles the Svetambara one. TLP 4/934–939 differs for most from #6 on; e.g. #8 Ajita/Manovega and #24 Guhyaka/Siddhayini, against the app's Vijaya/Bhrikuti and Matanga/Siddhayika | High |
| Lifespan #11–15 (web) | **100 times too small.** #11 has 84,000 years, not 84 lakh; same for #12–15. Android is correct | High |
| Mahavira's height | App 2 haath; source **7 haath** | High |
| Heights in metres | 500 dhanush shown as 1,500 m. At the app's own scale for Parshvanatha (9 haath = 4.1 m), it is about 900 m | Medium |
| Varna | Malli blue (source: golden); Suparshva golden (source: green) | High |
| Birth tithi | Web and Android disagree, e.g. Ajitanatha: Magha S8 on Android, S10 on web (source: S10). Where TLP and Mahapurana differ, web follows Mahapurana without saying so | Medium |

No web screen currently displays the kalyanak table, yakshas, lifespans or heights, so these are latent. Correct them before use.

**Six aras** (`aras.ts`, against TLP ch. 4) [V]: heights in the first three are 3, 2 and 1 kos (6,000 / 4,000 / 2,000 dhanush), but the app has 6, 4 and 2. Maximum age in the fifth is 120, not 125. The fourth descends to 120 years, not 1 lakh purva. Severity: Medium.

---

## 9. Android

Web fixes were not ported. Anyone using the phone app sees the older version.

| Finding | Location | Severity |
|---|---|---|
| Karma percentages, on screen and in the PDF | `KarmaAshtadal.kt:92`, `KundaliResultScreen.kt:535`, `PdfGenerator.kt:357` | Critical |
| Personal afterlife predictions, e.g. "अगले जन्म में मोक्ष-पथ के समीप होंगे" | `PredictionEngine.kt` ~242–254 | Critical |
| Health and wealth assurances: "स्वास्थ्य अनुकूल रहेगा" | `PredictionEngine.kt` | Critical |
| **8 of 24 birth nakshatras** differ from TLP: #3, 5, 10, 13, 15, 17, 18, 19 | `TirthankaraData.kt` | High |
| **Month taken from the Sun's tropical sign** | `CalendarEngine.kt:50`. Differs from web on **303 of 1,095 days (27.7%)** [M] | Critical |
| Dashalakshan shown 24–28 August 2026, wrongly, besides September | Same cause [M] | Critical |
| Kshamavani can never appear | Tithi is capped at 14, but the rule needs 15 | High |
| Couple compatibility score out of 100, using karma dasha and gunasthana gap | `KarmaMilanScreen.kt:188`. Weights invented; it ranks people spiritually | Critical |
| Wrong Bhaktamar labels, honey, rudraksha | `SadhanaData.kt` | As in §6 |

---

## 10. Corrections to what I told you earlier

1. **Bhaktamar.** I said every verse line had been replaced and verse 29 corrected. That was true of one table only. A second table, the one shown in the Jaap tab, still has the wrong text, and the check never looked at it.
2. **Afterlife claim.** I reported it removed from the web app. The default stage of 1 kept it alive.
3. **"All checks validated."** The gates passed, but they test internal consistency and wording. They do not prove the content is Digambar.
4. **Pancham Kaal rule.** The gates *enforce* a limit of stage 5, so they were protecting an error.

---

## 11. What a grounded Digambar kundali could contain

**State as fact:** birth panchang, nakshatra, rashi, lagna, graha positions; which Tirthankaras were born under that nakshatra, with the verse; correct parva and kalyanak dates for the user's location.

**State as teaching, not as a reading of the person:** the eight karmas, the gunasthanas, the leshyas, and what this era allows.

**Personalise only from what the person says.** Tattvartha Sutra chapter 6 links karma to **conduct**, so a short self-reflection can do honestly what the dasha pretends to do:

| Karma | Conduct that binds it | Practice that addresses that conduct (applied suggestion) |
|---|---|---|
| Gyanavaraniya, Darshanavaraniya | Malice, concealment, envy, obstruction or disrespect toward knowledge (6/10) [V] | Svadhyaya, respect for shastra, teaching others |
| Asata vedaniya | Causing grief, pain, lament or killing (6/11) [V] | Ahimsa, compassion |
| Sata vedaniya (bound by) | Compassion, dana, restraint, forgiveness, contentment (6/12) [V] | These same qualities |
| Darshana-mohaniya | Slander of kevali, shruta, sangha, dharma, deva (6/13) [V] | Study of the tattvas, true devotion |
| Antaraya | Obstructing others (6/27) [V] | Dana, helping others' good work |

The causes for charitra-mohaniya, ayu, naam and gotra are in 6/14–26; I have not yet verified the wording.

**Prescribe from the householder's own code:** the six daily duties, devapuja, gurupasti, svadhyaya, samyama, tapa and dana (Padmanandi Panchavimshatika 6/7) [V]; mulgunas; anuvratas; the eleven pratimas. Tapa causes samvara and nirjara (Tattvartha Sutra 9/3) [V]. This is a better remedy section than anything now in the app, and it has verse support.

---

## 12. Fix plan, in order

1. **Remove harm:** disease and poison remedies, honey, attraction mantras, the afterlife and "cannot take vows" text, Android percentages and compatibility score, the fasting order.
2. **Correct plain errors:** Bhaktamar labels, Ashtahnika months, Mahavir Jayanti, Ashtami, Kshamavani, Android month and nakshatras, lifespans, Svetambara terms, the 108 derivation.
3. **Correct doctrine:** munis in Pancham Kaal, darshanavaraniya, leshya, Rahu/Ketu, nakshatra adhipatis. This includes `CLAUDE.md` and the gates that enforce the errors.
4. **Retire the invented layer:** karma dasha, priority score, zodiac projection, and all karma → Tirthankara / yantra / tirth mappings.
5. **Rebuild remedies** on §11, with a verse for each.
6. **Change the gates:** every doctrinal claim needs a text, verse number and quoted line. Internal specifications stop counting as sources.
7. **Read the books:** OCR *Bharatiya Jyotish*, Tiloyapannatti and one printed Digambar puja-path collection, then have a Digambar pandit or muni review the result.

Items 1 and 2 need no doctrinal decision from you. These do:

- **A. Karma dasha:** remove it (recommended), or keep it as a labelled, non-predictive reflection.
- **B. Practice line:** jal abhisheka by default with panchamrit as an option (recommended), or panchamrit by default.
- **C. Navagraha vidhan:** leave out (recommended until a printed source is read), or include with the disagreement stated.

---

## Appendix A. The 30 kalyanak dates matching no source

**Resolved 27 December:** 26 replaced. Four stay, because the Hastinapur calendar (EOJ-2024) observes them: Vimalanatha moksha, Munisuvrata janma and kevalajnana, Mahavira moksha.

S = Shukla, K = Krishna, K30 = Amavasya. The JainKosh table may contain its own slips, so check a printed edition before changing the data.

| # | Tirthankara | Event | App | Sources |
|---|---|---|---|---|
| 2 | Ajitnath | Garbha | Jyeshtha S15 | Jyeshtha K30 |
| 2 | Ajitnath | Diksha | Magha S10 | Magha S9 |
| 4 | Abhinandananatha | Nirvana | Vaishakha S8 | Vaishakha S6 / Vaishakha S7 |
| 5 | Sumatinatha | Garbha | Bhadrapada S2 | Shravana S2 |
| 5 | Sumatinatha | Kevalajnana | Chaitra S15 | Chaitra S10 / Chaitra S11 / Pausha S15 |
| 5 | Sumatinatha | Diksha | Vaishakha S12 | Vaishakha S9 |
| 6 | Padmaprabhu | Diksha | Kartika S13 | Kartika K13 |
| 7 | Suparshvanatha | Nirvana | Phalguna K7 | Phalguna K6 / Phalguna S7 |
| 8 | Chandraprabhu | Garbha | Chaitra S5 | Chaitra K5 |
| 8 | Chandraprabhu | Nirvana | Phalguna K7 | Bhadrapada S7 / Phalguna S7 |
| 10 | Shitalanatha | Garbha | Vaishakha K8 | Chaitra K8 |
| 10 | Shitalanatha | Diksha | Magha K12 | Margashirsha K12 |
| 11 | Shreyansanatha | Kevalajnana | Magha K14 | Magha K30 |
| 12 | Vasupujya | Garbha | Ashadha K14 | Ashadha K6 |
| 13 | Vimalanatha | Nirvana | Ashadha K8 | Ashadha S8 / Chaitra K30 |
| 15 | Dharmanatha | Garbha | Vaishakha S7 | Vaishakha S13 |
| 15 | Dharmanatha | Nirvana | Jyeshtha S14 | Jyeshtha K14 / Jyeshtha S4 |
| 16 | Shantinatha | Kevalajnana | Margashirsha S11 | Pausha S10 / Pausha S11 |
| 18 | Aranatha | Garbha | Chaitra S3 | Phalguna K3 |
| 18 | Aranatha | Janma | Margashirsha S10 | Margashirsha S14 |
| 19 | Mallinatha | Kevalajnana | Pausha S2 | Margashirsha S11 / Phalguna K12 |
| 19 | Mallinatha | Nirvana | Phalguna K12 | Phalguna K5 / Phalguna S7 |
| 20 | Munisuvrata | Garbha | Ashvina K2 | Shravana K2 |
| 20 | Munisuvrata | Janma | Vaishakha K12 | Ashvina S12 / Magha K12 |
| 20 | Munisuvrata | Kevalajnana | Vaishakha K9 | Chaitra K10 / Margashirsha S5 / Phalguna K6 |
| 20 | Munisuvrata | Nirvana | Phalguna K14 | Magha S13 / Phalguna K12 |
| 20 | Munisuvrata | Diksha | Vaishakha K12 | Shravana S7 / Vaishakha K9 / Vaishakha K10 |
| 21 | Naminatha | Nirvana | Vaishakha S14 | Vaishakha K14 |
| 24 | Mahavira | Nirvana | Kartika K30 | Kartika K14 |
| 24 | Mahavira | Diksha | Chaitra S13 | Margashirsha K10 |

Mahavira's nirvana on Amavasya is the common convention, not an error. Anantanatha's nirvana could not be compared, because the source cell is blank.

## Appendix B. Main sources

JainKosh pages (each quotes the verses cited above):
[काल](https://www.jainkosh.org/wiki/काल) ·
[तीर्थंकर](https://www.jainkosh.org/wiki/तीर्थंकर) ·
[धर्मध्यान](https://www.jainkosh.org/wiki/धर्मध्यान) ·
[साधु](https://www.jainkosh.org/wiki/साधु) ·
[कल्की](https://www.jainkosh.org/wiki/कल्की) ·
[आयु](https://www.jainkosh.org/wiki/आयु) ·
[स्थिति](https://www.jainkosh.org/wiki/स्थिति) ·
[उदय](https://www.jainkosh.org/wiki/उदय) ·
[लेश्या](https://www.jainkosh.org/wiki/लेश्या) ·
[दर्शनावरण](https://www.jainkosh.org/wiki/दर्शनावरण) ·
[ज्ञानावरण](https://www.jainkosh.org/wiki/ज्ञानावरण) ·
[नक्षत्र](https://www.jainkosh.org/wiki/नक्षत्र) ·
[ग्रह](https://www.jainkosh.org/wiki/ग्रह) ·
[ज्योतिष लोक](https://www.jainkosh.org/wiki/ज्योतिष_लोक) ·
[मंत्र](https://www.jainkosh.org/wiki/मंत्र) ·
[यंत्र](https://www.jainkosh.org/wiki/यंत्र) ·
[पूजा](https://www.jainkosh.org/wiki/पूजा) ·
[मधु](https://www.jainkosh.org/wiki/मधु) ·
[अष्टाह्निक व्रत](https://www.jainkosh.org/wiki/अष्टाह्निक_व्रत) ·
[अधिकरण](https://www.jainkosh.org/wiki/अधिकरण) ·
[श्रावक](https://www.jainkosh.org/wiki/श्रावक)

Others: [DigJainWiki](https://digjainwiki.org/) (Bhaktamar) ·
[Kshamavani](https://en.wikipedia.org/wiki/Kshamavani) ·
[Uvasaggaharam Stotra](https://en.wikipedia.org/wiki/Uvasaggaharam_Stotra) and [Jambu Jyoti p. 149](https://jainqq.org/pagetext/Jambu_Jyoti/006503/149) (search summaries only) ·
[Navagraha vidhan](https://forum.jinswara.com/t/navgrah-arishtnivarak-vidhan/10749) (search summary only; page not reachable) ·
[Varahamihira and Bhadrabahu](https://jainqq.org/booktext/Varahamihira_and_Bhadrabahu/250361) (search summary only)
