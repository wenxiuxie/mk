// Leap G4 · 除法营 3：两位数÷一位数与应用

const LESSON_DIV1C = [
  {
    title: ['Tens then ones', '先分十再分一'],
    text: ['48 ÷ 4: 4 tens ÷ 4 = 1 ten, 8 ÷ 4 = 2, so 12.',
      '48 ÷ 4：4 个十 ÷ 4 = 1 个十，8 ÷ 4 = 2，所以是 12。'],
    art(el) { el.innerHTML = lessonEq('48 ÷ 4 = 12', 1); }
  },
  {
    title: ['Stories', '应用题'],
    text: ['72 pages, 8 pages a day. 72 ÷ 8 = 9 days.',
      '72 页书，每天看 8 页。72 ÷ 8 = 9 天。'],
    art(el) { el.innerHTML = lessonEq('72 ÷ 8 = 9', 1); }
  },
  {
    title: ['Practice!', '练习！'],
    text: ['20 questions: 2-digit ÷ 1-digit, missing numbers, stories.',
      '20 道：两位数÷一位数、缺数、应用题。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

function twoDiv() {
  const d = pick([2, 3, 4, 5, 6, 7, 8, 9]);
  const q = ri(11, 19);
  return { d, q, n: d * q };
}

const Q_DIV1C = [
  () => {
    const { d, q, n } = twoDiv();
    return cq({ pts: 3, input: true, answer: q,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${n}.`, `${d} × ${q} = ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const d = 4, q = 12;
    return cq({ pts: 3, input: true, answer: q,
      q: [`${d * q} ÷ ${d} = ?`, `${d * q} ÷ ${d} = ？`],
      hints: [['4 tens ÷ 4 = 10, 8 ÷ 4 = 2.', '4 个十÷4=10，8÷4=2。']],
      explain: ['12.', '12。'] });
  },
  () => {
    const d = pick([3, 4, 5, 6]), q = ri(12, 18), n = d * q;
    const { choices, answer } = numChoices(q, [q + 1, q - 2, d, n - d]);
    return cq({ pts: 3, choices, answer,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`Divide tens, then ones.`, '先分十，再分一。']],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const days = pick([6, 7, 8, 9]), per = pick([6, 7, 8]), total = days * per;
    return cq({ pts: 3, input: true, answer: days,
      q: [`A book has ${total} pages. You read ${per} pages a day. How many days?`,
        `一本书 ${total} 页，每天看 ${per} 页。几天看完？`],
      hints: [[`${total} ÷ ${per}.`, `${total} ÷ ${per}。`]],
      explain: [`${days}.`, `${days}。`] });
  },
  () => {
    const boxes = pick([5, 6, 7, 8]), each = ri(12, 16), total = boxes * each;
    return cq({ pts: 3, input: true, answer: each,
      q: [`${total} crayons packed equally into ${boxes} boxes. How many in each box?`,
        `${total} 支蜡笔平均装进 ${boxes} 盒。每盒几支？`],
      hints: [[`${total} ÷ ${boxes}.`, `${total} ÷ ${boxes}。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => {
    const d = pick([3, 4, 5, 6, 7]), q = ri(12, 16);
    return cq({ pts: 4, input: true, answer: d * q,
      q: [`□ ÷ ${d} = ${q}. □ = ?`, `□ ÷ ${d} = ${q}，□ =？`],
      hints: [[`${d} × ${q}.`, `${d} × ${q}。`]],
      explain: [`${d * q}.`, `${d * q}。`] });
  },
  () => {
    const d = pick([4, 5, 6, 8]), q = ri(11, 15), n = d * q;
    return cq({ pts: 4, input: true, answer: d,
      q: [`${n} ÷ □ = ${q}. □ = ?`, `${n} ÷ □ = ${q}，□ =？`],
      hints: [[`${n} ÷ ${q}.`, `${n} ÷ ${q}。`]],
      explain: [`${d}.`, `${d}。`] });
  },
  () => {
    const n = pick([60, 72, 84, 90, 96]), d = pick([4, 5, 6, 8].filter(x => n % x === 0));
    return cq({ pts: 4, input: true, answer: n / d,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${n / d} = ${n}.`, `${d} × ${n / d} = ${n}。`]],
      explain: [`${n / d}.`, `${n / d}。`] });
  },
  () => {
    const tens = pick([4, 6, 8]), ones = pick([0, 2, 4, 6, 8]), n = tens * 10 + ones;
    const d = 2;
    return cq({ pts: 3, input: true, answer: n / 2,
      q: [`${n} ÷ 2 = ?`, `${n} ÷ 2 = ？`],
      hints: [['Half.', '一半。']],
      explain: [`${n / 2}.`, `${n / 2}。`] });
  },
  () => {
    const price = pick([6, 7, 8, 9]), count = ri(8, 12), money = price * count;
    return cq({ pts: 4, input: true, answer: count,
      q: [`You have ${money} yuan. Each notebook costs ${price} yuan. How many notebooks?`,
        `有 ${money} 元，每本笔记本 ${price} 元。能买几本？`],
      hints: [[`${money} ÷ ${price}.`, `${money} ÷ ${price}。`]],
      explain: [`${count}.`, `${count}。`] });
  },
  () => {
    const { d, q, n } = twoDiv();
    return cq({ pts: 4, input: true, answer: n,
      q: [`Check: if ${n} ÷ ${d} = ${q}, then ${d} × ${q} = ?`,
        `验算：若 ${n} ÷ ${d} = ${q}，则 ${d} × ${q} = ？`],
      hints: [['Product equals the dividend.', '积等于被除数。']],
      explain: [`${n}.`, `${n}。`] });
  },
  () => {
    const rows = pick([6, 7, 8]), cols = ri(11, 14), total = rows * cols;
    return cq({ pts: 4, input: true, answer: cols,
      q: [`${total} seats, ${rows} rows equally. Seats per row?`,
        `${total} 个座位，平均 ${rows} 排。每排几个？`],
      hints: [[`${total} ÷ ${rows}.`, `${total} ÷ ${rows}。`]],
      explain: [`${cols}.`, `${cols}。`] });
  },
  () => {
    const d = pick([5, 6, 7, 8, 9]), q = ri(11, 18), n = d * q;
    const { choices, answer } = numChoices(q, [q + 2, q - 1, Math.floor(n / (d + 1)), d + q]);
    return cq({ pts: 4, choices, answer,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${n}.`, `${d} × ${q} = ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const each = pick([12, 14, 15, 16]), bags = pick([3, 4, 5, 6]), total = each * bags;
    return cq({ pts: 4, input: true, answer: bags,
      q: [`${total} oranges, ${each} in each bag. How many bags?`,
        `${total} 个橙子，每袋 ${each} 个。能装几袋？`],
      hints: [[`${total} ÷ ${each}.`, `${total} ÷ ${each}。`]],
      explain: [`${bags}.`, `${bags}。`] });
  },
  () => {
    const n = 84, d = pick([3, 4, 6, 7]);
    return cq({ pts: 4, input: true, answer: n / d,
      q: [`84 ÷ ${d} = ?`, `84 ÷ ${d} = ？`],
      hints: [[`${d} × ${84 / d} = 84.`, `${d} × ${84 / d} = 84。`]],
      explain: [`${84 / d}.`, `${84 / d}。`] });
  },
  () => {
    const km = pick([48, 56, 64, 72]), speed = pick([6, 8].filter(s => km % s === 0)), hours = km / speed;
    return cq({ pts: 4, input: true, answer: hours,
      q: [`A bike goes ${km} km at ${speed} km each hour. How many hours?`,
        `自行车每小时 ${speed} 千米，要骑 ${km} 千米。要几小时？`],
      hints: [[`${km} ÷ ${speed}.`, `${km} ÷ ${speed}。`]],
      explain: [`${hours}.`, `${hours}。`] });
  },
  () => {
    const d = 9, q = pick([12, 13, 14, 15, 16]);
    return cq({ pts: 4, input: true, answer: q,
      q: [`${d * q} ÷ 9 = ?`, `${d * q} ÷ 9 = ？`],
      hints: [[`9 × ${q}.`, `9 × ${q}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const total = pick([63, 72, 81, 90]), people = pick([3, 9].filter(p => total % p === 0));
    return cq({ pts: 4, input: true, answer: total / people,
      q: [`${total} points shared equally by ${people} teams. Points each?`,
        `${total} 分平均分给 ${people} 队。每队几分？`],
      hints: [[`${total} ÷ ${people}.`, `${total} ÷ ${people}。`]],
      explain: [`${total / people}.`, `${total / people}。`] });
  },
  () => {
    const d = pick([4, 5, 6]), q = ri(13, 17), n = d * q;
    return cq({ pts: 4, input: true, answer: q,
      q: [`How many ${d}s make ${n}?`, `几个 ${d} 相加等于 ${n}？`],
      hints: [[`${n} ÷ ${d}.`, `${n} ÷ ${d}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 14,
    q: ['Boss: 98 ÷ 7 = ?', 'Boss：98 ÷ 7 = ？'],
    hints: [['7 × 14 = 98.', '7 × 14 = 98。']],
    explain: ['14.', '14。'] })
];

registerSeries({
  id: 'div1c', camp: true, breakEvery: 10, perRound: 20, games: ['divsprint', 'opsprint', 'twostep'],
  tag: ['Division Camp 3 · G4', '除法营 3 · 四年级'],
  name: ['2-digit ÷ 1-digit', '两位数除以一位数'],
  desc: ['Divide tens then ones; stories and missing numbers', '先分十再分一；应用与缺数'],
  lesson: LESSON_DIV1C, questions: Q_DIV1C, next: 'div2'
});
