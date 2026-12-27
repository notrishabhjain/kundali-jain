// Hindi -> English, for the app's own text. en.json is the one dictionary; the
// Android app gets the same entries through scripts/gen-android-doctrine.ts.
// "~" means sacred text, which is written in Latin letters and not translated.
import dictionary from './en.json';

export const EN: Record<string, string> = dictionary;
