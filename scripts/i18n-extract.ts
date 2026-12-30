// Lists the Hindi strings of the app that have no English yet, as templates:
// `${x} कर्म` and <p>{x} कर्म</p> both come out as "{0} कर्म".
//   npx tsx scripts/i18n-extract.ts            missing only, "file<TAB>text"
//   npx tsx scripts/i18n-extract.ts --all      everything
import ts from 'typescript';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { EN } from '../src/i18n/en';
import { createTranslator } from '../src/i18n/translate';

const HI = /[\u0900-\u097F]/;
/** Written in both languages already, or not shown. */
const SKIP = /jyotishReadings|data\/cities|readingEngine|data\/sources|vedicReadings|vedicEngine|src\/i18n\/|LanguageToggle|data\/(aras|avakahadaChakra|grahas|gunasthanas|karmaPrakritis|karmaSthitiMatrix|kashayas|leshyas)|doctrinalEnhancer|liturgicalStateMachine|panchamKaalGuard|astNarrativeComposer|data\/(practice|houseRules)/;
const SKIP_FIELD = /^(statusWhenDominant|statusWhenNormal|dashaEffect)$/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(p) ? [p] : [];
  });
}

export function extract(): { file: string; text: string }[] {
  const out = new Map<string, string>();
  for (const file of walk('src').filter((f) => !SKIP.test(f))) {
    const src = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const add = (s: string) => {
      const t = s.replace(/\s+/g, ' ').trim();
      if (HI.test(t.replace(/\{\d\}/g, '')) && !out.has(t)) out.set(t, file);
    };
    // A run of text and expressions, flattened: inner literals are inlined.
    const flat = (n: ts.Node, gap: () => string): string => {
      if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
      if (ts.isTemplateExpression(n)) return n.head.text + n.templateSpans.map((s) => flat(s.expression, gap) + s.literal.text).join('');
      if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken) return flat(n.left, gap) + flat(n.right, gap);
      if (ts.isParenthesizedExpression(n)) return flat(n.expression, gap);
      return gap();
    };
    const gaps = () => { let i = 0; return () => (i < 10 ? `{${i++}}` : ''); };
    const visit = (n: ts.Node, inRun = false): void => {
      if (ts.isImportDeclaration(n) || ts.isRegularExpressionLiteral(n)) return;
      // Written in both languages side by side: b('हिन्दी', 'English') or { hi, en }.
      if (ts.isCallExpression(n) && /^(b|bi|jk|pair|say)$/.test(n.expression.getText()) && n.arguments.length >= 2) return;
      if (ts.isObjectLiteralExpression(n) && ['hi', 'en'].every((k) => n.properties.some((q) => q.name?.getText() === k))) return;
      if (ts.isPropertyAssignment(n) && SKIP_FIELD.test(n.name.getText())) return;
      if (ts.isJsxElement(n) || ts.isJsxFragment(n)) {
        let run = ''; let g = gaps(); let has = false;
        const flush = () => { if (has) add(run); run = ''; g = gaps(); has = false; };
        for (const c of n.children) {
          if (ts.isJsxText(c)) {
            // JSX drops line breaks with their indentation, keeps inner spaces.
            const text = c.text.split('\n').map((l, i, a) => (i ? l.trimStart() : l)).map((l, i, a) => (i < a.length - 1 ? l.trimEnd() : l)).filter(Boolean).join(' ');
            if (text) { run += text; has = true; }
          } else if (ts.isJsxExpression(c) && c.expression) {
            const e = c.expression;
            const isEl = /<[A-Za-z]/.test(e.getText()) || /\.map\(|children|&& \(/.test(e.getText());
            if (isEl) flush(); else { run += flat(e, g); has = true; }
          } else flush();
        }
        flush();
      } else if (!inRun && (ts.isTemplateExpression(n) || (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken))) {
        add(flat(n, gaps()));
        ts.forEachChild(n, (c) => visit(c, true));
        return;
      } else if (!inRun && (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n))) add(n.text);
      else if (inRun && (ts.isTemplateExpression(n) || ts.isBinaryExpression(n) || ts.isTemplateSpan(n) || ts.isParenthesizedExpression(n))) { ts.forEachChild(n, (c) => visit(c, true)); return; }
      ts.forEachChild(n, (c) => visit(c));
    };
    visit(src);
  }
  return [...out].map(([text, file]) => ({ text, file }));
}

if (process.argv[1]?.endsWith('i18n-extract.ts')) {
  const all = process.argv.includes('--all');
  const tr = createTranslator(EN);
  for (const { file, text } of extract()) {
    if (all || HI.test(tr.translate(text).replace(/\{\d\}/g, ''))) console.log(`${file}\t${text}`);
  }
}
