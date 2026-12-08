const { spawnSync } = require('child_process');
const r = spawnSync('node', ['_audit_answers.js'], { encoding: 'utf8', maxBuffer: 20e6 });
const ids = {};
for (const line of r.stdout.split(/\n/)) {
  if (!line.includes('dup-choices')) continue;
  try {
    const j = JSON.parse(line);
    const k = j.id + ':' + j.qi;
    ids[k] = (ids[k] || 0) + 1;
  } catch {}
}
const entries = Object.entries(ids).sort((a, b) => b[1] - a[1]);
console.log(entries.length ? entries.map(([k, v]) => k + ' x' + v).join('\n') : 'NO DUP-CHOICES');
console.log('---');
const other = r.stdout.split(/\n/).filter(l =>
  l.startsWith('{') && !l.includes('hint-math') && !l.includes('answer-follows') && !l.includes('dup-choices')
);
console.log(other.slice(0, 40).join('\n') || 'no other issue lines');
console.log('TOTAL ISSUES line:', (r.stdout.match(/=== ISSUES (\d+)/) || [])[1]);
