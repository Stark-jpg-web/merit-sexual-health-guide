#!/usr/bin/env node
/**
 * Checks translation key parity across all UI string dictionaries in
 * src/i18n/strings/ and guide-section slug parity across src/i18n/content/.
 *
 * Usage:
 *   node scripts/check-i18n.mjs           # reports parity; exits non-zero if baseline keys are missing/empty
 *   node scripts/check-i18n.mjs --strict  # also exits non-zero if extra/orphan keys exist
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const stringsDir = path.join(rootDir, 'src', 'i18n', 'strings');
const contentDir = path.join(rootDir, 'src', 'i18n', 'content');
const arSectionsDir = path.join(rootDir, 'src', 'data', 'sections');
const strict = process.argv.includes('--strict');

function loadStringDict(filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  const code = src
    .replace(/import\s+type\s+[^;]+;\s*/g, '')
    .replace(/export\s+const\s+\w+\s*(?::\s*\w+)?\s*=/, 'return ');
  return new Function(code)();
}

function getGuideSlugs(lang) {
  const curatedPath = path.join(contentDir, lang, 'guideSections.ts');
  const bundledPath = path.join(contentDir, lang, 'index.ts');

  if (fs.existsSync(curatedPath)) {
    const src = fs.readFileSync(curatedPath, 'utf8');
    return new Set([...src.matchAll(/\bslug\s*:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]));
  }

  if (fs.existsSync(bundledPath)) {
    const src = fs.readFileSync(bundledPath, 'utf8');
    const jsonMatch = src.match(/JSON\.parse\(("(?:\\.|[^"\\])*")\)/);
    if (jsonMatch) {
      const data = JSON.parse(JSON.parse(jsonMatch[1]));
      return new Set((data.guideSections ?? []).map((section) => section.slug));
    }
    return new Set([...src.matchAll(/["']slug["']\s*:\s*["']([^"']+)["']/g)].map((m) => m[1]));
  }

  return null;
}

const files = fs
  .readdirSync(stringsDir)
  .filter((name) => name.endsWith('.ts') && name !== 'index.ts')
  .sort();

const dicts = Object.fromEntries(
  files.map((name) => [name.replace(/\.ts$/, ''), loadStringDict(path.join(stringsDir, name))]),
);
const langs = Object.keys(dicts);

if (!dicts.en) {
  console.error('Missing baseline dictionary: src/i18n/strings/en.ts');
  process.exit(1);
}

const baselineKeys = Object.keys(dicts.en).sort();
const baselineSet = new Set(baselineKeys);
const pending = JSON.parse(fs.readFileSync(path.join(rootDir,'src/i18n/pendingTranslations.json'),'utf8'));
if (!Array.isArray(pending.keys) || !Array.isArray(pending.locales) ||
    pending.keys.some(key => !baselineSet.has(key)) ||
    pending.locales.some(lang => lang === 'en' || !dicts[lang])) {
  throw new Error('Invalid pending translation policy: use existing English keys and non-English locales only.');
}
const pendingKeys = new Set(pending.keys);
const pendingLocales = new Set(pending.locales);

const unionSet = new Set();
for (const lang of langs) {
  for (const key of Object.keys(dicts[lang])) unionSet.add(key);
}
const unionKeys = [...unionSet].sort();

const arSlugs = new Set(
  fs
    .readdirSync(arSectionsDir)
    .filter((name) => name.endsWith('.ts') && name !== 'index.ts' && name !== 'meta.ts')
    .map((name) => name.replace(/\.ts$/, '')),
);

console.log(`i18n QA report (${langs.length} UI dictionaries + ar source)`);
console.log(`Baseline (en): ${baselineKeys.length} keys | Union: ${unionKeys.length} keys | Sections (ar): ${arSlugs.size}`);
console.log('');
console.log('Lang  Keys   vs en     vs union  Empty  Sections  Notes');
console.log('----  -----  --------  --------  -----  --------  -----');

let hasErrors = false;
let baselinePctSum = 0;
let unionPctSum = 0;

for (const lang of langs) {
  const dict = dicts[lang];
  const keys = Object.keys(dict);
  const keySet = new Set(keys);
  const presentBaseline = baselineKeys.filter((k) => keySet.has(k)).length;
  const missingFromBaseline = baselineKeys.filter((k) => !keySet.has(k));
  const extraKeys = keys.filter((k) => !baselineSet.has(k)).sort();
  const emptyKeys = keys.filter((k) => typeof dict[k] !== 'string' || !dict[k].trim());
  const presentUnion = unionKeys.filter((k) => keySet.has(k)).length;

  const basePct = (presentBaseline / baselineKeys.length) * 100;
  const unionPct = (presentUnion / unionKeys.length) * 100;
  baselinePctSum += basePct;
  unionPctSum += unionPct;

  const slugs = getGuideSlugs(lang);
  const missingSlugs = slugs ? [...arSlugs].filter((s) => !slugs.has(s)) : [...arSlugs];
  const secLabel = slugs ? `${arSlugs.size - missingSlugs.length}/${arSlugs.size}` : 'n/a';

  const notes = [];
  const deferred = missingFromBaseline.filter(key => pendingLocales.has(lang) && pendingKeys.has(key));
  const blockingMissing = missingFromBaseline.filter(key => !deferred.includes(key));
  if (deferred.length) {
    if (strict) hasErrors = true;
    notes.push('English fallback pending translation: '+deferred.join(', '));
  }
  if (blockingMissing.length) {
    hasErrors = true;
    notes.push(`missing vs en: ${blockingMissing.join(', ')}`);
  }
  if (emptyKeys.length) {
    hasErrors = true;
    notes.push(`empty: ${emptyKeys.join(', ')}`);
  }
  if (missingSlugs.length) {
    hasErrors = true;
    notes.push(`missing sections: ${missingSlugs.join(', ')}`);
  }
  if (extraKeys.length) {
    if (strict) hasErrors = true;
    notes.push(`extra: ${extraKeys.join(', ')}`);
  }

  console.log(
    [
      lang.padEnd(4),
      String(keys.length).padStart(5),
      `${basePct.toFixed(1)}%`.padStart(8),
      `${unionPct.toFixed(1)}%`.padStart(8),
      String(emptyKeys.length).padStart(5),
      secLabel.padStart(8),
      notes.join('; ') || 'ok',
    ].join('  '),
  );
}

const avgBasePct = baselinePctSum / langs.length;
const avgUnionPct = unionPctSum / langs.length;
console.log('');
console.log(
  `Overall completeness: ${avgBasePct.toFixed(1)}% vs en baseline | ${avgUnionPct.toFixed(1)}% vs key union`,
);

if (hasErrors) {
  process.exit(1);
}
