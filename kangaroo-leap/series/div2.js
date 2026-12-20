// Leap G4 · 除法营 4：三位数除以一位数（更难）

const LESSON_DIV2 = [
  {
    title: ['Hundreds, tens, ones', '先分百、再分十、再分一'],
    text: ['246 ÷ 3: 2 hundreds ÷ 3 is not enough, so 24 tens ÷ 3 = 8 tens, 6 ÷ 3 = 2. Answer 82.',
      '246 ÷ 3：百位 2 不够除，看成 24 个十 ÷ 3 = 8 个十，6 ÷ 3 = 2。得 82。'],
    art(el) { el.innerHTML = lessonEq('246 ÷ 3 = 82', 1); }
  },
  {
    title: ['Zero in the quotient', '商中间有 0'],
    text: ['208 ÷ 2 = 104. Tens digit 0: write 0 in the tens place of the quotient.',
      '208 ÷ 2 = 104。十位是 0，商的十位要写 0。'],
    art(el) { el.innerHTML = lessonEq('208 ÷ 2 = 104', 1); }
  },
  {
    title: ['Harder practice!', '更难的练习！'],
    text: ['20 questions: 3-digit ÷ 1-digit, zeros, missing numbers, stories.',
      '20 道：三位数÷一位数、商中有 0、缺数、应用。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

function threeDiv() {
  const d = pick([2, 3, 4, 5, 6, 7, 8, 9]);
  const q = ri(21, 89);
  return { d, q, n: d * q };
}

const Q_DIV2 = [
  () => {
    const { d, q, n } = threeDiv();
    return cq({ pts: 3, input: true, answer: q,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${n}.`, `${d} × ${q} = ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => cq({ pts: 3, input: true, answer: 82,
    q: ['246 ÷ 3 = ?', '246 ÷ 3 = ？'],
    hints: [['24 tens ÷ 3 = 8 tens, then 6 ÷ 3.', '24 个十÷3=8 个十，再 6÷3。']],
    explain: ['82.', '82。'] }),
  () => cq({ pts: 3, input: true, answer: 104,
    q: ['208 ÷ 2 = ?', '208 ÷ 2 = ？'],
    hints: [['Tens digit of the quotient is 0.', '商的十位是 0。']],
    explain: ['104.', '104。'] }),
  () => {
    const d = pick([3, 4, 5, 6]), q = pick([102, 103, 105, 108, 120, 140]);
    const n = d * q;
    if (n > 999) return Q_DIV2[0]();
    return cq({ pts: 4, input: true, answer: q,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`Watch for a 0 in the quotient.`, '注意商中间可能有 0。']],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const { d, q, n } = threeDiv();
    const { choices, answer } = numChoices(q, [q + 10, q - 1, q + 1, Math.floor(n / (d + 1))]);
    return cq({ pts: 3, choices, answer,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`Divide from the left.`, '从高位除起。']],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const d = pick([4, 5, 6, 7, 8]), q = ri(25, 48), n = d * q;
    return cq({ pts: 4, input: true, answer: q,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${n}.`, `${d} × ${q} = ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const boxes = pick([4, 5, 6, 7, 8]), each = ri(24, 48), total = boxes * each;
    return cq({ pts: 4, input: true, answer: each,
      q: [`${total} pencils packed equally into ${boxes} boxes. How many in each box?`,
        `${total} 支铅笔平均装进 ${boxes} 盒。每盒几支？`],
      hints: [[`${total} ÷ ${boxes}.`, `${total} ÷ ${boxes}。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => {
    const d = pick([3, 4, 5, 6, 8]), q = ri(30, 70);
    return cq({ pts: 4, input: true, answer: d * q,
      q: [`□ ÷ ${d} = ${q}. □ = ?`, `□ ÷ ${d} = ${q}，□ =？`],
      hints: [[`${d} × ${q}.`, `${d} × ${q}。`]],
      explain: [`${d * q}.`, `${d * q}。`] });
  },
  () => {
    const d = pick([4, 5, 6, 8]), q = ri(22, 45), n = d * q;
    return cq({ pts: 4, input: true, answer: d,
      q: [`${n} ÷ □ = ${q}. □ = ?`, `${n} ÷ □ = ${q}，□ =？`],
      hints: [[`${n} ÷ ${q}.`, `${n} ÷ ${q}。`]],
      explain: [`${d}.`, `${d}。`] });
  },
  () => cq({ pts: 4, input: true, answer: 75,
    q: ['300 ÷ 4 = ?', '300 ÷ 4 = ？'],
    hints: [['30 tens ÷ 4 = 7 tens remainder 2 tens = 20, then 20 ÷ 4 = 5.', '30 个十÷4 商 7 余 2 个十，再 20÷4=5。']],
    explain: ['75.', '75。'] }),
  () => {
    const n = pick([360, 420, 480, 540, 630, 720]);
    const d = pick([3, 4, 5, 6, 8, 9].filter(x => n % x === 0));
    return cq({ pts: 4, input: true, answer: n / d,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${n / d} = ${n}.`, `${d} × ${n / d} = ${n}。`]],
      explain: [`${n / d}.`, `${n / d}。`] });
  },
  () => {
    const days = pick([6, 7, 8, 9]), per = ri(28, 45), total = days * per;
    return cq({ pts: 4, input: true, answer: days,
      q: [`${total} pages, ${per} pages a day. How many days?`,
        `一本书 ${total} 页，每天看 ${per} 页。几天看完？`],
      hints: [[`${total} ÷ ${per}.`, `${total} ÷ ${per}。`]],
      explain: [`${days}.`, `${days}。`] });
  },
  () => {
    const { d, q, n } = threeDiv();
    return cq({ pts: 4, input: true, answer: n,
      q: [`Check: ${n} ÷ ${d} = ${q}. Then ${d} × ${q} = ?`,
        `验算：${n} ÷ ${d} = ${q}。那么 ${d} × ${q} = ？`],
      hints: [['Product = dividend.', '积等于被除数。']],
      explain: [`${n}.`, `${n}。`] });
  },
  () => cq({ pts: 4, input: true, answer: 102,
    q: ['408 ÷ 4 = ?', '408 ÷ 4 = ？'],
    hints: [['4 hundreds ÷ 4 = 1, 0 tens, 8 ÷ 4 = 2.', '4 个百÷4=1，十位商 0，8÷4=2。']],
    explain: ['102.', '102。'] }),
  () => {
    const d = 9, q = ri(24, 48), n = d * q;
    return cq({ pts: 4, input: true, answer: q,
      q: [`${n} ÷ 9 = ?`, `${n} ÷ 9 = ？`],
      hints: [[`9 × ${q}.`, `9 × ${q}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const each = ri(25, 40), bags = pick([6, 7, 8]), total = each * bags;
    return cq({ pts: 4, input: true, answer: bags,
      q: [`${total} oranges, ${each} in each bag. How many bags?`,
        `${total} 个橙子，每袋 ${each} 个。能装几袋？`],
      hints: [[`${total} ÷ ${each}.`, `${total} ÷ ${each}。`]],
      explain: [`${bags}.`, `${bags}。`] });
  },
  () => {
    const n = 0, d = pick([3, 5, 7, 8]);
    return cq({ pts: 3, input: true, answer: 0,
      q: [`0 ÷ ${d} = ?`, `0 ÷ ${d} = ？`],
      hints: [['Zero divided by a nonzero number is 0.', '0 除以任何不是 0 的数得 0。']],
      explain: ['0.', '0。'] });
  },
  () => {
    const { d, q, n } = threeDiv();
    const { choices, answer } = numChoices(q, [q + 8, q - 10 > 0 ? q - 10 : q + 3, d * 10, n - d]);
    return cq({ pts: 5, choices, answer,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`Estimate first: ${d} × ? ≈ ${n}.`, `先估：${d} × ？ ≈ ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const rows = pick([6, 7, 8, 9]), cols = ri(28, 42), total = rows * cols;
    return cq({ pts: 5, input: true, answer: cols,
      q: [`${total} seats in ${rows} equal rows. Seats per row?`,
        `${total} 个座位，平均 ${rows} 排。每排几个？`],
      hints: [[`${total} ÷ ${rows}.`, `${total} ÷ ${rows}。`]],
      explain: [`${cols}.`, `${cols}。`] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 108,
    q: ['Boss: 756 ÷ 7 = ?', 'Boss：756 ÷ 7 = ？'],
    hints: [['7 × 108 = 756.', '7 × 108 = 756。']],
    explain: ['108.', '108。'] })
];

registerSeries({
  id: 'div2', camp: true, breakEvery: 10, perRound: 20, games: ['divsprint', 'opsprint', 'blankdial'],
  tag: ['Division Camp 4 · G4', '除法营 4 · 四年级'],
  name: ['3-digit ÷ 1-digit', '三位数除以一位数'],
  desc: ['Harder: hundreds–tens–ones, zeros in the quotient', '更难：从高位除起，商中间有 0'],
  lesson: LESSON_DIV2, questions: Q_DIV2, next: 'div2b'
});
