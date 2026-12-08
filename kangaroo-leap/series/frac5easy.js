// Leap G4 · 分数应用题入门（难度低于 frac5）

const LESSON_FRAC5EASY = [
  {
    title: ['A fraction of a number', '求一个数的几分之几'],
    text: ['1/4 of 12: 12 ÷ 4 = 3. Split into 4 equal shares, take 1 share.',
      '12 的 1/4：12 ÷ 4 = 3。平均分成 4 份，取 1 份。'],
    art(el) { el.innerHTML = lessonEq('12 ÷ 4 = 3', 1); }
  },
  {
    title: ['One share → whole', '知道一份，求整体'],
    text: ['If 1/3 of a rope is 5 m, the whole is 5 × 3 = 15 m.',
      '绳子的 1/3 是 5 米，整根就是 5 × 3 = 15 米。'],
    art(el) { el.innerHTML = lessonEq('5 × 3 = 15', 1); }
  },
  {
    title: ['Give some away', '送出一部分'],
    text: ['20 pencils, give away 1/4 → give 5, left 15.',
      '20 支铅笔，送出 1/4 → 送出 5 支，还剩 15 支。'],
    art(el) { el.innerHTML = lessonEq('20 − 5 = 15', 1); }
  },
  {
    title: ['Easy stories!', '简单故事！'],
    text: ['20 easier word problems. One clear step each time.',
      '20 道更简单的应用题。每题一步想清楚。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

const Q_FRAC5EASY = [
  () => cq({ pts: 2, input: true, answer: 3,
    q: ['1/4 of 12 candies. How many?', '12 颗糖的 1/4 是几颗？'],
    hints: [['12 ÷ 4.', '12 ÷ 4。']], explain: ['3.', '3。'] }),
  () => cq({ pts: 2, input: true, answer: 4,
    q: ['1/3 of 12. How many?', '12 的 1/3 是多少？'],
    hints: [['12 ÷ 3.', '12 ÷ 3。']], explain: ['4.', '4。'] }),
  () => cq({ pts: 2, input: true, answer: 5,
    q: ['1/2 of 10. How many?', '10 的 1/2 是多少？'],
    hints: [['10 ÷ 2.', '10 ÷ 2。']], explain: ['5.', '5。'] }),
  () => cq({ pts: 2, input: true, answer: 4,
    q: ['1/4 of 16. How many?', '16 的 1/4 是多少？'],
    hints: [['16 ÷ 4.', '16 ÷ 4。']], explain: ['4.', '4。'] }),
  () => cq({ pts: 2, input: true, answer: 6,
    q: ['1/3 of 18. How many?', '18 的 1/3 是多少？'],
    hints: [['18 ÷ 3.', '18 ÷ 3。']], explain: ['6.', '6。'] }),
  () => cq({ pts: 2, input: true, answer: 5,
    q: ['1/4 of 20. How many?', '20 的 1/4 是多少？'],
    hints: [['20 ÷ 4.', '20 ÷ 4。']], explain: ['5.', '5。'] }),
  () => cq({ pts: 2, input: true, answer: 6,
    q: ['1/5 of 30. How many?', '30 的 1/5 是多少？'],
    hints: [['30 ÷ 5.', '30 ÷ 5。']], explain: ['6.', '6。'] }),
  () => cq({ pts: 3, input: true, answer: 12,
    q: ['1/3 of a rope is 4 m. Whole length?', '绳子的 1/3 是 4 米。整根多长？'],
    hints: [['4 × 3.', '4 × 3。']], explain: ['12.', '12。'] }),
  () => cq({ pts: 3, input: true, answer: 20,
    q: ['1/4 of a ribbon is 5 m. Whole length?', '丝带的 1/4 是 5 米。整条多长？'],
    hints: [['5 × 4.', '5 × 4。']], explain: ['20.', '20。'] }),
  () => cq({ pts: 3, input: true, answer: 15,
    q: ['1/5 of a tape is 3 m. Whole length?', '胶带的 1/5 是 3 米。整卷多长？'],
    hints: [['3 × 5.', '3 × 5。']], explain: ['15.', '15。'] }),
  () => {
    const { choices, answer } = numChoices(15, [5, 20, 4, 16]);
    return cq({ pts: 3, choices, answer,
      q: ['20 pencils. Give away 1/4. How many left?', '20 支铅笔，送出 1/4，还剩几支？'],
      hints: [['Give 5; 20−5=15.', '送出 5；20−5=15。']], explain: ['15.', '15。'] });
  },
  () => {
    const { choices, answer } = numChoices(9, [3, 12, 4, 8]);
    return cq({ pts: 3, choices, answer,
      q: ['12 stickers. Give away 1/4. Left?', '12 张贴纸，送出 1/4，还剩？'],
      hints: [['Give 3; left 9.', '送出 3，剩 9。']], explain: ['9.', '9。'] });
  },
  () => cq({ pts: 3, input: true, answer: 16,
    q: ['1/2 of a box is 8 apples. How many in the box?', '盒子的 1/2 是 8 个苹果。一盒多少个？'],
    hints: [['8 × 2.', '8 × 2。']], explain: ['16.', '16。'] }),
  () => cq({ pts: 3, input: true, answer: 8,
    q: ['1/3 of 24 flowers are red. How many red?', '24 朵花的 1/3 是红花。红花几朵？'],
    hints: [['24 ÷ 3.', '24 ÷ 3。']], explain: ['8.', '8。'] }),
  () => cq({ pts: 3, input: true, answer: 10,
    q: ['1/2 of 20 seats are taken. How many taken?', '20 个座位的 1/2 有人坐。坐了几个？'],
    hints: [['20 ÷ 2.', '20 ÷ 2。']], explain: ['10.', '10。'] }),
  () => cq({ pts: 3, input: true, answer: 18,
    q: ['24 candies. Eat 1/4. How many left?', '24 颗糖，吃掉 1/4，还剩几颗？'],
    hints: [['Eat 6; left 18.', '吃 6，剩 18。']], explain: ['18.', '18。'] }),
  () => cq({ pts: 3, input: true, answer: 28,
    q: ['1/4 of a class is 7 kids. Class size?', '全班的 1/4 是 7 人。全班几人？'],
    hints: [['7 × 4 = 28.', '7 × 4 = 28。']], explain: ['28.', '28。'] }),
  () => cq({ pts: 3, input: true, answer: 6,
    q: ['1/4 of 24 books. How many?', '24 本书的 1/4 是几本？'],
    hints: [['24 ÷ 4.', '24 ÷ 4。']], explain: ['6.', '6。'] }),
  () => cq({ pts: 3, input: true, answer: 25,
    q: ['30 balls. Give away 1/6. Left?', '30 个球，送出 1/6，还剩？'],
    hints: [['Give 5; left 25.', '送出 5，剩 25。']], explain: ['25.', '25。'] }),
  () => cq({ pts: 4, boss: true, input: true, answer: 16,
    q: ['Boss: 1/4 of a ribbon is 4 m. Whole length?', 'Boss：丝带的 1/4 是 4 米。整条多长？'],
    hints: [['4 × 4 = 16.', '4 × 4 = 16。']], explain: ['16 m.', '16 米。'] })
];

registerSeries({
  id: 'frac5easy', camp: true, breakEvery: 10, perRound: 20, games: ['bowlshare', 'frachop', 'jarwhole'],
  tag: ['Fraction Stories · Easy', '分数应用 · 入门'],
  name: ['Fraction Stories · Easy', '分数应用题 · 入门'],
  desc: ['Easier one-step stories (before Camp E)', '更简单的一步应用题（在营 E 之前）'],
  lesson: LESSON_FRAC5EASY, questions: Q_FRAC5EASY, next: 'frac5'
});
