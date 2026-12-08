/**
 * Sample every camp question many times; flag suspicious answer/explain mismatches
 * and answers that need more than N keypad digits.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const MAX_DIGITS = 6;
const SERIES_DIR = path.join(__dirname, 'series');

const stubs = `
  var SERIES = [];
  var GAMES = {};
  function registerSeries(s){ SERIES.push(s); }
  function T(a,b){ return String(a); }
  function TI(a,b){ return String(a); }
  function ri(a,b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function rnd(n){ return Math.floor(Math.random() * Math.max(n, 1)); }
  function pick(a){ return a[rnd(a.length)]; }
  function shuffle(a){
    const x = a.slice();
    for (let i = x.length - 1; i > 0; i--) {
      const j = rnd(i + 1); [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  }
  function numChoices(ans, wrongs){
    const set = [ans];
    (wrongs || []).forEach(w => {
      if (typeof w === 'number' && Number.isFinite(w) && w >= 0 && !set.includes(w) && set.length < 5) set.push(w);
    });
    for (let d = 1; set.length < 5 && d < 80; d++) {
      [ans + d, ans - d].forEach(v => {
        if (v >= 0 && !set.includes(v) && set.length < 5) set.push(v);
      });
    }
    set.sort((a, b) => a - b);
    return { choices: set, answer: set.indexOf(ans) };
  }
  function strChoices(correct, wrongs, n, filler){
    n = n || 5;
    const set = [String(correct)];
    [...new Set((wrongs || []).map(String))].forEach(w => {
      if (w !== set[0] && set.length < n) set.push(w);
    });
    const pad = filler || (i => '?' + i);
    for (let i = 1; set.length < n; i++) {
      const w = String(pad(i));
      if (!set.includes(w)) set.push(w);
    }
    const choices = shuffle(set);
    return { choices, answer: choices.indexOf(String(correct)) };
  }
  function cq(o){ return o; }
  function lessonEq(){ return ''; }
  function fBar(){ return ''; }
  function fPie(){ return ''; }
  function fLabel(){ return ''; }
  function fDots(){ return ''; }
`;

const files = fs.readdirSync(SERIES_DIR).filter(f => f.endsWith('.js') && f !== 'fraclib.js');
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(stubs, ctx);
// load fraclib helpers if present (no-op stubs already cover)
for (const f of files) {
  try {
    vm.runInContext(fs.readFileSync(path.join(SERIES_DIR, f), 'utf8'), ctx);
  } catch (e) {
    console.log('LOAD FAIL', f, e.message);
  }
}

const issues = [];
const digitHits = [];

for (const s of ctx.SERIES) {
  if (!s.questions || !s.questions.length) continue;
  for (let i = 0; i < s.questions.length; i++) {
    for (let k = 0; k < 40; k++) {
      let q;
      try { q = s.questions[i](); }
      catch (e) {
        issues.push({ id: s.id, qi: i, kind: 'throw', detail: e.message });
        break;
      }
      if (q.input) {
        if (typeof q.answer !== 'number' || !Number.isFinite(q.answer)) {
          issues.push({ id: s.id, qi: i, kind: 'bad-answer', detail: String(q.answer), q: q.q && q.q[1] });
        } else {
          const digs = String(Math.abs(Math.trunc(q.answer))).length;
          if (digs > MAX_DIGITS) {
            digitHits.push({ id: s.id, qi: i, answer: q.answer, digs, q: q.q && q.q[1] });
          }
          // parse explain for a trailing integer and compare when unique
          const exp = (q.explain && (q.explain[1] || q.explain[0])) || '';
          const nums = String(exp).match(/\d+/g);
          if (nums && nums.length === 1 && +nums[0] !== q.answer && String(q.answer) !== nums[0]) {
            // only flag if explain looks like "N." or "N 米。"
            if (/^\s*\d+(\s*[米人张支块颗本个分])?\s*[。.!]?\s*$/.test(String(exp).replace(/,/g, ''))) {
              issues.push({
                id: s.id, qi: i, kind: 'explain≠answer',
                answer: q.answer, explain: exp, q: q.q && q.q[1]
              });
            }
          }
          // Standalone "a × b = c" only (skip "N ÷ a × b = c" fraction-of templates)
          const hints = (q.hints || []).flat().join(' ');
          const m = hints.match(/(?<![÷\/]\s*)(\d+)\s*[×xX]\s*(\d+)\s*=\s*(\d+)/);
          const beforeMul = m && hints.slice(Math.max(0, hints.indexOf(m[0]) - 3), hints.indexOf(m[0]));
          if (m && !/[÷\/]/.test(beforeMul || '')) {
            const prod = +m[1] * +m[2];
            if (prod !== +m[3]) {
              issues.push({
                id: s.id, qi: i, kind: 'hint-math-wrong',
                hint: m[0], product: prod, q: q.q && q.q[1]
              });
            }
            if (q.answer === +m[3] && prod !== q.answer) {
              issues.push({
                id: s.id, qi: i, kind: 'answer-follows-bad-hint',
                answer: q.answer, should: prod, q: q.q && q.q[1]
              });
            }
            if (prod !== q.answer && hints.includes('×') && /全班|整体|整[条根卷]|一共|多少/.test((q.q && q.q[1]) || '')) {
              const um = ((q.q && q.q[1]) || '').match(/1\/(\d+).{0,12}(\d+)/);
              if (um) {
                const expect = +um[2] * +um[1];
                if (expect === prod && q.answer !== expect) {
                  issues.push({
                    id: s.id, qi: i, kind: 'unit-fraction-whole-mismatch',
                    answer: q.answer, expect, q: q.q && q.q[1]
                  });
                }
              }
            }
          }
        }
      } else if (Array.isArray(q.choices)) {
        if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.choices.length) {
          issues.push({ id: s.id, qi: i, kind: 'bad-choice-idx', detail: q.answer });
        }
        const uniq = new Set(q.choices.map(String));
        if (uniq.size !== q.choices.length) {
          issues.push({ id: s.id, qi: i, kind: 'dup-choices', detail: q.choices.map(String).join(' | ') });
        }
      }
    }
  }
}

// Static scan disabled: template literals like `${known/num}×${den}` and "N ÷ a × b"
// were flooding false positives. Runtime sampling above covers real answer bugs.

// Deduplicate
const key = o => JSON.stringify(o);
const uniqIssues = [...new Map(issues.map(o => [key(o), o])).values()];
const uniqDigits = [...new Map(digitHits.map(o => [key(o), o])).values()];

console.log('=== ISSUES', uniqIssues.length, '===');
uniqIssues.forEach(o => console.log(JSON.stringify(o)));
console.log('=== DIGIT>' + MAX_DIGITS, uniqDigits.length, '===');
uniqDigits.slice(0, 20).forEach(o => console.log(JSON.stringify(o)));
console.log('series loaded', ctx.SERIES.length);
