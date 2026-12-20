// Leap G4 · 除法营 1：表内除法与平均分

const LESSON_DIV1 = [
  {
    title: ['Share equally', '平均分'],
    text: ['12 cookies shared by 3 friends. 12 ÷ 3 = 4. Each friend gets 4.',
      '12 块饼干平均分给 3 个朋友。12 ÷ 3 = 4。每人 4 块。'],
    art(el) { el.innerHTML = lessonEq('12 ÷ 3 = 4', 1); }
  },
  {
    title: ['Division undoes ×', '除法是乘法的逆运算'],
    text: ['If 4 × 6 = 24, then 24 ÷ 4 = 6 and 24 ÷ 6 = 4.',
      '如果 4 × 6 = 24，那么 24 ÷ 4 = 6，24 ÷ 6 = 4。'],
    art(el) { el.innerHTML = lessonEq('4 × 6 = 24', .2) + lessonEq('24 ÷ 4 = 6', 1.2); }
  },
  {
    title: ['Practice!', '练习！'],
    text: ['20 questions: equal shares, facts, and missing numbers.',
      '20 道：平均分、口诀、缺数。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

const Q_DIV1 = [
  () => {
    const b = pick([2, 3, 4, 5, 6]), q = ri(2, 8), a = b * q;
    return cq({ pts: 2, input: true, answer: q,
      q: [`${a} ÷ ${b} = ?`, `${a} ÷ ${b} = ？`],
      hints: [[`${b} × ${q} = ${a}.`, `${b} × ${q} = ${a}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const friends = pick([3, 4, 5, 6]), each = ri(2, 6), total = friends * each;
    return cq({ pts: 2, input: true, answer: each,
      q: [`${total} cookies shared equally by ${friends} friends. How many each?`,
        `${total} 块饼干平均分给 ${friends} 个朋友。每人几块？`],
      hints: [[`${total} ÷ ${friends}.`, `${total} ÷ ${friends}。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => {
    const g = pick([2, 3, 4, 5]), n = ri(3, 8), total = g * n;
    return cq({ pts: 2, input: true, answer: n,
      q: [`${total} stickers, ${g} on each page. How many pages?`,
        `有 ${total} 张贴纸，每页贴 ${g} 张。能贴几页？`],
      hints: [[`${total} ÷ ${g}.`, `${total} ÷ ${g}。`]],
      explain: [`${n}.`, `${n}。`] });
  },
  () => {
    const b = pick([3, 4, 5, 6, 7, 8]), q = ri(2, 7), a = b * q;
    const { choices, answer } = numChoices(q, [q + 1, q - 1, b, a - b]);
    return cq({ pts: 2, choices, answer,
      q: [`${a} ÷ ${b} = ?`, `${a} ÷ ${b} = ？`],
      hints: [[`Think ${b} times what is ${a}.`, `想：${b} 乘几等于 ${a}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => cq({ pts: 2, input: true, answer: 0,
    q: ['0 ÷ 7 = ?', '0 ÷ 7 = ？'],
    hints: [['Zero shared still gives 0.', '0 平均分还是 0。']],
    explain: ['0.', '0。'] }),
  () => {
    const a = pick([5, 6, 7, 8, 9]);
    return cq({ pts: 2, input: true, answer: a,
      q: [`${a} ÷ 1 = ?`, `${a} ÷ 1 = ？`],
      hints: [['Divide by 1: the number stays.', '除以 1，数不变。']],
      explain: [`${a}.`, `${a}。`] });
  },
  () => {
    const a = pick([4, 5, 6, 7, 8, 9]);
    return cq({ pts: 2, input: true, answer: 1,
      q: [`${a} ÷ ${a} = ?`, `${a} ÷ ${a} = ？`],
      hints: [['A number divided by itself is 1.', '一个数除以它自己得 1。']],
      explain: ['1.', '1。'] });
  },
  () => {
    const b = pick([3, 4, 5, 6, 7]), q = ri(3, 8), a = b * q;
    return cq({ pts: 3, input: true, answer: b,
      q: [`${a} ÷ □ = ${q}. □ = ?`, `${a} ÷ □ = ${q}，□ =？`],
      hints: [[`${a} ÷ ${q} = ${b}.`, `${a} ÷ ${q} = ${b}。`]],
      explain: [`${b}.`, `${b}。`] });
  },
  () => {
    const b = pick([3, 4, 5, 6, 8]), q = ri(2, 8);
    return cq({ pts: 3, input: true, answer: b * q,
      q: [`□ ÷ ${b} = ${q}. □ = ?`, `□ ÷ ${b} = ${q}，□ =？`],
      hints: [[`${b} × ${q}.`, `${b} × ${q}。`]],
      explain: [`${b * q}.`, `${b * q}。`] });
  },
  () => {
    const choices = [
      T('Each child gets the same number', '每个孩子分到同样多'),
      T('Give all to one child', '全给一个孩子'),
      T('Add the numbers', '把数加起来'),
      T('Multiply first always', '永远先乘'),
      T('Cannot share', '不能分')
    ];
    return cq({ pts: 3, choices, answer: 0,
      q: ['18 ÷ 3 = 6. What does this mean?', '18 ÷ 3 = 6 表示什么？'],
      hints: [['Equal share.', '平均分。']],
      explain: ['Each of 3 children gets 6.', '3 个孩子每人 6 个。'] });
  },
  () => {
    const b = pick([4, 5, 6, 7, 8, 9]), q = ri(3, 9), a = b * q;
    return cq({ pts: 3, input: true, answer: q,
      q: [`What number times ${b} is ${a}?`, `几乘 ${b} 等于 ${a}？`],
      hints: [[`${a} ÷ ${b}.`, `${a} ÷ ${b}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const rows = pick([3, 4, 5]), cols = ri(4, 8), total = rows * cols;
    return cq({ pts: 3, input: true, answer: cols,
      q: [`${total} chairs in ${rows} equal rows. How many in each row?`,
        `${total} 把椅子排成 ${rows} 排，每排一样多。每排几把？`],
      hints: [[`${total} ÷ ${rows}.`, `${total} ÷ ${rows}。`]],
      explain: [`${cols}.`, `${cols}。`] });
  },
  () => {
    const b = pick([6, 7, 8, 9]), q = ri(4, 9), a = b * q;
    const { choices, answer } = numChoices(q, [q + 2, b, q - 1, Math.floor(a / (b + 1))]);
    return cq({ pts: 3, choices, answer,
      q: [`${a} ÷ ${b} = ?`, `${a} ÷ ${b} = ？`],
      hints: [[`${b} × ${q} = ${a}.`, `${b} × ${q} = ${a}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const q = ri(3, 8), b = pick([3, 4, 5, 6]);
    return cq({ pts: 3, input: true, answer: q,
      q: [`${b} × □ = ${b * q}. □ = ?`, `${b} × □ = ${b * q}，□ =？`],
      hints: [[`Divide: ${b * q} ÷ ${b}.`, `用除法：${b * q} ÷ ${b}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const half = pick([6, 8, 9, 10, 12]);
    return cq({ pts: 3, input: true, answer: half,
      q: [`Half of ${half * 2} is ${half * 2} ÷ 2. What is it?`,
        `${half * 2} 的一半是 ${half * 2} ÷ 2。是多少？`],
      hints: [[`${half * 2} ÷ 2.`, `${half * 2} ÷ 2。`]],
      explain: [`${half}.`, `${half}。`] });
  },
  () => {
    const choices = [
      T('24 ÷ 6', '24 ÷ 6'), T('24 − 6', '24 − 6'), T('24 + 6', '24 + 6'),
      T('24 × 6', '24 × 6'), T('6 − 24', '6 − 24')
    ];
    return cq({ pts: 3, choices, answer: 0,
      q: ['24 apples, 6 in each bag. Which calculation finds the bags?',
        '24 个苹果，每袋 6 个。哪个算式能求出袋数？'],
      hints: [['Grouping: divide.', '按份来分：用除法。']],
      explain: ['24 ÷ 6.', '24 ÷ 6。'] });
  },
  () => {
    const b = pick([4, 5, 7, 8]), q = ri(5, 9), a = b * q;
    return cq({ pts: 4, input: true, answer: a,
      q: [`If ${a} ÷ ${b} = ${q}, what is ${b} × ${q}?`,
        `已知 ${a} ÷ ${b} = ${q}，那么 ${b} × ${q} 是多少？`],
      hints: [['Multiplication checks division.', '乘法可以验算除法。']],
      explain: [`${a}.`, `${a}。`] });
  },
  () => {
    const n = pick([18, 24, 30, 36]), d = pick([2, 3, 6].filter(x => n % x === 0));
    return cq({ pts: 4, input: true, answer: n / d,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`Use the ${d} times table.`, `用 ${d} 的乘法口诀。`]],
      explain: [`${n / d}.`, `${n / d}。`] });
  },
  () => {
    const kids = pick([4, 5, 6]), each = ri(3, 7), total = kids * each;
    const { choices, answer } = numChoices(each, [kids, total - kids, each + 1, each * 2]);
    return cq({ pts: 4, choices, answer,
      q: [`${total} pencils for ${kids} children, shared equally. How many each?`,
        `${total} 支铅笔平均分给 ${kids} 个孩子。每人几支？`],
      hints: [[`${total} ÷ ${kids}.`, `${total} ÷ ${kids}。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 7,
    q: ['Boss: 56 ÷ 8 = ?', 'Boss：56 ÷ 8 = ？'],
    hints: [['8 × 7 = 56.', '8 × 7 = 56。']],
    explain: ['7.', '7。'] })
];

registerSeries({
  id: 'div1', camp: true, breakEvery: 10, perRound: 20, games: ['divsprint', 'opsprint', 'blankdial'],
  tag: ['Division Camp 1 · G4', '除法营 1 · 四年级'],
  name: ['Equal Shares & Facts', '平均分与表内除法'],
  desc: ['Share equally; use times tables to divide', '平均分；用乘法口诀做除法'],
  lesson: LESSON_DIV1, questions: Q_DIV1, next: 'div1b'
});
