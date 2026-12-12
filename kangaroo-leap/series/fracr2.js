// Leap G4 · 约分与通分 · 加练（统分薄弱继续）

const LESSON_FRACR2 = [
  {
    title: ['Simplify fully', '约到最简'],
    text: ['Keep dividing until top and bottom share no common factor other than 1. 8/12 ÷4 → 2/3.',
      '一直除到分子分母只有公因数 1。8/12 ÷4 → 2/3。'],
    art(el) {
      el.innerHTML = `<div class="pics">${fBar(12, 8)} ${fBar(3, 2)}</div>` + lessonEq('8/12 = 2/3', 1.2);
    }
  },
  {
    title: ['Common denominator, then compare', '通分后再比'],
    text: ['LCD of 1/4 and 1/6 is 12: 1/4=3/12, 1/6=2/12, so 1/4 is larger.',
      '1/4 与 1/6 的公分母是 12：1/4=3/12，1/6=2/12，所以 1/4 更大。'],
    art(el) { el.innerHTML = lessonEq('1/4 = 3/12', .3) + lessonEq('1/6 = 2/12', 1.3); }
  },
  {
    title: ['Practice!', '加练！'],
    text: ['20 more questions: simplify, rewrite, find LCD, then compare.',
      '再练 20 道：约分、改写、找公分母、通分比较。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

const _rGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
const _rLcm = (a, b) => (a / _rGcd(a, b)) * b;

const Q_FRACR2 = [
  () => {
    const pairs = [[2, 4], [3, 6], [4, 8], [2, 6], [3, 9], [4, 6], [6, 8], [4, 12], [6, 9], [8, 12]];
    const [n, d] = pick(pairs);
    const g = _rGcd(n, d), sn = n / g, sd = d / g;
    const good = `${sn}/${sd}`;
    const { choices, answer } = strChoices(good, [
      `${n}/${d}`, `${sn}/${sd + 1}`, `${sn + 1}/${sd}`, `1/${sd}`, `${d}/${n}`
    ], 5, i => `${sn}/${sd + i + 1}`);
    return cq({ pts: 3, choices, answer,
      q: [`Simplify ${n}/${d}.`, `约分 ${n}/${d}。`],
      hints: [[`÷${g}.`, `上下÷${g}。`]],
      explain: [`${n}/${d} = ${good}.`, `${n}/${d} = ${good}。`] });
  },
  () => {
    const n = pick([4, 6, 8, 10, 12]), d = n * 2;
    return cq({ pts: 3, input: true, answer: 1,
      q: [`Simplify ${n}/${d} to a/b. What is a?`, `${n}/${d} 约成最简 a/b，分子 a？`],
      hints: [[`${n}/${d} = 1/2.`, `${n}/${d} = 1/2。`]],
      explain: ['1.', '1。'] });
  },
  () => {
    const n = pick([4, 6, 8, 10]), d = n * 2;
    return cq({ pts: 3, input: true, answer: 2,
      q: [`Simplify ${n}/${d} to a/b. What is b?`, `${n}/${d} 约成最简 a/b，分母 b？`],
      hints: [[`${n}/${d} = 1/2.`, `${n}/${d} = 1/2。`]],
      explain: ['2.', '2。'] });
  },
  () => {
    const n = pick([4, 6, 8, 10, 9, 12]), d = pick([6, 8, 9, 10, 12, 15].filter(x => x > n && _rGcd(n, x) > 1));
    const g = _rGcd(n, d);
    return cq({ pts: 3, input: true, answer: n / g,
      q: [`Simplify ${n}/${d}. What is the new numerator?`, `约分 ${n}/${d}，新的分子是？`],
      hints: [[`÷${g}.`, `上下÷${g}。`]],
      explain: [`${n / g}.`, `${n / g}。`] });
  },
  () => {
    const a = pick([2, 3, 4]), b = pick([3, 4, 5, 6].filter(x => x !== a));
    const lcd = _rLcm(a, b);
    return cq({ pts: 3, input: true, answer: lcd,
      q: [`LCD of 1/${a} and 1/${b}?`, `1/${a} 与 1/${b} 通分，最小公分母？`],
      hints: [[`LCM(${a},${b}) = ${lcd}.`, `${a} 与 ${b} 的最小公倍数是 ${lcd}。`]],
      explain: [`${lcd}.`, `${lcd}。`] });
  },
  () => {
    const a = pick([2, 3, 4]), den = _rLcm(a, pick([3, 4, 5, 6]));
    const k = den / a, ans = k; // 1/a → □/den
    return cq({ pts: 4, input: true, answer: ans,
      q: [`Rewrite 1/${a} with denominator ${den}. Numerator?`, `把 1/${a} 写成分母 ${den}，分子是？`],
      hints: [[`×${k}.`, `上下×${k}。`]],
      explain: [`${ans}.`, `${ans}。`] });
  },
  () => {
    const a = pick([2, 3]), num = pick([1, a === 2 ? 1 : 2]), den = pick([6, 8, 12].filter(d => d % a === 0));
    const k = den / a, good = `${num * k}/${den}`;
    const { choices, answer } = strChoices(good, [
      `${num}/${den}`, `${num * k}/${den + a}`, `${num}/${a}`, `1/${den}`, `${num * k + 1}/${den}`
    ], 5, i => `${num * k}/${den + i + 1}`);
    return cq({ pts: 4, choices, answer,
      q: [`Rewrite ${num}/${a} with denominator ${den}.`, `把 ${num}/${a} 写成分母 ${den}。`],
      hints: [[`×${k}.`, `上下×${k}。`]],
      explain: [`${good}.`, `${good}。`] });
  },
  () => {
    const pairs = [[4, 6], [6, 8], [8, 12], [6, 9], [9, 12], [10, 15]];
    const [n, d] = pick(pairs);
    const g = _rGcd(n, d);
    const good = `${n / g}/${d / g}`;
    const { choices, answer } = strChoices(good, [
      `${n}/${d}`, `${n / g}/${d}`, `${n}/${d / g}`, `1/${d / g}`, `${d / g}/${n / g}`
    ], 5, i => `${n / g + i}/${d / g}`);
    return cq({ pts: 4, choices, answer,
      q: [`Simplify ${n}/${d}.`, `约分 ${n}/${d}。`],
      hints: [[`÷${g}.`, `上下÷${g}。`]],
      explain: [`${good}.`, `${good}。`] });
  },
  () => {
    const a = 4, b = 6, lcd = 12;
    return cq({ pts: 4, input: true, answer: lcd,
      q: ['LCD of 1/4 and 1/6?', '1/4 与 1/6 通分，最小公分母？'],
      hints: [['LCM(4,6)=12.', '4 与 6 的最小公倍数是 12。']],
      explain: ['12.', '12。'] });
  },
  () => {
    const { choices, answer } = strChoices('3/12', ['2/12', '4/12', '1/12', '6/12', '3/6'], 5, i => `${i + 1}/12`);
    return cq({ pts: 4, choices, answer,
      q: ['Rewrite 1/4 with denominator 12.', '把 1/4 写成分母 12。'],
      hints: [['×3.', '×3。']],
      explain: ['3/12.', '3/12。'] });
  },
  () => {
    const { choices, answer } = strChoices('2/12', ['3/12', '4/12', '1/12', '6/12', '2/6'], 5, i => `${i + 1}/12`);
    return cq({ pts: 4, choices, answer,
      q: ['Rewrite 1/6 with denominator 12.', '把 1/6 写成分母 12。'],
      hints: [['×2.', '×2。']],
      explain: ['2/12.', '2/12。'] });
  },
  () => cq({ pts: 4, choices: [
      T('1/4 larger', '1/4 更大'), T('1/6 larger', '1/6 更大'), T('Equal', '相等'),
      T('Cannot tell', '无法比较'), T('Both = 1', '都等于 1')
    ], answer: 0,
    q: ['Compare 1/4 and 1/6 (use LCD 12).', '比较 1/4 和 1/6（公分母 12）。'],
    hints: [['3/12 > 2/12.', '3/12 > 2/12。']],
    explain: ['1/4 larger.', '1/4 更大。'] }),
  () => {
    const a = pick([2, 3, 4]), b = pick([3, 4, 5, 6].filter(x => x !== a));
    const lcd = _rLcm(a, b);
    return cq({ pts: 4, input: true, answer: lcd / a,
      q: [`1/${a} = □/${lcd}. □ = ?`, `1/${a} = □/${lcd}，□ =？`],
      hints: [[`×${lcd / a}.`, `上下×${lcd / a}。`]],
      explain: [`${lcd / a}.`, `${lcd / a}。`] });
  },
  () => {
    const n = pick([6, 8, 9, 10, 12, 14, 15, 16]), d = pick([8, 9, 10, 12, 14, 15, 16, 18, 20].filter(x => x > n && _rGcd(n, x) > 1));
    const g = _rGcd(n, d);
    return cq({ pts: 4, input: true, answer: d / g,
      q: [`Simplify ${n}/${d}. What is the new denominator?`, `约分 ${n}/${d}，新的分母是？`],
      hints: [[`÷${g}.`, `上下÷${g}。`]],
      explain: [`${d / g}.`, `${d / g}。`] });
  },
  () => {
    const { choices, answer } = strChoices('8/12', ['6/12', '9/12', '4/12', '3/12', '8/10'], 5, i => `${8 - i}/12`);
    return cq({ pts: 4, choices, answer,
      q: ['Rewrite 2/3 with denominator 12.', '把 2/3 写成分母 12。'],
      hints: [['×4.', '×4。']],
      explain: ['8/12.', '8/12。'] });
  },
  () => {
    const a = 3, b = 5, lcd = 15;
    return cq({ pts: 4, input: true, answer: lcd,
      q: ['LCD of 1/3 and 1/5?', '1/3 与 1/5 通分，最小公分母？'],
      hints: [['3×5=15.', '3×5=15。']],
      explain: ['15.', '15。'] });
  },
  () => cq({ pts: 4, choices: [
      T('2/3 larger', '2/3 更大'), T('3/5 larger', '3/5 更大'), T('Equal', '相等'),
      T('Cannot tell', '无法比较'), T('Both = 1', '都等于 1')
    ], answer: 0,
    q: ['Compare 2/3 and 3/5 (LCD 15: 10/15 vs 9/15).', '比较 2/3 和 3/5（公分母 15：10/15 对 9/15）。'],
    hints: [['10/15 > 9/15.', '10/15 > 9/15。']],
    explain: ['2/3 larger.', '2/3 更大。'] }),
  () => {
    const good = '2/5';
    const { choices, answer } = strChoices(good, ['4/10', '1/5', '3/5', '2/10', '4/5'], 5, i => `${i + 1}/5`);
    return cq({ pts: 4, choices, answer,
      q: ['Simplify 4/10.', '约分 4/10。'],
      hints: [['÷2.', '÷2。']],
      explain: ['2/5.', '2/5。'] });
  },
  () => {
    const a = pick([2, 4]), b = 6, lcd = _rLcm(a, b);
    return cq({ pts: 4, input: true, answer: lcd,
      q: [`LCD of 1/${a} and 1/${b}?`, `1/${a} 与 1/${b} 通分，最小公分母？`],
      hints: [[`LCM(${a},${b})=${lcd}.`, `${a} 与 ${b} 的最小公倍数是 ${lcd}。`]],
      explain: [`${lcd}.`, `${lcd}。`] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 9,
    q: ['Boss: Rewrite 3/4 with denominator 12. Numerator?', 'Boss：把 3/4 写成分母 12，分子是？'],
    hints: [['×3 → 9/12.', '×3 → 9/12。']],
    explain: ['9.', '9。'] })
];

registerSeries({
  id: 'fracr2', camp: true, breakEvery: 10, perRound: 20, games: ['fracmatch', 'barshade', 'fracmem'],
  tag: ['Reduce & Tongfen Extra · G4', '约分通分加练 · 四年级'],
  name: ['Simplify & LCD · Extra', '约分与通分 · 加练'],
  desc: ['More simplify, rewrite, LCD, then compare', '继续约分、改写、找公分母、通分比较'],
  lesson: LESSON_FRACR2, questions: Q_FRACR2, next: 'frac3'
});
