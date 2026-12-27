import type { Bi } from '../data/jyotishReadings';
import { EN } from './en';
import { createTranslator, toAscii, type Lang } from './translate';

export type { Lang } from './translate';

const KEY = 'jain_kundali_lang';
const stored = (): Lang => {
  try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'hi'; } catch { return 'hi'; }
};

let lang: Lang = typeof localStorage === 'undefined' ? 'hi' : stored();
const translator = createTranslator(EN);
/** Read by scripts/check-english.cjs. */
if (typeof window !== 'undefined') (window as unknown as { __i18nMissing: Set<string> }).__i18nMissing = translator.missing;

export const getLang = (): Lang => lang;
export function setLang(next: Lang): void {
  lang = next;
  try { localStorage.setItem(KEY, next); } catch { /* private mode: the choice lasts for the visit */ }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next;
    document.title = t('दिगम्बर जैन कुण्डली');
  }
}
/** Text in the chosen language, with one set of digits. JSX text goes through this by itself. */
export const t = (s: string): string => (lang === 'en' ? translator.translate(s) : toAscii(s));
/** A pair written in both languages. */
export const tb = (b: Bi): string => toAscii(b[lang]);

const MONTHS: Record<Lang, string[]> = {
  hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितम्बर', 'अक्टूबर', 'नवम्बर', 'दिसम्बर'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};
/** "2027-09-11" as "11 सितम्बर 2027" / "11 Sep 2027". */
export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[lang][m - 1]} ${y}`;
}
export const fmtMonth = (iso: string): string => fmtDate(iso).split(' ').slice(1).join(' ');
