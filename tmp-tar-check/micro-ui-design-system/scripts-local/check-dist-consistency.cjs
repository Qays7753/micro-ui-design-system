#!/usr/bin/env node
/** فحص اتساق dist — يستعمل بعد كل بناء قبل النشر:
 *  (1) كل مرجع في index.html (بعد تجريد بادئة النشر) موجود في dist.
 *  (2) كل مدخل في قائمة الخدمة sw.js موجود في dist.
 *  (3) رقم النسخة الحالي من version.ts ظاهر في الحزمة.
 * الخروج غير الصفري عند أي نقص — يستعمل من ds/sim: node ../../scripts-local/check-dist-consistency.js
 */
const fs = require('fs');
const path = require('path');

const simDir = path.resolve(__dirname, '..', 'ds', 'sim');
const dist = path.join(simDir, 'dist');
const BASE = '/micro-ui-design-system';

const versionSrc = fs.readFileSync(path.join(simDir, 'src', 'version.ts'), 'utf8');
const m = versionSrc.match(/SIM_VERSION = '([^']+)'/);
if (!m) { console.error('لا رقم نسخة في version.ts'); process.exit(1); }
const version = m[1];

const problems = [];

// (1) مراجع index.html
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
  .map((x) => x[1])
  .filter((u) => !u.startsWith('http') && !u.startsWith('data:'));
for (const u of refs) {
  let p = u.split('?')[0].split('#')[0];
  if (p.startsWith(BASE)) p = p.slice(BASE.length);
  if (!p) continue;
  if (!fs.existsSync(path.join(dist, p))) problems.push(`index.html يشير إلى مفقود: ${u}`);
}

// (2) مدخلات قائمة الخدمة
const sw = fs.readFileSync(path.join(dist, 'sw.js'), 'utf8');
const pre = [...sw.matchAll(/url:"([^"]+)"/g)].map((x) => x[1]);
for (const u of pre) {
  let p = u.split('?')[0].split('#')[0];
  if (p.startsWith(BASE)) p = p.slice(BASE.length);
  if (!p) continue;
  if (!fs.existsSync(path.join(dist, p))) problems.push(`sw.js يطلب مفقوداً: ${u}`);
}

// (3) رقم النسخة في الحزمة
const bundle = fs.readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^index-.*\.js$/.test(f))
  .map((f) => fs.readFileSync(path.join(dist, 'assets', f), 'utf8'))
  .join('\n');
if (!bundle.includes(version.split(' · ')[0])) {
  problems.push(`رقم النسخة ${version} غير ظاهر في حزمة JS`);
}

console.log(`version.ts: ${version}`);
console.log(`index.html refs: ${refs.length} | sw precache: ${pre.length}`);
if (problems.length) {
  console.error('مشاكل:', JSON.stringify(problems, null, 2));
  process.exit(1);
}
console.log('dist متسق: كل المراجع والمدخلات موجودة والنسخة ظاهرة');
