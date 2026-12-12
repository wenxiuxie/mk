// Leap G4 · 等价分数加练 4（继续薄弱巩固：不止 1/2 族）

const LESSON_FRAC2E = [
  {
    title: ['More families', '更多家族'],
    text: ['Not only halves: 1/3=2/6=3/9, 2/3=4/6, 3/4=6/8=9/12.',
      '不止一半：1/3=2/6=3/9，2/3=4/6，3/4=6/8=9/12。'],
    art(el) {
      el.innerHTML = `<div class="pics">${fBar(3, 1)} ${fBar(9, 3)}</div>` + lessonEq('1/3 = 3/9', 1.2);
    }
  },
  {
    title: ['Find the missing number', '找方框里的数'],
    text: ['a/b = □/d means multiply top and bottom by the same number.',
      'a/b = □/d 就是上下同乘同一个数。'],
    art(el) { el.innerHTML = lessonEq('2/3 = □/12', 1); }
  },
  {
    title: ['Practice!', '加练！'],
    text: ['20 more equivalent-fraction questions, mixed families.',
      '再练 20 道等价分数，多个家族混着练。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

const Q_FRAC2E = [
  () => {
    const k = pick([2, 3, 4]), n = k, d = 2 * k;
    const { choices, answer } = strChoices('1/2', ['1/3', '1/4', '2/3', '3/4', `${n}/${d + 1}`], 5, i => `1/${2 + i}`);
    return cq({ pts: 3, choices, answer,
      q: [`Which equals ${n}/${d}?`, `哪个等于 ${n}/${d}？`],
      fig: fBar(d, n),
      hints: [[`${n}/${d} is half.`, `${n}/${d} 是一半。`]],
      explain: [`${n}/${d} = 1/2.`, `${n}/${d} = 1/2。`] });
  },
  () => {
    const k = pick([2, 3, 4]), n = k, d = 3 * k;
    const { choices, answer } = strChoices('1/3', ['1/2', '1/4', '2/3', '3/4', `${n + 1}/${d}`], 5, i => `1/${3 + i}`);
    return cq({ pts: 3, choices, answer,
      q: [`Which equals ${n}/${d}?`, `哪个等于 ${n}/${d}？`],
      fig: fBar(d, n),
      hints: [[`÷${k}.`, `上下÷${k}。`]],
      explain: [`${n}/${d} = 1/3.`, `${n}/${d} = 1/3。`] });
  },
  () => {
    const k = pick([2, 3]), n = 2 * k, d = 3 * k;
    const { choices, answer } = strChoices('2/3', ['1/3', '1/2', '3/4', '1/4', `${n}/${d + k}`], 5, i => `${i + 1}/3`);
    return cq({ pts: 3, choices, answer,
      q: [`Which equals ${n}/${d}?`, `哪个等于 ${n}/${d}？`],
      hints: [[`÷${k}.`, `上下÷${k}。`]],
      explain: [`${n}/${d} = 2/3.`, `${n}/${d} = 2/3。`] });
  },
  () => {
    const k = pick([2, 3, 4]), den = 2 * k;
    return cq({ pts: 3, input: true, answer: k,
      q: [`1/2 = □/${den}. □ = ?`, `1/2 = □/${den}，□ =？`],
      hints: [[`×${k} on top and bottom.`, `上下同×${k}。`]],
      explain: [`${k}.`, `${k}。`] });
  },
  () => {
    const k = pick([2, 3, 4]), den = 3 * k;
    return cq({ pts: 3, input: true, answer: k,
      q: [`1/3 = □/${den}. □ = ?`, `1/3 = □/${den}，□ =？`],
      hints: [[`×${k}.`, `上下×${k}。`]],
      explain: [`${k}.`, `${k}。`] });
  },
  () => {
    const k = pick([2, 3]), den = 4 * k;
    return cq({ pts: 3, input: true, answer: 3 * k,
      q: [`3/4 = □/${den}. □ = ?`, `3/4 = □/${den}，□ =？`],
      hints: [[`×${k}.`, `上下×${k}。`]],
      explain: [`${3 * k}.`, `${3 * k}。`] });
  },
  () => {
    const k = pick([2, 3, 4]), d = 2 * k;
    return cq({ pts: 3, input: true, answer: k,
      q: [`□/${d} = 1/2. □ = ?`, `□/${d} = 1/2，□ =？`],
      hints: [[`Half of ${d}.`, `${d} 的一半。`]],
      explain: [`${k}.`, `${k}。`] });
  },
  () => {
    const k = pick([2, 3]), n = 2 * k;
    return cq({ pts: 4, input: true, answer: 3 * k,
      q: [`${n}/□ = 2/3. □ = ?`, `${n}/□ = 2/3，□ =？`],
      hints: [[`${n}/${3 * k} = 2/3.`, `${n}/${3 * k} = 2/3。`]],
      explain: [`${3 * k}.`, `${3 * k}。`] });
  },
  () => cq({ pts: 3, choices: [
      T('Equal', '相等'), T('1/3 larger', '1/3 更大'), T('2/6 larger', '2/6 更大'),
      T('Cannot tell', '无法比较'), T('Both = 1', '都等于 1')
    ], answer: 0,
    q: ['Is 1/3 equal to 2/6?', '1/3 等于 2/6 吗？'],
    fig: `<div class="pics">${fBar(3, 1)}${fBar(6, 2)}</div>`,
    hints: [['Same third.', '都是三分之一。']],
    explain: ['Equal.', '相等。'] }),
  () => cq({ pts: 3, choices: [
      T('Equal', '相等'), T('2/3 larger', '2/3 更大'), T('4/6 larger', '4/6 更大'),
      T('Cannot tell', '无法比较'), T('Both = 0', '都等于 0')
    ], answer: 0,
    q: ['Is 2/3 equal to 4/6?', '2/3 等于 4/6 吗？'],
    hints: [['×2 both ways.', '上下同×2。']],
    explain: ['Equal.', '相等。'] }),
  () => {
    const good = '1/2 和 3/6';
    const { choices, answer } = strChoices(good, [
      '1/2 和 1/3', '1/3 和 1/4', '2/3 和 1/2', '3/4 和 1/4', '2/3 和 3/4'
    ], 5, i => `1/${i + 2} 和 1/${i + 3}`);
    return cq({ pts: 4, choices, answer,
      q: ['Which pair is equivalent?', '哪一组等价？'],
      hints: [['Same amount.', '找一样大的。']],
      explain: ['1/2 = 3/6.', '1/2 = 3/6。'] });
  },
  () => {
    const k = pick([2, 3]), n = 3 * k, d = 4 * k;
    const { choices, answer } = strChoices('3/4', ['1/2', '2/3', '1/4', '2/4', `${n}/${d + 1}`], 5, i => `${i + 1}/4`);
    return cq({ pts: 4, choices, answer,
      q: [`Which equals ${n}/${d}?`, `哪个等于 ${n}/${d}？`],
      hints: [[`÷${k}.`, `上下÷${k}。`]],
      explain: [`${n}/${d} = 3/4.`, `${n}/${d} = 3/4。`] });
  },
  () => {
    const a = pick([1, 2]), b = pick([3, 4, 5]), k = pick([2, 3]);
    return cq({ pts: 4, input: true, answer: a * k,
      q: [`${a}/${b} = □/${b * k}. □ = ?`, `${a}/${b} = □/${b * k}，□ =？`],
      hints: [[`×${k}.`, `上下×${k}。`]],
      explain: [`${a * k}.`, `${a * k}。`] });
  },
  () => cq({ pts: 4, choices: [
      T('2/4 larger', '2/4 更大'), T('2/8 larger', '2/8 更大'), T('Equal', '相等'),
      T('Cannot tell', '无法比较'), T('Both = 1', '都等于 1')
    ], answer: 0,
    q: ['Compare 2/4 and 2/8.', '比较 2/4 和 2/8。'],
    hints: [['2/4=1/2 > 2/8=1/4.', '2/4=1/2，2/8=1/4。']],
    explain: ['2/4 larger.', '2/4 更大。'] }),
  () => {
    const k = pick([2, 3, 4]);
    return cq({ pts: 4, input: true, answer: k,
      q: [`1/5 = □/${5 * k}. □ = ?`, `1/5 = □/${5 * k}，□ =？`],
      hints: [[`×${k}.`, `上下×${k}。`]],
      explain: [`${k}.`, `${k}。`] });
  },
  () => {
    const k = pick([2, 3]), n = k, d = 5 * k;
    const { choices, answer } = strChoices('1/5', ['1/2', '1/4', '1/3', '2/5', `${n + 1}/${d}`], 5, i => `1/${5 + i}`);
    return cq({ pts: 4, choices, answer,
      q: [`Which equals ${n}/${d}?`, `哪个等于 ${n}/${d}？`],
      hints: [[`÷${k}.`, `上下÷${k}。`]],
      explain: [`${n}/${d} = 1/5.`, `${n}/${d} = 1/5。`] });
  },
  () => {
    const den = pick([8, 10, 12]);
    return cq({ pts: 4, input: true, answer: den / 2,
      q: [`□/${den} = 1/2. □ = ?`, `□/${den} = 1/2，□ =？`],
      hints: [[`Half of ${den}.`, `${den} 的一半。`]],
      explain: [`${den / 2}.`, `${den / 2}。`] });
  },
  () => cq({ pts: 4, choices: [
      T('1/4 and 2/8', '1/4 和 2/8'), T('1/4 and 1/2', '1/4 和 1/2'),
      T('1/3 and 1/2', '1/3 和 1/2'), T('2/3 and 3/4', '2/3 和 3/4'), T('1/5 and 1/4', '1/5 和 1/4')
    ], answer: 0,
    q: ['Which pair is equivalent?', '哪一组等价？'],
    hints: [['1/4 = 2/8.', '1/4 = 2/8。']],
    explain: ['1/4 = 2/8.', '1/4 = 2/8。'] }),
  () => {
    const bb = pick([3, 4, 5]), aa = ri(1, bb - 1), k = pick([2, 3, 4]);
    return cq({ pts: 4, input: true, answer: aa * k,
      q: [`${aa}/${bb} = □/${bb * k}. □ = ?`, `${aa}/${bb} = □/${bb * k}，□ =？`],
      hints: [[`×${k}.`, `上下×${k}。`]],
      explain: [`${aa * k}.`, `${aa * k}。`] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 8,
    q: ['Boss: 2/3 = □/12. □ = ?', 'Boss：2/3 = □/12，□ =？'],
    hints: [['×4.', '上下×4。']],
    explain: ['8.', '8。'] })
];

registerSeries({
  id: 'frac2e', camp: true, breakEvery: 10, perRound: 20, games: ['fracmatch', 'fracmem', 'piepop'],
  tag: ['Fraction Camp B5 · G4', '分数营 B5 · 四年级'],
  name: ['Equivalent · Extra 4', '等价分数 · 加练 4'],
  desc: ['More families: thirds, fourths, fifths — not only halves', '更多家族：三分、四分、五分，不止一半'],
  lesson: LESSON_FRAC2E, questions: Q_FRAC2E, next: 'fracr1'
});
