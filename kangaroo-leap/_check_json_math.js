const fs = require('fs');
const path = require('path');

function ansOf(q) {
  return String(q.choices[q.correct_answer - 1].en).trim();
}

function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}

function checkEasy(q) {
  const zh = q.content.zh;
  let m, expect;
  if ((m = zh.match(/有 (\d+) 颗糖.*?1\/(\d+)/)) || (m = zh.match(/(\d+) 本书的 1\/(\d+)/)) ||
      (m = zh.match(/(\d+) 的 1\/(\d+) 是多少/))) {
    expect = (+m[1]) / (+m[2]);
  } else if ((m = zh.match(/1\/(\d+).*?是 (\d+) 颗/)) || (m = zh.match(/1\/(\d+) 正好是 (\d+)/))) {
    expect = (+m[2]) * (+m[1]);
  } else if ((m = zh.match(/有 (\d+) 支铅笔，送出 1\/(\d+)，还剩/))) {
    expect = (+m[1]) - (+m[1]) / (+m[2]);
  } else if ((m = zh.match(/有 (\d+).*?吃掉 1\/(\d+)，还剩/))) {
    expect = (+m[1]) - (+m[1]) / (+m[2]);
  } else if ((m = zh.match(/(\d+) 的 1\/2/))) {
    expect = (+m[1]) / 2;
  }
  if (expect != null && Number.isInteger(expect) && String(expect) !== ansOf(q)) {
    return `expect ${expect} got ${ansOf(q)} :: ${zh}`;
  }
  return null;
}

function checkAdv(q) {
  const zh = q.content.zh;
  let m, expect;
  // k/d of whole is known → whole = known/k*d
  if ((m = zh.match(/(\d+)\/(\d+).*?是 (\d+).*?(?:全班有多少|一共多少|原来有多少|整[根条]|这个数)/))) {
    const k = +m[1], d = +m[2], known = +m[3];
    if (known % k === 0) expect = (known / k) * d;
  } else if ((m = zh.match(/有 (\d+) .*?先吃 1\/(\d+).*?再吃 (\d+)/))) {
    const N = +m[1], den = +m[2], extra = +m[3];
    expect = N - N / den - extra;
  } else if ((m = zh.match(/(\d+) 块饼干，吃掉 (\d+)\/(\d+)/))) {
    expect = (+m[1]) * (+m[2]) / (+m[3]);
  } else if ((m = zh.match(/(\d+) 的 (\d+)\/(\d+) 是多少/))) {
    expect = (+m[1]) * (+m[2]) / (+m[3]);
  }
  if (expect != null && Number.isInteger(expect) && String(expect) !== ansOf(q)) {
    return `expect ${expect} got ${ansOf(q)} :: ${zh}`;
  }
  return null;
}

function checkEquiv(q) {
  const zh = q.content.zh;
  let m;
  if ((m = zh.match(/(\d+)\/(\d+) = □\/(\d+)/))) {
    const a = +m[1], b = +m[2], d = +m[3];
    if (d % b === 0) {
      const expect = String(a * (d / b));
      if (expect !== ansOf(q) && `${expect}` !== ansOf(q)) return `expect ${expect} got ${ansOf(q)} :: ${zh}`;
    }
  }
  if ((m = zh.match(/(\d+)\/(\d+) = (\d+)\/□/))) {
    const a = +m[1], b = +m[2], c = +m[3];
    if (c % a === 0) {
      const expect = String(b * (c / a));
      if (expect !== ansOf(q)) return `expect ${expect} got ${ansOf(q)} :: ${zh}`;
    }
  }
  if ((m = zh.match(/哪个分数等于 (\d+)\/(\d+)/))) {
    const n = +m[1], d = +m[2];
    if (n * 2 === d && ansOf(q) !== '1/2') return `half expect 1/2 got ${ansOf(q)} :: ${zh}`;
  }
  return null;
}

function checkReduce(q) {
  const zh = q.content.zh;
  let m, m2;
  if ((m = zh.match(/约分 (\d+)\/(\d+)/)) || (m = zh.match(/把 (\d+)\/(\d+) 约成最简/))) {
    const n = +m[1], d = +m[2], g = gcd(n, d);
    const expect = `${n / g}/${d / g}`;
    if (zh.includes('分子')) {
      if (String(n / g) !== ansOf(q)) return `num expect ${n / g} got ${ansOf(q)} :: ${zh}`;
    } else if (ansOf(q) !== expect) {
      return `expect ${expect} got ${ansOf(q)} :: ${zh}`;
    }
  }
  if ((m = zh.match(/写成分母 (\d+)/)) && (m2 = zh.match(/把 (\d+)\/(\d+)/))) {
    const den = +m[1], a = +m2[1], b = +m2[2];
    if (den % b === 0) {
      const expect = `${a * (den / b)}/${den}`;
      if (ansOf(q) !== expect) return `expect ${expect} got ${ansOf(q)} :: ${zh}`;
    }
  }
  return null;
}

const checks = {
  '分数-应用题简易.json': checkEasy,
  '分数-应用题进阶.json': checkAdv,
  '分数-等价分数.json': checkEquiv,
  '分数-约分与通分.json': checkReduce
};

let bad = 0;
for (const [file, fn] of Object.entries(checks)) {
  const arr = JSON.parse(fs.readFileSync(path.join('题库', file), 'utf8'));
  for (const q of arr) {
    const texts = q.choices.map(c => c.en);
    if (new Set(texts).size !== texts.length) {
      console.log('DUP', file, q.meta.question_number, texts.join(' | '));
      bad++;
    }
    if (!(q.correct_answer >= 1 && q.correct_answer <= q.choices.length)) {
      console.log('BAD IDX', file, q.meta.question_number, q.correct_answer);
      bad++;
    }
    const err = fn(q);
    if (err) {
      console.log('MATH', file, q.meta.question_number, err);
      bad++;
    }
  }
}
console.log(bad ? `FAIL ${bad}` : 'JSON MATH OK');
