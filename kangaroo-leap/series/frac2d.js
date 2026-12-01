// Leap G4 · 等价分数加练 3（薄弱巩固）

const LESSON_FRAC2D = [
  {
    title: ['Same amount', '一样大'],
    text: ['1/2 = 2/4 = 3/6 = 4/8. Different names, same half.',
      '1/2 = 2/4 = 3/6 = 4/8。名字不同，都是一半。'],
    art(el) {
      el.innerHTML = `<div class="pics">${fBar(2, 1)} ${fBar(6, 3)}</div>` + lessonEq('1/2 = 3/6', 1.2);
    }
  },
  {
    title: ['× same on top and bottom', '上下同乘'],
    text: ['1/3 → ×2 → 2/6. The value does not change.',
      '1/3 → 上下×2 → 2/6。大小不变。'],
    art(el) { el.innerHTML = lessonEq('1/3 = 2/6', 1); }
  },
  {
    title: ['Practice!', '加练！'],
    text: ['20 more equivalent-fraction questions.', '再练 20 道等价分数。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

const Q_FRAC2D = [
  () => {
    const choices = shuffle(['1/2', '1/3', '1/4', '2/3', '3/4']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/2'),
      q: ['Which equals 3/6?', '哪个等于 3/6？'], fig: fBar(6, 3),
      hints: [['Half of 6 is 3.', '6 的一半是 3。']], explain: ['1/2.', '1/2。'] });
  },
  () => {
    const choices = shuffle(['1/2', '1/4', '2/3', '1/3', '3/4']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/2'),
      q: ['Which equals 4/8?', '哪个等于 4/8？'], fig: fBar(8, 4),
      hints: [['÷4.', '上下÷4。']], explain: ['1/2.', '1/2。'] });
  },
  () => {
    const choices = shuffle(['1/2', '1/3', '2/4', '1/4', '3/4']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/2'),
      q: ['Which equals 2/4?', '哪个等于 2/4？'],
      hints: [['Half.', '一半。']], explain: ['1/2.', '1/2。'] });
  },
  () => cq({ pts: 3, input: true, answer: 3,
    q: ['1/2 = □/6. □ = ?', '1/2 = □/6，□ =？'],
    hints: [['×3.', '上下×3。']], explain: ['3.', '3。'] }),
  () => cq({ pts: 3, input: true, answer: 2,
    q: ['1/2 = □/4. □ = ?', '1/2 = □/4，□ =？'],
    hints: [['Half of 4.', '4 的一半。']], explain: ['2.', '2。'] }),
  () => cq({ pts: 3, input: true, answer: 4,
    q: ['1/2 = □/8. □ = ?', '1/2 = □/8，□ =？'],
    hints: [['Half of 8.', '8 的一半。']], explain: ['4.', '4。'] }),
  () => {
    const choices = shuffle(['1/3', '1/2', '2/3', '1/6', '3/6']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/3'),
      q: ['Which equals 2/6?', '哪个等于 2/6？'],
      hints: [['÷2.', '÷2。']], explain: ['1/3.', '1/3。'] });
  },
  () => {
    const choices = shuffle(['1/3', '1/2', '1/4', '2/3', '3/6']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/3'),
      q: ['Which equals 3/9?', '哪个等于 3/9？'],
      hints: [['÷3.', '÷3。']], explain: ['1/3.', '1/3。'] });
  },
  () => cq({ pts: 3, input: true, answer: 2,
    q: ['1/3 = □/6. □ = ?', '1/3 = □/6，□ =？'],
    hints: [['×2.', '×2。']], explain: ['2.', '2。'] }),
  () => cq({ pts: 4, input: true, answer: 3,
    q: ['□/6 = 1/2. □ = ?', '□/6 = 1/2，□ =？'],
    hints: [['Half of 6.', '6 的一半。']], explain: ['3.', '3。'] }),
  () => cq({ pts: 4, input: true, answer: 6,
    q: ['2/□ = 1/3. □ = ?', '2/□ = 1/3，□ =？'],
    hints: [['2/6 = 1/3.', '2/6 = 1/3。']], explain: ['6.', '6。'] }),
  () => {
    const choices = [
      T('Equal', '相等'), T('1/2 larger', '1/2 更大'), T('3/6 larger', '3/6 更大'),
      T('Cannot tell', '无法比较'), T('Both = 0', '都等于 0')
    ];
    return cq({ pts: 3, choices, answer: 0,
      q: ['Is 1/2 equal to 3/6?', '1/2 等于 3/6 吗？'],
      hints: [['Same half.', '都是一半。']], explain: ['Equal.', '相等。'] });
  },
  () => {
    const choices = [
      T('Equal', '相等'), T('2/4 larger', '2/4 更大'), T('2/6 larger', '2/6 更大'),
      T('Cannot tell', '无法比较'), T('Both = 1', '都等于 1')
    ];
    return cq({ pts: 4, choices, answer: 1,
      q: ['Compare 2/4 and 2/6.', '比较 2/4 和 2/6。'],
      hints: [['2/4=1/2 > 2/6=1/3.', '2/4=1/2 更大。']], explain: ['2/4 larger.', '2/4 更大。'] });
  },
  () => {
    const choices = [
      T('1/2 and 3/6', '1/2 和 3/6'), T('1/2 and 1/3', '1/2 和 1/3'),
      T('1/3 and 1/4', '1/3 和 1/4'), T('2/3 and 1/2', '2/3 和 1/2'), T('3/4 and 1/4', '3/4 和 1/4')
    ];
    return cq({ pts: 4, choices, answer: 0,
      q: ['Which pair is equivalent?', '哪一组等价？'],
      hints: [['Same amount.', '一样大。']], explain: ['1/2 = 3/6.', '1/2 = 3/6。'] });
  },
  () => cq({ pts: 4, input: true, answer: 4,
    q: ['2/4 = □/8. □ = ?', '2/4 = □/8，□ =？'],
    hints: [['×2 or via 1/2.', '×2 或先约成 1/2。']], explain: ['4.', '4。'] }),
  () => {
    const choices = shuffle(['1/4', '1/2', '1/8', '2/4', '3/4']);
    return cq({ pts: 4, choices, answer: choices.indexOf('1/4'),
      q: ['Which equals 2/8?', '哪个等于 2/8？'],
      hints: [['÷2.', '÷2。']], explain: ['1/4.', '1/4。'] });
  },
  () => {
    const choices = shuffle(['3/4', '1/2', '2/3', '1/4', '6/6']);
    return cq({ pts: 4, choices, answer: choices.indexOf('3/4'),
      q: ['Which equals 6/8?', '哪个等于 6/8？'],
      hints: [['÷2.', '÷2。']], explain: ['3/4.', '3/4。'] });
  },
  () => cq({ pts: 4, input: true, answer: 4,
    q: ['1/3 = □/12. □ = ?', '1/3 = □/12，□ =？'],
    hints: [['×4.', '×4。']], explain: ['4.', '4。'] }),
  () => cq({ pts: 4, input: true, answer: 9,
    q: ['3/4 = □/12. □ = ?', '3/4 = □/12，□ =？'],
    hints: [['×3.', '×3。']], explain: ['9.', '9。'] }),
  () => cq({ pts: 5, boss: true, input: true, answer: 1,
    q: ['Boss: 2/6 = □/3. □ = ?', 'Boss：2/6 = □/3，□ =？'],
    hints: [['÷2.', '上下÷2。']], explain: ['1.', '1。'] })
];

registerSeries({
  id: 'frac2d', camp: true, breakEvery: 10, perRound: 20, games: ['fracmatch', 'piepop', 'fracmem'],
  tag: ['Fraction Camp B4 · G4', '分数营 B4 · 四年级'],
  name: ['Equivalent · Extra 3', '等价分数 · 加练 3'],
  desc: ['More 1/2=3/6 style drills', '继续专练等价分数'],
  lesson: LESSON_FRAC2D, questions: Q_FRAC2D, next: 'fracr1'
});
