// Leap G4 · 除法营 2：有余数的除法

const LESSON_DIV1B = [
  {
    title: ['Leftovers', '分不完就有余数'],
    text: ['17 ÷ 5 = 3 remainder 2. 5 × 3 = 15, and 17 − 15 = 2.',
      '17 ÷ 5 = 3 余 2。5 × 3 = 15，17 − 15 = 2。'],
    art(el) { el.innerHTML = lessonEq('17 ÷ 5 = 3 R 2', 1); }
  },
  {
    title: ['Remainder < divisor', '余数要比除数小'],
    text: ['The remainder must be smaller than the divisor. 2 < 5 is OK; 5 or more is not finished.',
      '余数必须比除数小。2 < 5 可以；余 5 或更多说明还没分完。'],
    art(el) { el.innerHTML = lessonEq('remainder < divisor', 1); }
  },
  {
    title: ['Practice!', '练习！'],
    text: ['20 questions: quotient, remainder, and check.',
      '20 道：商、余数、验算。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

function remTriple() {
  const d = pick([3, 4, 5, 6, 7, 8]), q = ri(2, 8), r = ri(1, d - 1);
  return { d, q, r, n: d * q + r };
}

const Q_DIV1B = [
  () => {
    const { d, q, r, n } = remTriple();
    return cq({ pts: 2, input: true, answer: q,
      q: [`${n} ÷ ${d} = □ remainder ${r}. Quotient □?`, `${n} ÷ ${d} = □ 余 ${r}。商 □ 是？`],
      hints: [[`${d} × ${q} = ${d * q}, leftover ${r}.`, `${d} × ${q} = ${d * q}，余 ${r}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    return cq({ pts: 2, input: true, answer: r,
      q: [`${n} ÷ ${d} = ${q} remainder □. Remainder?`, `${n} ÷ ${d} = ${q} 余 □。余数是？`],
      hints: [[`${n} − ${d * q}.`, `${n} − ${d * q}。`]],
      explain: [`${r}.`, `${r}。`] });
  },
  () => {
    const d = pick([4, 5, 6, 7]), r = ri(1, d - 1);
    const { choices, answer } = strChoices(String(r), [String(d), String(d + 1), String(d + 2), String(r + d)], 5, i => String(d + i + 2));
    return cq({ pts: 3, choices, answer,
      q: [`Which remainder is possible when dividing by ${d}?`, `除以 ${d} 时，哪个余数是可能的？`],
      hints: [[`Remainder must be less than ${d}.`, `余数必须小于 ${d}。`]],
      explain: [`${r} < ${d}.`, `${r} < ${d}。`] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    const good = `${q} R ${r}`;
    const { choices, answer } = strChoices(good, [`${q} R ${r + 1}`, `${q + 1} R ${r}`, `${q} R 0`, `${r} R ${q}`], 5, i => `${q} R ${Math.min(d - 1, (r + i) % d || 1)}`);
    return cq({ pts: 3, choices, answer,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${d * q}.`, `${d} × ${q} = ${d * q}。`]],
      explain: [`${q} remainder ${r}.`, `${q} 余 ${r}。`] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    return cq({ pts: 3, input: true, answer: d * q,
      q: [`${n} ÷ ${d}: how many are shared before the leftover?`, `${n} ÷ ${d}：余数之前一共分掉多少？`],
      hints: [[`${d} × ${q}.`, `${d} × ${q}。`]],
      explain: [`${d * q}.`, `${d * q}。`] });
  },
  () => {
    const bags = pick([4, 5, 6]), each = ri(3, 6), left = ri(1, bags - 1), n = bags * each + left;
    return cq({ pts: 3, input: true, answer: left,
      q: [`${n} apples, ${bags} per bag. How many apples left over?`,
        `${n} 个苹果，每袋装 ${bags} 个。还剩几个装不满？`],
      hints: [[`${n} ÷ ${bags} leaves a remainder.`, `${n} ÷ ${bags} 有余数。`]],
      explain: [`${left}.`, `${left}。`] });
  },
  () => {
    const bags = pick([4, 5, 6]), each = ri(3, 6), left = ri(1, bags - 1), n = bags * each + left;
    return cq({ pts: 3, input: true, answer: each,
      q: [`${n} apples, ${bags} per bag. How many full bags?`,
        `${n} 个苹果，每袋装 ${bags} 个。能装满几袋？`],
      hints: [[`Quotient of ${n} ÷ ${bags}.`, `${n} ÷ ${bags} 的商。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    return cq({ pts: 3, input: true, answer: n,
      q: [`□ ÷ ${d} = ${q} remainder ${r}. □ = ?`, `□ ÷ ${d} = ${q} 余 ${r}，□ =？`],
      hints: [[`${d} × ${q} + ${r}.`, `${d} × ${q} + ${r}。`]],
      explain: [`${n}.`, `${n}。`] });
  },
  () => {
    const d = pick([5, 6, 7, 8]);
    const choices = [
      T(`Remainder ${d}`, `余 ${d}`), T(`Remainder ${d - 1}`, `余 ${d - 1}`),
      T('Remainder 0 only', '只能余 0'), T(`Remainder ${d - 2}`, `余 ${d - 2}`),
      T('Any remainder', '余数随便')
    ];
    return cq({ pts: 4, choices, answer: 0,
      q: [`Which remainder is NOT allowed when dividing by ${d}?`, `除以 ${d} 时，哪个余数不允许？`],
      hints: [[`The remainder must be smaller than the divisor.`, `余数必须比除数小。`]],
      explain: [`Remainder ${d} is not allowed, because the remainder must be smaller than ${d}.`, `不能余 ${d}，因为余数必须比 ${d} 小。`] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    return cq({ pts: 4, input: true, answer: d,
      q: [`${n} = ${d} × ${q} + ${r}. What is the divisor if we write ${n} ÷ □ = ${q} R ${r}?`,
        `${n} = ${d} × ${q} + ${r}。写成 ${n} ÷ □ = ${q} 余 ${r}，除数 □ 是？`],
      hints: [[`The number you multiply is the divisor.`, `相乘的那个数就是除数。`]],
      explain: [`${d}.`, `${d}。`] });
  },
  () => {
    const kids = pick([4, 5, 6]), each = ri(3, 5), left = ri(1, kids - 1), n = kids * each + left;
    return cq({ pts: 4, input: true, answer: each,
      q: [`${n} stickers shared by ${kids} children as equally as possible. How many does each child get?`,
        `${n} 张贴纸尽量平均分给 ${kids} 个孩子。每人先分到几张？`],
      hints: [[`Quotient of ${n} ÷ ${kids}.`, `${n} ÷ ${kids} 的商。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => {
    const kids = pick([4, 5, 6]), each = ri(3, 5), left = ri(1, kids - 1), n = kids * each + left;
    return cq({ pts: 4, input: true, answer: left,
      q: [`${n} stickers, ${kids} children, as equal as possible. How many stickers left?`,
        `${n} 张贴纸尽量平均分给 ${kids} 个孩子。还剩几张？`],
      hints: [[`Remainder of ${n} ÷ ${kids}.`, `${n} ÷ ${kids} 的余数。`]],
      explain: [`${left}.`, `${left}。`] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    const choices = [
      T(`${d} × ${q} + ${r} = ${n}`, `${d} × ${q} + ${r} = ${n}`),
      T(`${d} × ${q} = ${n}`, `${d} × ${q} = ${n}`),
      T(`${d} + ${q} + ${r} = ${n}`, `${d} + ${q} + ${r} = ${n}`),
      T(`${n} × ${d} = ${q}`, `${n} × ${d} = ${q}`),
      T(`${q} − ${r} = ${d}`, `${q} − ${r} = ${d}`)
    ];
    return cq({ pts: 4, choices, answer: 0,
      q: [`Which check is correct for ${n} ÷ ${d} = ${q} R ${r}?`,
        `${n} ÷ ${d} = ${q} 余 ${r}，哪个验算正确？`],
      hints: [['Divisor × quotient + remainder = dividend.', '除数 × 商 + 余数 = 被除数。']],
      explain: [`${d} × ${q} + ${r} = ${n}.`, `${d} × ${q} + ${r} = ${n}。`] });
  },
  () => {
    const d = pick([4, 5, 6]), q = ri(3, 7), n = d * q;
    return cq({ pts: 3, input: true, answer: 0,
      q: [`${n} ÷ ${d} has remainder ?`, `${n} ÷ ${d} 的余数是？`],
      hints: [['It divides evenly.', '正好除尽。']],
      explain: ['0.', '0。'] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    return cq({ pts: 4, input: true, answer: q + 1,
      q: [`${n} children, ${d} per boat. How many boats are needed (leftover children still need a boat)?`,
        `${n} 个孩子，每船坐 ${d} 人。一共需要几条船（剩下的人也要一条船）？`],
      hints: [[`Quotient ${q}, remainder ${r}, so ${q}+1 boats.`, `商 ${q}，余 ${r}，所以要 ${q}+1 条船。`]],
      explain: [`${q + 1}.`, `${q + 1}。`] });
  },
  () => {
    const d = 7, n = pick([16, 18, 20, 22, 25, 30]);
    return cq({ pts: 4, input: true, answer: n % d,
      q: [`${n} ÷ 7. What is the remainder?`, `${n} ÷ 7，余数是？`],
      hints: [[`7 × ${Math.floor(n / 7)} = ${7 * Math.floor(n / 7)}.`, `7 × ${Math.floor(n / 7)} = ${7 * Math.floor(n / 7)}。`]],
      explain: [`${n % 7}.`, `${n % 7}。`] });
  },
  () => {
    const { d, q, r, n } = remTriple();
    const { choices, answer } = numChoices(r, [d, r + 1, 0, q]);
    return cq({ pts: 4, choices, answer,
      q: [`Remainder of ${n} ÷ ${d}?`, `${n} ÷ ${d} 的余数？`],
      hints: [[`${n} − ${d}×${q}.`, `${n} − ${d}×${q}。`]],
      explain: [`${r}.`, `${r}。`] });
  },
  () => {
    const d = pick([4, 5, 6, 8]), q = ri(4, 8), r = ri(1, d - 1);
    return cq({ pts: 4, input: true, answer: r,
      q: [`A number is ${d} × ${q} + ${r}. Remainder when divided by ${d}?`,
        `一个数等于 ${d} × ${q} + ${r}。除以 ${d} 余几？`],
      hints: [[`The added ${r} is the remainder.`, `加上的 ${r} 就是余数。`]],
      explain: [`${r}.`, `${r}。`] });
  },
  () => cq({ pts: 4, choices: [
      T('Remainder must be < divisor', '余数必须小于除数'),
      T('Remainder can equal divisor', '余数可以等于除数'),
      T('Remainder can be bigger', '余数可以更大'),
      T('No remainder ever', '永远没有余数'),
      T('Remainder is always 1', '余数永远是 1')
    ], answer: 0,
    q: ['Which rule about remainders is true?', '关于余数，哪一句正确？'],
    hints: [['If remainder ≥ divisor, you can share again.', '余数 ≥ 除数，还能再分。']],
    explain: ['Remainder < divisor.', '余数小于除数。'] }),
  () => cq({ pts: 5, boss: true, input: true, answer: 3,
    q: ['Boss: 29 ÷ 6. Remainder?', 'Boss：29 ÷ 6，余数是？'],
    hints: [['6 × 4 = 24, 29 − 24 = 5… wait 29 − 24 = 5, and 5 < 6.', '6 × 4 = 24，29 − 24 = 5。']],
    explain: ['Wait: 6×4=24, remainder 5. Check: 29÷6 remainder is 5, not 3.', '验算：29÷6 余 5。'] })
];

// Boss was written wrong above — fix to remainder 5
Q_DIV1B[19] = () => cq({ pts: 5, boss: true, input: true, answer: 5,
  q: ['Boss: 29 ÷ 6. Remainder?', 'Boss：29 ÷ 6，余数是？'],
  hints: [['6 × 4 = 24, 29 − 24 = 5.', '6 × 4 = 24，29 − 24 = 5。']],
  explain: ['5.', '5。'] });

registerSeries({
  id: 'div1b', camp: true, breakEvery: 10, perRound: 20, games: ['divsprint', 'blankdial', 'opsprint'],
  tag: ['Division Camp 2 · G4', '除法营 2 · 四年级'],
  name: ['Division with Remainders', '有余数的除法'],
  desc: ['Quotient, remainder, leftover stories', '商、余数、分不完的故事'],
  lesson: LESSON_DIV1B, questions: Q_DIV1B, next: 'div1c'
});
