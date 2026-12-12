// Leap G4 · 约分与通分（统分薄弱）

const LESSON_FRACR1 = [
  {
    title: ['Simplify (reduce)', '约分'],
    text: ['Divide top and bottom by the same number. 4/8 ÷4 → 1/2.',
      '分子分母同除一个数。4/8 ÷4 → 1/2。'],
    art(el) {
      el.innerHTML = `<div class="pics">${fBar(8, 4)} ${fBar(2, 1)}</div>` + lessonEq('4/8 = 1/2', 1.2);
    }
  },
  {
    title: ['Common denominator', '通分'],
    text: ['To compare or add later, rewrite with the same bottom number. LCD of 2 and 3 is 6: 1/2=3/6, 1/3=2/6.',
      '要比大小或以后加减，先写成相同分母。2 和 3 的公分母是 6：1/2=3/6，1/3=2/6。'],
    art(el) { el.innerHTML = lessonEq('1/2 = 3/6', .3) + lessonEq('1/3 = 2/6', 1.3); }
  },
  {
    title: ['Practice!', '加练！'],
    text: ['20 questions: simplify and find common denominators.',
      '20 道：约分与通分（找公分母）。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

const Q_FRACR1 = [
  () => {
    const choices = shuffle(['1/2', '2/4', '1/4', '3/4', '2/2']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/2'),
      q: ['Simplify 2/4.', '约分 2/4。'],
      hints: [['÷2.', '÷2。']], explain: ['1/2.', '1/2。'] });
  },
  () => {
    const choices = shuffle(['1/2', '2/3', '1/3', '3/6', '2/4']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/2'),
      q: ['Simplify 3/6.', '约分 3/6。'],
      hints: [['÷3.', '÷3。']], explain: ['1/2.', '1/2。'] });
  },
  () => {
    const choices = shuffle(['1/2', '1/4', '2/4', '4/8', '2/8']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/2'),
      q: ['Simplify 4/8.', '约分 4/8。'],
      hints: [['÷4.', '÷4。']], explain: ['1/2.', '1/2。'] });
  },
  () => {
    const choices = shuffle(['2/3', '4/6', '1/3', '3/4', '1/2']);
    return cq({ pts: 3, choices, answer: choices.indexOf('2/3'),
      q: ['Simplify 4/6.', '约分 4/6。'],
      hints: [['÷2.', '÷2。']], explain: ['2/3.', '2/3。'] });
  },
  () => {
    const choices = shuffle(['3/4', '6/8', '1/2', '2/3', '1/4']);
    return cq({ pts: 3, choices, answer: choices.indexOf('3/4'),
      q: ['Simplify 6/8.', '约分 6/8。'],
      hints: [['÷2.', '÷2。']], explain: ['3/4.', '3/4。'] });
  },
  () => cq({ pts: 3, input: true, answer: 1,
    q: ['Simplify 4/8 to a/b. What is a?', '4/8 约成最简 a/b，分子 a？'],
    hints: [['1/2.', '1/2。']], explain: ['1.', '1。'] }),
  () => cq({ pts: 3, input: true, answer: 2,
    q: ['Simplify 4/8 to a/b. What is b?', '4/8 约成最简 a/b，分母 b？'],
    hints: [['1/2.', '1/2。']], explain: ['2.', '2。'] }),
  () => cq({ pts: 4, input: true, answer: 6,
    q: ['LCD of 1/2 and 1/3?', '1/2 与 1/3 通分，最小公分母？'],
    hints: [['LCM of 2 and 3 is 6.', '2 和 3 的最小公倍数是 6。']], explain: ['6.', '6。'] }),
  () => cq({ pts: 4, input: true, answer: 12,
    q: ['LCD of 1/3 and 1/4?', '1/3 与 1/4 通分，最小公分母？'],
    hints: [['LCM of 3 and 4 is 12.', '3 和 4 的最小公倍数是 12。']], explain: ['12.', '12。'] }),
  () => cq({ pts: 4, input: true, answer: 4,
    q: ['LCD of 1/2 and 1/4?', '1/2 与 1/4 通分，最小公分母？'],
    hints: [['4 already works.', '4 即可。']], explain: ['4.', '4。'] }),
  () => {
    const choices = shuffle(['3/6', '1/6', '2/6', '4/6', '5/6']);
    return cq({ pts: 4, choices, answer: choices.indexOf('3/6'),
      q: ['Rewrite 1/2 with denominator 6.', '把 1/2 写成分母 6。'],
      hints: [['×3.', '×3。']], explain: ['3/6.', '3/6。'] });
  },
  () => {
    const choices = shuffle(['2/6', '1/6', '3/6', '4/6', '1/3']);
    return cq({ pts: 4, choices, answer: choices.indexOf('2/6'),
      q: ['Rewrite 1/3 with denominator 6.', '把 1/3 写成分母 6。'],
      hints: [['×2.', '×2。']], explain: ['2/6.', '2/6。'] });
  },
  () => {
    const choices = shuffle(['3/12', '1/12', '4/12', '2/12', '1/3']);
    return cq({ pts: 4, choices, answer: choices.indexOf('3/12'),
      q: ['Rewrite 1/4 with denominator 12.', '把 1/4 写成分母 12。'],
      hints: [['×3.', '×3。']], explain: ['3/12.', '3/12。'] });
  },
  () => {
    const choices = shuffle(['4/12', '3/12', '1/12', '2/12', '1/3']);
    return cq({ pts: 4, choices, answer: choices.indexOf('4/12'),
      q: ['Rewrite 1/3 with denominator 12.', '把 1/3 写成分母 12。'],
      hints: [['×4.', '×4。']], explain: ['4/12.', '4/12。'] });
  },
  () => {
    const choices = shuffle(['1/3', '2/6', '1/2', '3/6', '2/3']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/3'),
      q: ['Simplify 2/6.', '约分 2/6。'],
      hints: [['÷2.', '÷2。']], explain: ['1/3.', '1/3。'] });
  },
  () => {
    const choices = shuffle(['1/4', '2/8', '1/2', '3/8', '1/8']);
    return cq({ pts: 3, choices, answer: choices.indexOf('1/4'),
      q: ['Simplify 2/8.', '约分 2/8。'],
      hints: [['÷2.', '÷2。']], explain: ['1/4.', '1/4。'] });
  },
  () => cq({ pts: 4, input: true, answer: 12,
    q: ['LCD of 1/4 and 1/6?', '1/4 与 1/6 通分，最小公分母？'],
    hints: [['LCM(4,6)=12.', '4 与 6 的最小公倍数是 12。']], explain: ['12.', '12。'] }),
  () => {
    const choices = shuffle(['9/12', '3/12', '6/12', '8/12', '1/12']);
    return cq({ pts: 4, choices, answer: choices.indexOf('9/12'),
      q: ['Rewrite 3/4 with denominator 12.', '把 3/4 写成分母 12。'],
      hints: [['×3.', '×3。']], explain: ['9/12.', '9/12。'] });
  },
  () => {
    const choices = shuffle(['2/3', '4/6', '1/3', '3/4', '1/2']);
    return cq({ pts: 4, choices, answer: choices.indexOf('2/3'),
      q: ['Simplify 8/12.', '约分 8/12。'],
      hints: [['÷4.', '÷4。']], explain: ['2/3.', '2/3。'] });
  },
  () => cq({ pts: 5, boss: true, input: true, answer: 12,
    q: ['Boss: LCD of 1/3 and 1/4?', 'Boss：1/3 与 1/4 的最小公分母？'],
    hints: [['3×4=12.', '3×4=12。']], explain: ['12.', '12。'] })
];

registerSeries({
  id: 'fracr1', camp: true, breakEvery: 10, perRound: 20, games: ['fracmatch', 'barshade', 'fracmem'],
  tag: ['Reduce & Tongfen · G4', '约分通分 · 四年级'],
  name: ['Simplify & Common Denominator', '约分与通分'],
  desc: ['Reduce fractions; rewrite with LCD', '约分；通分找公分母'],
  lesson: LESSON_FRACR1, questions: Q_FRACR1, next: 'fracr2'
});
