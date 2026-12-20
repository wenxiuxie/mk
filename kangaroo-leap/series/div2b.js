// Leap G4 · 除法营 5：更难的余数与两步应用

const LESSON_DIV2B = [
  {
    title: ['3-digit with remainder', '三位数除法也有余数'],
    text: ['250 ÷ 6 = 41 remainder 4, because 6 × 41 = 246 and 250 − 246 = 4.',
      '250 ÷ 6 = 41 余 4。因为 6 × 41 = 246，250 − 246 = 4。'],
    art(el) { el.innerHTML = lessonEq('250 ÷ 6 = 41 R 4', 1); }
  },
  {
    title: ['Two steps', '两步应用'],
    text: ['Sometimes divide first, then add or subtract. Leftover children still need a boat: quotient + 1.',
      '有时先除再加减。剩下的人也要船：商 + 1。'],
    art(el) { el.innerHTML = lessonEq('n ÷ d → then + 1', 1); }
  },
  {
    title: ['Practice!', '练习！'],
    text: ['20 harder remainder and two-step division stories.',
      '20 道更难的余数与两步除法应用。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

function rem3() {
  const d = pick([3, 4, 5, 6, 7, 8, 9]);
  const q = ri(15, 48);
  const r = ri(1, d - 1);
  return { d, q, r, n: d * q + r };
}

const Q_DIV2B = [
  () => {
    const { d, q, r, n } = rem3();
    return cq({ pts: 3, input: true, answer: q,
      q: [`${n} ÷ ${d} = □ remainder ${r}. Quotient?`, `${n} ÷ ${d} = □ 余 ${r}。商是？`],
      hints: [[`${d} × ${q} = ${d * q}.`, `${d} × ${q} = ${d * q}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const { d, q, r, n } = rem3();
    return cq({ pts: 3, input: true, answer: r,
      q: [`${n} ÷ ${d} remainder?`, `${n} ÷ ${d}，余数是？`],
      hints: [[`${n} − ${d}×${q}.`, `${n} − ${d}×${q}。`]],
      explain: [`${r}.`, `${r}。`] });
  },
  () => cq({ pts: 3, input: true, answer: 4,
    q: ['250 ÷ 6. Remainder?', '250 ÷ 6，余数是？'],
    hints: [['6 × 41 = 246.', '6 × 41 = 246。']],
    explain: ['4.', '4。'] }),
  () => {
    const { d, q, r, n } = rem3();
    return cq({ pts: 4, input: true, answer: n,
      q: [`□ ÷ ${d} = ${q} remainder ${r}. □ = ?`, `□ ÷ ${d} = ${q} 余 ${r}，□ =？`],
      hints: [[`${d} × ${q} + ${r}.`, `${d} × ${q} + ${r}。`]],
      explain: [`${n}.`, `${n}。`] });
  },
  () => {
    const d = pick([5, 6, 7, 8]), q = ri(18, 36), r = ri(1, d - 1), n = d * q + r;
    return cq({ pts: 4, input: true, answer: q + 1,
      q: [`${n} students, ${d} per van. How many vans are needed?`,
        `${n} 名学生，每辆车坐 ${d} 人。至少要几辆车？`],
      hints: [[`Quotient ${q}, remainder ${r} → ${q}+1.`, `商 ${q}，余 ${r} → ${q}+1。`]],
      explain: [`${q + 1}.`, `${q + 1}。`] });
  },
  () => {
    const each = pick([6, 7, 8, 9]), full = ri(20, 35), left = ri(1, each - 1), n = each * full + left;
    return cq({ pts: 4, input: true, answer: full,
      q: [`${n} cookies, ${each} per box. How many full boxes?`,
        `${n} 块饼干，每盒 ${each} 块。能装满几盒？`],
      hints: [[`Quotient of ${n} ÷ ${each}.`, `${n} ÷ ${each} 的商。`]],
      explain: [`${full}.`, `${full}。`] });
  },
  () => {
    const each = pick([6, 7, 8, 9]), full = ri(20, 35), left = ri(1, each - 1), n = each * full + left;
    return cq({ pts: 4, input: true, answer: left,
      q: [`${n} cookies, ${each} per box. How many cookies left over?`,
        `${n} 块饼干，每盒 ${each} 块。还剩几块？`],
      hints: [[`Remainder of ${n} ÷ ${each}.`, `${n} ÷ ${each} 的余数。`]],
      explain: [`${left}.`, `${left}。`] });
  },
  () => {
    const { d, q, r, n } = rem3();
    const choices = [
      T(`${d} × ${q} + ${r} = ${n}`, `${d} × ${q} + ${r} = ${n}`),
      T(`${d} × ${q} = ${n}`, `${d} × ${q} = ${n}`),
      T(`${d} × ${r} + ${q} = ${n}`, `${d} × ${r} + ${q} = ${n}`),
      T(`${n} × ${d} = ${q}`, `${n} × ${d} = ${q}`),
      T(`${q} + ${r} = ${n}`, `${q} + ${r} = ${n}`)
    ];
    return cq({ pts: 4, choices, answer: 0,
      q: [`Which check fits ${n} ÷ ${d} = ${q} R ${r}?`,
        `${n} ÷ ${d} = ${q} 余 ${r}，哪个验算正确？`],
      hints: [['Divisor × quotient + remainder.', '除数×商+余数。']],
      explain: [`${d}×${q}+${r}=${n}.`, `${d}×${q}+${r}=${n}。`] });
  },
  () => {
    const price = pick([6, 7, 8, 9]), buy = ri(12, 20), money = price * buy + pick([1, 2, 3, 4].filter(x => x < price));
    const left = money - price * buy;
    return cq({ pts: 4, input: true, answer: buy,
      q: [`You have ${money} yuan. Each book is ${price} yuan. How many books can you buy?`,
        `有 ${money} 元，每本书 ${price} 元。最多能买几本？`],
      hints: [[`Quotient of ${money} ÷ ${price}.`, `${money} ÷ ${price} 的商。`]],
      explain: [`${buy}.`, `${buy}。`] });
  },
  () => {
    const price = pick([6, 7, 8]), buy = ri(10, 18), extra = ri(1, price - 1), money = price * buy + extra;
    return cq({ pts: 4, input: true, answer: extra,
      q: [`${money} yuan, books cost ${price} yuan. After buying as many as possible, how much money is left?`,
        `${money} 元，每本书 ${price} 元。尽量买完后还剩几元？`],
      hints: [[`Remainder of ${money} ÷ ${price}.`, `${money} ÷ ${price} 的余数。`]],
      explain: [`${extra}.`, `${extra}。`] });
  },
  () => {
    const d = pick([4, 5, 6, 8]), q = ri(20, 40), n = d * q;
    return cq({ pts: 3, input: true, answer: 0,
      q: [`${n} ÷ ${d}. Remainder?`, `${n} ÷ ${d}，余数是？`],
      hints: [['Exact division.', '正好除尽。']],
      explain: ['0.', '0。'] });
  },
  () => {
    const per = pick([8, 9, 10, 12]), days = ri(15, 24), extra = ri(1, 5), pages = per * days + extra;
    return cq({ pts: 5, input: true, answer: days + 1,
      q: [`A book has ${pages} pages. You read ${per} pages a day. How many days to finish?`,
        `一本书 ${pages} 页，每天看 ${per} 页。看完要几天（最后不够一天也算一天）？`],
      hints: [[`Quotient + 1 if there is a remainder.`, '有余数就商加 1。']],
      explain: [`${days + 1}.`, `${days + 1}。`] });
  },
  () => {
    const { d, q, r, n } = rem3();
    const { choices, answer } = numChoices(r, [d, r + 1, 0, q % 10]);
    return cq({ pts: 4, choices, answer,
      q: [`Remainder of ${n} ÷ ${d}?`, `${n} ÷ ${d} 的余数？`],
      hints: [[`${n} − ${d * q}.`, `${n} − ${d * q}。`]],
      explain: [`${r}.`, `${r}。`] });
  },
  () => {
    const boxes = pick([6, 7, 8]), each = ri(16, 28), extra = 5, total = boxes * each;
    return cq({ pts: 5, input: true, answer: each + extra,
      q: [`${total} stickers packed equally into ${boxes} boxes, then 5 more stickers are put into the first box. How many stickers are in the first box now?`,
        `${total} 张贴纸平均装进 ${boxes} 盒，再往第一盒放 5 张。现在第一盒有几张？`],
      hints: [[`${total} ÷ ${boxes} = ${each}, then + 5.`, `${total} ÷ ${boxes} = ${each}，再加 5。`]],
      explain: [`${each + extra}.`, `${each + extra}。`] });
  },
  () => {
    const d = pick([5, 6, 7]), q = ri(22, 38), r = ri(1, d - 1), n = d * q + r;
    return cq({ pts: 4, input: true, answer: d * q,
      q: [`${n} ÷ ${d}: how many were shared before the remainder?`,
        `${n} ÷ ${d}：出现余数前一共分掉多少？`],
      hints: [[`${d} × ${q}.`, `${d} × ${q}。`]],
      explain: [`${d * q}.`, `${d * q}。`] });
  },
  () => {
    const teams = pick([6, 7, 8]), each = ri(18, 30), left = ri(1, teams - 1), n = teams * each + left;
    return cq({ pts: 4, input: true, answer: each,
      q: [`${n} players split into ${teams} teams as equally as possible. How many on each team at least?`,
        `${n} 名队员尽量平均分成 ${teams} 队。每队至少几人？`],
      hints: [[`Quotient of ${n} ÷ ${teams}.`, `${n} ÷ ${teams} 的商。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => cq({ pts: 4, input: true, answer: 5,
    q: ['317 ÷ 8. Remainder?', '317 ÷ 8，余数是？'],
    hints: [['8 × 39 = 312.', '8 × 39 = 312。']],
    explain: ['5.', '5。'] }),
  () => {
    const d = 9, q = ri(20, 35), r = ri(1, 8), n = d * q + r;
    return cq({ pts: 4, input: true, answer: r,
      q: [`${n} ÷ 9. Remainder?`, `${n} ÷ 9，余数是？`],
      hints: [[`9 × ${q} = ${9 * q}.`, `9 × ${q} = ${9 * q}。`]],
      explain: [`${r}.`, `${r}。`] });
  },
  () => {
    const vans = pick([5, 6, 7]), seats = pick([8, 9]), extraPeople = ri(1, seats - 1);
    const people = vans * seats + extraPeople;
    return cq({ pts: 5, input: true, answer: vans + 1,
      q: [`${people} people, ${seats} seats per bus. How many buses?`,
        `${people} 人，每辆巴士 ${seats} 座。至少要几辆？`],
      hints: [[`${people} ÷ ${seats} has a remainder, so add 1.`, `${people} ÷ ${seats} 有余数，所以加 1。`]],
      explain: [`${vans + 1}.`, `${vans + 1}。`] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 7,
    q: ['Boss: 485 ÷ 6. Remainder?', 'Boss：485 ÷ 6，余数是？'],
    hints: [['6 × 80 = 480.', '6 × 80 = 480。']],
    explain: ['5… wait 485 − 480 = 5.', '485 − 480 = 5。'] })
];

Q_DIV2B[19] = () => cq({ pts: 5, boss: true, input: true, answer: 5,
  q: ['Boss: 485 ÷ 6. Remainder?', 'Boss：485 ÷ 6，余数是？'],
  hints: [['6 × 80 = 480, 485 − 480 = 5.', '6 × 80 = 480，485 − 480 = 5。']],
  explain: ['5.', '5。'] });

registerSeries({
  id: 'div2b', camp: true, breakEvery: 10, perRound: 20, games: ['divsprint', 'twostep', 'extraout'],
  tag: ['Division Camp 5 · G4', '除法营 5 · 四年级'],
  name: ['Hard Remainders & Two Steps', '更难余数与两步'],
  desc: ['3-digit remainders; vans, leftover money, finish-the-book days', '三位数余数；车船、剩余钱、看完要几天'],
  lesson: LESSON_DIV2B, questions: Q_DIV2B, next: 'div2c'
});
