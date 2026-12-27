import type { BirthFormData } from './analysisSynthesizer';

/**
 * What the Android app offers these screens when it shows them. In a browser
 * there is no such object and every caller falls back.
 * The other side is ui/web/KundaliWeb.kt.
 */
interface NativeApp {
  /** Birth details of a profile picked in the app, once; '' when there is none. */
  takeProfile(): string;
  saveProfile(formJson: string): void;
  setLang(lang: string): void;
  isDark(): boolean;
  openTools(): void;
  /** The report in pieces, `first` starting a new file; then savePdf closes it. */
  pdfPart(base64: string, first: boolean): void;
  savePdf(name: string): void;
}

export const native: NativeApp | undefined =
  typeof window === 'undefined' ? undefined : (window as unknown as { JainNative?: NativeApp }).JainNative;

export function takeNativeProfile(): BirthFormData | null {
  try {
    const json = native?.takeProfile();
    return json ? (JSON.parse(json) as BirthFormData) : null;
  } catch {
    return null;
  }
}

/** Hands a finished PDF to the app. One call with all of it (16 to 21 MB) can exceed what the bridge carries. */
export function saveNativePdf(app: NativeApp, name: string, base64: string): void {
  const PIECE = 1 << 20; // a multiple of 4, so each piece decodes by itself
  for (let i = 0; i < base64.length; i += PIECE) app.pdfPart(base64.slice(i, i + PIECE), i === 0);
  app.savePdf(name);
}
