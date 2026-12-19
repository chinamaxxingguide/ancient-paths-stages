// Checks stage numbering, coverage, and km reconstruction.
// Run: node verify.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const index = JSON.parse(fs.readFileSync(path.join(root, 'data', 'routes.json'), 'utf8'));
let fail = 0;
const bad = (m) => { console.error('FAIL ' + m); fail++; };

let stagesTotal = 0;
for (const r of index.routes) {
  const stages = JSON.parse(fs.readFileSync(path.join(root, 'data', 'routes', r.slug + '.json'), 'utf8'));
  if (!Array.isArray(stages) || stages.length === 0) { bad(`${r.slug}: no stages`); continue; }
  if (stages.length !== r.stages) bad(`${r.slug}: index says ${r.stages}, file has ${stages.length}`);
  stages.forEach((s, i) => {
    if (s.stage !== i + 1) bad(`${r.slug}: stage ${s.stage} out of order at position ${i + 1}`);
  });
  const kms = stages.map((s) => Number(s.km)).filter((n) => Number.isFinite(n) && n > 0);
  const sum = kms.length ? Math.round(kms.reduce((a, b) => a + b, 0) * 10) / 10 : null;
  if (sum !== r.km_from_stages) bad(`${r.slug}: km sum ${sum} != index ${r.km_from_stages}`);
  const hasEndpoint = stages.every((s) => s.from && s.to);
  if (hasEndpoint && !sum) bad(`${r.slug}: endpoints present but no km`);
  stagesTotal += stages.length;
}

const csv = fs.readFileSync(path.join(root, 'data', 'stations.csv'), 'utf8').trimEnd().split('\n');
const dataRows = csv.length - 1;
if (dataRows !== stagesTotal) bad(`stations.csv has ${dataRows} rows, routes have ${stagesTotal} stages`);

console.log(`routes=${index.routes.length} stages=${stagesTotal} csvRows=${dataRows}`);
if (fail) { console.error(`\n${fail} problem(s)`); process.exit(1); }
console.log('PASS');
