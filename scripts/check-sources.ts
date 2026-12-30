// Every heading and labelled value the user reads must carry a source icon, every
// icon must open onto at least one real link, and the Vedic comparison must quote
// only chapters that were read. Add --live to open every address.
import { existsSync, readFileSync } from 'node:fs';
import { FIELD_DERIVATIONS } from '../src/data/fieldDerivations';
import { BASIS, DERIVATION_LINKS, FIELD_SOURCES, MILAN_SOURCE } from '../src/data/fieldSources';
import { bj, bjPages, dashaPage, grahaInBhavaPage, karmaPage, kshetraPages, pd, type SourceLink } from '../src/data/sources';
import { GRAHA_IN_BHAVA, GRAHA_KEYS, type Bi } from '../src/data/jyotishReadings';
import { PD_FRIENDS, PD_GRAHA_IN_BHAVA, PD_KARAKA, PD_LAGNA_SIGN, PD_PERIOD } from '../src/data/vedicReadings';
import { getReading, readingInput } from '../src/lib/reading';
import { compareChart } from '../src/lib/vedicEngine';
import { PLACES, POINTS_OF } from '../src/lib/ashtakavarga';
import { SEVEN } from '../src/lib/strength';
import { generateUserProfile } from '../src/lib/engineFacade';

const HI = /[\u0900-\u097F]/;
const fail = new Set<string>();
let n = 0;
const ok = (good: unknown, what: string) => { n++; if (!good) fail.add(what); };
const pair = (x: Bi, where: string) => {
  ok(HI.test(x.hi) || /^[^a-z]*$/i.test(x.hi), `${where}: no Hindi in "${x.hi}"`);
  ok(x.en && !HI.test(x.en), `${where}: English missing or in Devanagari: "${x.en}"`);
};
const HOSTS = ['jainqq.org', 'www.wisdomlib.org', 'www.jainkosh.org', 'github.com', 'www.atmadharma.com', 'encyclopediaofjainism.com', 'nikkyjain.github.io'];
const urls = new Set<string>();
const link = (l: SourceLink, where: string) => {
  pair(l.title, where); pair(l.where, where);
  const u = new URL(l.url);
  ok(u.protocol === 'https:' && HOSTS.includes(u.host), `${where}: unknown address ${l.url}`);
  const local = u.pathname.split('/blob/main/')[1];
  if (local) ok(existsSync(decodeURIComponent(local)), `${where}: ${local} is not in the repository`);
  else urls.add(l.url);
};

// 1. Every icon has something behind it.
for (const [k, s] of Object.entries(FIELD_SOURCES) as [string, (typeof FIELD_SOURCES)[keyof typeof FIELD_SOURCES] & { own?: Bi }][]) {
  pair(s.label, k); pair(s.how, k);
  if (s.own) pair(s.own, k);
  ok(s.basis in BASIS, `${k}: basis`);
  ok(s.links.length > 0, `${k}: no link`);
  if (s.basis === 'sankalita') ok(s.own, `${k}: does not say what is the app's own`);
  s.links.forEach((l) => link(l, k));
  ok(!['agama', 'grantha'].includes(s.basis) || s.links.some((l) => l.kind !== 'code'), `${k}: says it is from a text but links only to code`);
}
MILAN_SOURCE.links.forEach((l) => link(l, 'milan'));
[MILAN_SOURCE.label, MILAN_SOURCE.how, MILAN_SOURCE.own!].forEach((x) => pair(x, 'milan'));
for (const f of ['JaapCounterScreen', 'MantraListScreen', 'MeditationTimerScreen', 'AnushthaanScreen', 'KarmaMilanScreen'])
  ok(/ScreenBar\([^)]*sources = "\w+"/.test(readFileSync(`android/app/src/main/java/com/jainkundali/app/ui/screens/${f}.kt`, 'utf8')), `${f}: no source icon`);
for (const k of Object.keys(FIELD_DERIVATIONS)) ok(DERIVATION_LINKS[k]?.length, `${k}: no link`);
for (const [k, list] of Object.entries(DERIVATION_LINKS)) { ok(k in FIELD_DERIVATIONS, `${k}: no such field`); list.forEach((l) => link(l, k)); }
bjPages.forEach((p) => link(bj(p), `BJ ${p}`));
for (const g of GRAHA_KEYS) for (let i = 0; i < 12; i++) { link(bj(grahaInBhavaPage(g, i + 1)), `${g} house ${i + 1}`); link(bj(dashaPage(g, i)), `${g} rashi ${i}`); }
['Gyanavaraniya', 'Darshanavaraniya', 'Vedaniya', 'Mohaniya', 'Ayushya', 'Naam', 'Gotra', 'Antaraya'].forEach((k) => link(karmaPage(k), k));
['pawapuri', 'girnar', 'hastinapur'].forEach((k) => { ok(kshetraPages(k).length, k); kshetraPages(k).forEach((l) => link(l, k)); });

// 2. The Vedic texts are complete and keep to the limits the Jain side keeps.
const BANNED = /death|die[sd]?\b|disease|illness|lifespan|longev|gem\b|gemstone|ruby|pearl|मृत्यु|रोग|दीर्घायु|अल्पायु|रत्न/i;
for (const g of GRAHA_KEYS) {
  ok(PD_GRAHA_IN_BHAVA[g].length === 12 && GRAHA_IN_BHAVA[g].length === 12, `${g}: twelve houses`);
  for (const r of [...PD_GRAHA_IN_BHAVA[g], PD_PERIOD[g]]) for (const x of [r.plus, r.minus]) if (x) { pair(x, `PD ${g}`); ok(!BANNED.test(x.hi + x.en), `PD ${g}: "${x.en}"`); }
}
const blank = GRAHA_KEYS.flatMap((g) => PD_GRAHA_IN_BHAVA[g].map((r, i) => (r.plus || r.minus ? '' : `${g}${i + 1}`))).filter(Boolean).join();
ok(blank === 'Chandra8', `houses without a Vedic statement: ${blank}`);
ok(PD_LAGNA_SIGN.length === 12 && PD_KARAKA.length === 12 && Object.keys(PD_FRIENDS).length === 7, 'Vedic tables complete');

// Ashtakavarga against the book's own summary: how many points each giver spreads
// over the twelve houses counted from itself. Source: PD-VSS 24.34-35
const SUMMARY: Record<string, string> = {
  Surya: '3 3 3 3 2 3 4 5 3 5 7 2', Chandra: '2 3 5 2 2 5 2 2 2 3 7 1', Mangal: '4 5 3 5 2 3 4 4 4 6 7 2', Budha: '3 1 5 2 6 6 1 2 5 5 7 3',
  Guru: '2 2 1 2 3 4 2 4 2 4 7 3', Shukra: '2 3 3 3 4 4 2 3 4 3 6 3', Shani: '3 2 4 4 4 3 3 4 4 4 6 1', lagna: '5 3 5 5 2 6 1 2 2 6 7 1',
};
for (const [from, row] of Object.entries(SUMMARY)) {
  const got = Array.from({ length: 12 }, (_, i) => SEVEN.filter((g) => PLACES[g][from as 'lagna'].split(' ').includes(String(i + 1))).length).join(' ');
  ok(got === row, `ashtakavarga from ${from}: ${got}, the book has ${row}`);
}

// 3. The comparison itself, over many births.
const births = Array.from({ length: 150 }, (_, i) => ({
  dob: new Date(Date.UTC(1948, 0, 5 + i * 181)).toISOString().slice(0, 10), time: `${String((i * 5) % 24).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}`,
  lat: String(9 + (i % 23)), lng: String(70 + (i % 22)),
}));
const seen = { same: 0, partly: 0, different: 0, none: 0 };
const formed = new Set<string>();
for (const x of births) {
  const profile = generateUserProfile({ fullName: 'Test', place: 'City', gender: 'Male', ...x } as never);
  const reading = getReading(profile, new Date(Date.UTC(2026, 11, 29)))!;
  const c = compareChart(readingInput(profile.grahaChart!, x.dob), reading);
  ok(c.sameFriendship, 'the two friendship tables should agree');
  ok(c.grahas.length === 9 && c.areas.length === 12 && c.yogas.length === 13, `${x.dob}: rows missing`);
  c.areas.forEach((a) => {
    seen[a.match]++;
    ok(a.jain === reading.houses[a.house - 1].verdict, `${x.dob} house ${a.house}: Jain verdict differs from the reading`);
    ok(a.vedic.score === a.vedic.reasons.reduce((t, r) => t + (r.good ? 1 : -1), 0), `${x.dob} house ${a.house}: score`);
    a.vedic.reasons.forEach((r) => { pair(r.text, 'Vedic reason'); const [ch, v] = r.verse.split(/\.(.*)/s); link(pd(Number(ch), v), 'Vedic reason'); });
  });
  // Ashtakavarga: each graha gives its fixed total, wherever the grahas stand.
  SEVEN.forEach((g) => ok(c.ashtaka.points[g].reduce((t, n) => t + n, 0) === POINTS_OF[g] && Math.max(...c.ashtaka.points[g]) <= 8, `${x.dob}: ashtakavarga of ${g}`));
  ok(c.ashtaka.sum.reduce((t, n) => t + n, 0) === 337, `${x.dob}: ashtakavarga does not add to 337`);
  [c.maha, c.antar].forEach((p) => [...p.helps, ...p.harms].forEach((n) => pair(n, 'period area')));
  c.yogas.forEach((y) => { pair(y.name, 'yoga'); pair(y.rule, 'yoga'); pair(y.result, 'yoga'); if (y.page) link(bj(y.page), 'yoga'); link(pd(6, y.verse), 'yoga'); if (y.vedic) formed.add(y.name.en); });
  // Exactly one of the four Moon yogas holds, always.
  ok(c.yogas.filter((y) => ['Sunapha', 'Anapha', 'Durudhara', 'Kemadruma'].includes(y.name.en) && y.vedic).length === 1, `${x.dob}: Moon yogas`);
  reading.houses.forEach((h) => { h.reasons.forEach((r) => ok(bjPages.includes(r.page), `reason page ${r.page}`)); if (h.boundaryNote) pair(h.boundaryNote, 'boundary note'); });
}
ok(seen.same && seen.partly && seen.different, `the comparison never finds one of its answers: ${JSON.stringify(seen)}`);
ok(formed.size >= 9, `only ${formed.size} yogas ever form`);

// 4. Every heading and labelled value on every screen carries an icon.
async function screens() {
  (globalThis as Record<string, unknown>).localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  const React = (await import('react')).default;
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { KundaliProvider } = await import('../src/context/KundaliContext');
  const names = ['Overview', 'LifeReadings', 'VedicComparison', 'VartamanTab', 'BirthChart', 'KarmaProfile', 'RemedyTab', 'DharmaMarg', 'VratCalendar', 'PrintReport',
    'TirthaYatra', 'MuhurtaCalculator', 'SadhanaDashboard', 'JaapSadhana', 'YantraSadhana', 'ViseshPujas', 'TantraSadhana', 'FullPrintableReport'];
  let icons = 0;
  for (const x of births.slice(0, 4)) {
    const profile = generateUserProfile({ fullName: 'Test', place: 'City', gender: 'Male', ...x } as never);
    for (const name of names) {
      const View = (await import(`../src/components/${name}.tsx`)).default;
      const html = renderToStaticMarkup(React.createElement(KundaliProvider, null, React.createElement(View, { profile })));
      for (const [whole, tag, attrs] of html.matchAll(/<(h[1-6]|dt)\b([^>]*)>[\s\S]*?<\/\1>/g)) {
        // data-part-of marks a cover, a status line, or a heading inside a button whose section already has its icon.
        const part = attrs.match(/data-part-of="([^"]*)"/)?.[1];
        if (part && part in FIELD_SOURCES) ok(html.includes(`data-source="${part}"`), `${name}: <${tag}> leans on ${part}, which has no icon on this screen`);
        ok(whole.includes('data-source=') || part, `${name}: <${tag}> without a source: "${whole.replace(/<[^>]*>/g, '').slice(0, 60)}"`);
      }
      icons += html.split('data-source=').length - 1;
      ok(html.includes('data-source='), `${name}: no source icon at all`);
      ok(!/<button[^>]*>(?:(?!<\/button>)[\s\S])*<button/.test(html), `${name}: an icon inside another button`);
    }
  }
  return icons;
}

async function live() {
  const bad: string[] = [];
  await Promise.all([...urls].map(async (u, i) => {
    await new Promise((r) => setTimeout(r, i * 120));
    const code = await fetch(u, { headers: { 'User-Agent': 'link-check' } }).then((r) => r.status, () => 0);
    if (code !== 200) bad.push(`${code} ${decodeURIComponent(u)}`);
  }));
  console.log(`live: ${urls.size - bad.length} of ${urls.size} addresses open${bad.length ? `\n${bad.join('\n')}` : ''}`);
}

const icons = await screens();
const manifest = readFileSync('references/sources.md', 'utf8');
ok(manifest.includes('PD-VSS'), 'PD-VSS is not in references/sources.md');
if (process.argv.includes('--live')) await live();
if (fail.size) { console.error(`check-sources: ${fail.size} problem(s)\n${[...fail].slice(0, 80).join('\n')}`); process.exit(1); }
console.log(`check-sources: ok. ${n} checks, ${icons} icons, ${urls.size} addresses. Areas over ${births.length} births: ${JSON.stringify(seen)}`);
