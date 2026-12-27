import type { BirthFormData } from './analysisSynthesizer';

/**
 * What the Android app offers these screens when it shows them. In a browser
 * there is no such object and every caller falls back.
 * The other side is KundaliWebView.kt.
 */
interface NativeApp {
  /** Birth details of a profile picked in the app, once; '' when there is none. */
  takeProfile(): string;
  saveProfile(formJson: string): void;
  setLang(lang: string): void;
  isDark(): boolean;
  openTools(): void;
  savePdf(name: string, base64: string): void;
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
