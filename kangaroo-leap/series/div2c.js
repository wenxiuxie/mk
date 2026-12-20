// Leap G4 · 除法营 6：除数是整十 / 两位数（更难）

const LESSON_DIV2C = [
  {
    title: ['Divide by tens', '除数是整十'],
    text: ['80 ÷ 20 = 4, because 20 × 4 = 80. Think of how many twenties make 80.',
      '80 ÷ 20 = 4，因为 20 × 4 = 80。想：几个 20 是 80。'],
    art(el) { el.innerHTML = lessonEq('80 ÷ 20 = 4', 1); }
  },
  {
    title: ['Two-digit divisor', '除数是两位数'],
    text: ['96 ÷ 12 = 8, because 12 × 8 = 96. Use a times-table guess, then check.',
      '96 ÷ 12 = 8，因为 12 × 8 = 96。先用口诀试商，再验算。'],
    art(el) { el.innerHTML = lessonEq('96 ÷ 12 = 8', 1); }
  },
  {
    title: ['Practice!', '练习！'],
    text: ['20 harder questions: ÷10, ÷20, ÷ two-digit numbers, stories.',
      '20 道更难：除以 10、整十、两位数、应用题。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

function twoDigitDiv() {
  const d = pick([11, 12, 13, 14, 15, 16, 18, 20, 24, 25]);
  const q = ri(3, 9);
  return { d, q, n: d * q };
}

const Q_DIV2C = [
  () => cq({ pts: 3, input: true, answer: 4,
    q: ['80 ÷ 20 = ?', '80 ÷ 20 = ？'],
    hints: [['20 × 4 = 80.', '20 × 4 = 80。']],
    explain: ['4.', '4。'] }),
  () => {
    const d = pick([10, 20, 30, 40, 50]), q = ri(3, 9), n = d * q;
    return cq({ pts: 3, input: true, answer: q,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${n}.`, `${d} × ${q} = ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => cq({ pts: 3, input: true, answer: 8,
    q: ['96 ÷ 12 = ?', '96 ÷ 12 = ？'],
    hints: [['12 × 8 = 96.', '12 × 8 = 96。']],
    explain: ['8.', '8。'] }),
  () => {
    const { d, q, n } = twoDigitDiv();
    return cq({ pts: 3, input: true, answer: q,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${n}.`, `${d} × ${q} = ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const { d, q, n } = twoDigitDiv();
    const { choices, answer } = numChoices(q, [q + 1, q - 1, d % 10, n - d]);
    return cq({ pts: 3, choices, answer,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`Guess a quotient, then multiply.`, '先试商，再相乘。']],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const d = pick([12, 15, 16, 18, 24]), q = ri(4, 8);
    return cq({ pts: 4, input: true, answer: d * q,
      q: [`□ ÷ ${d} = ${q}. □ = ?`, `□ ÷ ${d} = ${q}，□ =？`],
      hints: [[`${d} × ${q}.`, `${d} × ${q}。`]],
      explain: [`${d * q}.`, `${d * q}。`] });
  },
  () => {
    const d = pick([12, 14, 15, 16, 18]), q = ri(4, 9), n = d * q;
    return cq({ pts: 4, input: true, answer: d,
      q: [`${n} ÷ □ = ${q}. □ = ?`, `${n} ÷ □ = ${q}，□ =？`],
      hints: [[`${n} ÷ ${q}.`, `${n} ÷ ${q}。`]],
      explain: [`${d}.`, `${d}。`] });
  },
  () => {
    const per = pick([12, 15, 16, 18, 20]), groups = ri(4, 8), total = per * groups;
    return cq({ pts: 4, input: true, answer: groups,
      q: [`${total} students, ${per} on each team. How many teams?`,
        `${total} 名学生，每队 ${per} 人。能分成几队？`],
      hints: [[`${total} ÷ ${per}.`, `${total} ÷ ${per}。`]],
      explain: [`${groups}.`, `${groups}。`] });
  },
  () => {
    const d = 10, n = pick([50, 70, 90, 120, 150, 180]);
    return cq({ pts: 3, input: true, answer: n / 10,
      q: [`${n} ÷ 10 = ?`, `${n} ÷ 10 = ？`],
      hints: [['Drop one zero.', '去掉一个 0。']],
      explain: [`${n / 10}.`, `${n / 10}。`] });
  },
  () => {
    const d = pick([20, 25, 30]), q = ri(4, 8), n = d * q;
    return cq({ pts: 4, input: true, answer: q,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q} = ${n}.`, `${d} × ${q} = ${n}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => cq({ pts: 4, input: true, answer: 7,
    q: ['105 ÷ 15 = ?', '105 ÷ 15 = ？'],
    hints: [['15 × 7 = 105.', '15 × 7 = 105。']],
    explain: ['7.', '7。'] }),
  () => {
    const { d, q, n } = twoDigitDiv();
    return cq({ pts: 4, input: true, answer: n,
      q: [`If ${n} ÷ ${d} = ${q}, what is ${d} × ${q}?`,
        `若 ${n} ÷ ${d} = ${q}，${d} × ${q} = ？`],
      hints: [['Check with multiplication.', '用乘法验算。']],
      explain: [`${n}.`, `${n}。`] });
  },
  () => {
    const d = pick([11, 12, 13, 14]), q = ri(5, 9), n = d * q;
    const { choices, answer } = numChoices(q, [q + 2, q - 2 > 0 ? q - 2 : q + 3, d, n - q]);
    return cq({ pts: 4, choices, answer,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${q}.`, `${d} × ${q}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const boxes = pick([12, 15, 16, 18]), each = ri(4, 8), total = boxes * each;
    return cq({ pts: 4, input: true, answer: each,
      q: [`${total} eggs, ${boxes} per box. How many boxes?`,
        `${total} 个鸡蛋，每盒 ${boxes} 个。能装几盒？`],
      hints: [[`${total} ÷ ${boxes}.`, `${total} ÷ ${boxes}。`]],
      explain: [`${each}.`, `${each}。`] });
  },
  () => cq({ pts: 4, input: true, answer: 6,
    q: ['144 ÷ 24 = ?', '144 ÷ 24 = ？'],
    hints: [['24 × 6 = 144.', '24 × 6 = 144。']],
    explain: ['6.', '6。'] }),
  () => {
    const d = pick([20, 25]), q = ri(5, 9), r = ri(1, d - 1), n = d * q + r;
    return cq({ pts: 5, input: true, answer: r,
      q: [`${n} ÷ ${d}. Remainder?`, `${n} ÷ ${d}，余数是？`],
      hints: [[`${d} × ${q} = ${d * q}.`, `${d} × ${q} = ${d * q}。`]],
      explain: [`${r}.`, `${r}。`] });
  },
  () => {
    const d = pick([12, 15, 16]), q = ri(4, 8), r = ri(1, d - 1), n = d * q + r;
    return cq({ pts: 5, input: true, answer: q,
      q: [`${n} ÷ ${d} = □ remainder ${r}. Quotient?`, `${n} ÷ ${d} = □ 余 ${r}。商是？`],
      hints: [[`${d} × ${q} = ${d * q}.`, `${d} × ${q} = ${d * q}。`]],
      explain: [`${q}.`, `${q}。`] });
  },
  () => {
    const km = pick([120, 150, 180, 200]), speed = pick([20, 25, 30].filter(s => km % s === 0));
    return cq({ pts: 4, input: true, answer: km / speed,
      q: [`A car goes ${km} km at ${speed} km/h. How many hours?`,
        `汽车每小时 ${speed} 千米，开 ${km} 千米。要几小时？`],
      hints: [[`${km} ÷ ${speed}.`, `${km} ÷ ${speed}。`]],
      explain: [`${km / speed}.`, `${km / speed}。`] });
  },
  () => {
    const n = pick([200, 240, 300, 360]), d = pick([20, 24, 25, 30].filter(x => n % x === 0));
    return cq({ pts: 5, input: true, answer: n / d,
      q: [`${n} ÷ ${d} = ?`, `${n} ÷ ${d} = ？`],
      hints: [[`${d} × ${n / d} = ${n}.`, `${d} × ${n / d} = ${n}。`]],
      explain: [`${n / d}.`, `${n / d}。`] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 9,
    q: ['Boss: 216 ÷ 24 = ?', 'Boss：216 ÷ 24 = ？'],
    hints: [['24 × 9 = 216.', '24 × 9 = 216。']],
    explain: ['9.', '9。'] })
];

registerSeries({
  id: 'div2c', camp: true, breakEvery: 10, perRound: 20, games: ['divsprint', 'opsprint', 'blankdial'],
  tag: ['Division Camp 6 · G4', '除法营 6 · 四年级'],
  name: ['÷ Tens & 2-digit Divisors', '除以整十与两位数'],
  desc: ['Harder: ÷10, ÷20, ÷ two-digit numbers', '更难：除以 10、整十、两位数除数'],
  lesson: LESSON_DIV2C, questions: Q_DIV2C, next: null
});
