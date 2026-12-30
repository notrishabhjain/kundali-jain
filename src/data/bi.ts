// A sentence in both languages. Shown through `tb()`.
export interface Bi { hi: string; en: string }
export const b = (hi: string, en: string): Bi => ({ hi, en });
