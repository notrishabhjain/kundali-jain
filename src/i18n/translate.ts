// Hindi is the source language. English comes from one dictionary (en.ts), which
// the Android app reads too, so the two never drift apart.
//
// Lookup order for a Hindi string:
//   1. the exact string
//   2. the same string with its numbers taken out: "# वर्ष शेष" -> "# years left"
//   3. a pattern with named gaps: "{0} कर्म" -> "{0} karma", gaps translated too
//   4. its sentences and clauses, each on its own
// What still has no English is reported to `missing`, which check-english reads.
// The Kotlin twin is android/.../domain/i18n/Translator.kt; keep them in step.
export type Lang = 'hi' | 'en';

const DEVANAGARI = /[\u0900-\u097F]/;
const DIGITS = '०१२३४५६७८९';
export const toAscii = (s: string) => s.replace(/[०-९]/g, (d) => String(DIGITS.indexOf(d)));

const NUM = /[0-9०-९]+(?:[.,][0-9०-९]+)*/g;
const squash = (s: string) => s.replace(/\s+/g, ' ').trim();

const VOWEL: Record<string, string> = { अ: 'a', आ: 'ā', इ: 'i', ई: 'ī', उ: 'u', ऊ: 'ū', ऋ: 'ri', ए: 'e', ऐ: 'ai', ओ: 'o', औ: 'au', ऑ: 'o' };
const SIGN: Record<string, string> = { 'ा': 'ā', 'ि': 'i', 'ी': 'ī', 'ु': 'u', 'ू': 'ū', 'ृ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ॉ': 'o', 'ॅ': 'e' };
const CONS: Record<string, string> = {
  क: 'k', ख: 'kh', ग: 'g', घ: 'gh', ङ: 'n', च: 'ch', छ: 'chh', ज: 'j', झ: 'jh', ञ: 'n', ट: 't', ठ: 'th', ड: 'd', ढ: 'dh', ण: 'n',
  त: 't', थ: 'th', द: 'd', ध: 'dh', न: 'n', प: 'p', फ: 'ph', ब: 'b', भ: 'bh', म: 'm', य: 'y', र: 'r', ल: 'l', व: 'v', श: 'sh', ष: 'sh', स: 's', ह: 'h', ळ: 'l',
};

/** Reading aid for sacred text, which is shown as recited and never translated. */
export function romanise(s: string): string {
  const src = s.normalize('NFC').replace(/ड़/g, 'ड').replace(/ढ़/g, 'ढ').replace(/़/g, '');
  let out = '';
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    const next = src[i + 1];
    if (CONS[c]) {
      out += CONS[c];
      if (next && SIGN[next]) { out += SIGN[next]; i++; }
      else if (next === '्') i++;
      else if (next && (/[\u0915-\u0939\u0902\u0903\u0901]/.test(next) || !/[\s,.।॥!?)\-–—]/.test(next))) out += 'a';
      else out += 'a';
    } else if (VOWEL[c]) out += VOWEL[c];
    else if (c === 'ं') out += /[\u0915-\u0928]/.test(next ?? '') ? 'n' : 'm';
    else if (c === 'ँ') out += 'n';
    else if (c === 'ः') out += 'h';
    else if (c === 'ॐ') out += 'Om';
    else if (c === 'ऽ') out += "'";
    else if (c === '।' || c === '॥') out += '|';
    else if (DIGITS.includes(c)) out += DIGITS.indexOf(c);
    else if (!DEVANAGARI.test(c)) out += c;
  }
  return out;
}

export interface Translator {
  translate(s: string): string;
  /** Strings that ended with Devanagari still in them. */
  missing: Set<string>;
}

/** @param entries "hindi" -> "english"; "~" as the English means romanise. */
export function createTranslator(entries: Record<string, string>): Translator {
  const exact = new Map<string, string>();
  const patterns: { lits: string[]; en: string }[] = [];
  for (const [hi, en] of Object.entries(entries)) {
    const key = squash(hi);
    if (/\{\d\}/.test(key)) patterns.push({ lits: key.split(/\{\d\}/), en });
    else exact.set(key, en);
  }
  // The most specific pattern first.
  const weight = (p: { lits: string[] }) => p.lits.join('').length;
  patterns.sort((a, z) => weight(z) - weight(a));
  const missing = new Set<string>();
  const cache = new Map<string, string>();

  const whole = (key: string, depth: number): string | null => {
    const hit = exact.get(key);
    if (hit !== undefined) return hit === '~' ? romanise(key) : hit;
    const nums = key.match(NUM);
    if (nums) {
      const t = exact.get(key.replace(NUM, '#'));
      if (t !== undefined) {
        let k = 0;
        return t.replace(/#/g, () => toAscii(nums[k++] ?? ''));
      }
    }
    if (depth < 4) {
      for (const { lits, en } of patterns) {
        if (!key.startsWith(lits[0]) || !key.endsWith(lits[lits.length - 1])) continue;
        const parts = gaps(key, lits, 1, lits[0].length, depth);
        if (parts && en === '~') return romanise(key);
        if (parts) return en.replace(/\{(\d)\}/g, (_, d) => parts[Number(d)]);
      }
    }
    return null;
  };

  // Tries every way the gaps can fall, since a gap may hold the next literal too.
  const gaps = (key: string, lits: string[], i: number, from: number, depth: number): string[] | null => {
    const lit = lits[i];
    const last = i === lits.length - 1;
    const first = last ? key.length - lit.length : lit ? key.indexOf(lit, from + 1) : from + 1;
    for (let at = first; (last ? at >= from : at > from) && at <= key.length; at = lit ? key.indexOf(lit, at + 1) : at + 1) {
      const rest = last ? [] : gaps(key, lits, i + 1, at + lit.length, depth);
      if (rest) {
        const gap = run(key.slice(from, at), depth + 1);
        if (gap !== null) return [gap, ...rest];
      }
      if (last) break;
    }
    return null;
  };

  // "पौष कृष्ण ११ (एकादशी)": names and numbers only, each with its own entry.
  const words = (key: string): string | null => {
    let ok = true;
    const out = key.replace(/[\u0900-\u0963\u0970-\u097F]+/g, (w) => {
      const e = exact.get(w);
      if (e === undefined || e === '~') ok = false;
      return e ?? w;
    });
    return ok ? toAscii(out) : null;
  };

  // Sentence ends first, then ever smaller clause marks.
  const SPLITS = [/(\n\s*)/, /^(\s*(?:[0-9०-९]+\.|[—–])\s+)/, /([।\n]\s*)/, /(\s*[;•|]\s*)/, /(\s+[—–+→]\s+)/, /(:(?:\s+|$))/, /([()“”"'?!]+)/, /(,\s+)/, /(\s*\/\s*)/];
  function run(raw: string, depth: number): string | null {
    const lead = raw.match(/^\s*/)![0];
    const tail = raw.length > lead.length ? raw.match(/\s*$/)![0] : '';
    const key = squash(raw);
    if (!key || !DEVANAGARI.test(key)) return raw;
    if (/^[0-9०-९.,:%\s/-]+$/.test(key)) return lead + toAscii(key) + tail;
    const hit = whole(key, depth);
    if (hit !== null) return lead + hit + tail;
    const named = words(key);
    if (named !== null) return lead + named + tail;
    for (const split of SPLITS) {
      const parts = raw.split(split);
      if (parts.length < 3) continue;
      const done = parts.map((x, i) => (i % 2 ? toAscii(x.replace('।', '.')) : run(x, depth)));
      if (done.every((x) => x !== null)) return done.join('');
    }
    return null;
  }

  return {
    missing,
    translate(s: string): string {
      if (!DEVANAGARI.test(s)) return s;
      const c = cache.get(s);
      if (c !== undefined) return c;
      const t = run(s, 0);
      if (t === null) missing.add(squash(s));
      const out = t ?? s;
      cache.set(s, out);
      return out;
    },
  };
}
