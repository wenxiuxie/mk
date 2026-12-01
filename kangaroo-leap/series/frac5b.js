// Leap G4 · 分数应用题加练（中等巩固，接在 frac5 后）

const LESSON_FRAC5B = [
  {
    title: ['Part → whole', '部分求整体'],
    text: ['2/5 of the class is 8 → one share 4 → whole 20.',
      '全班的 2/5 是 8 → 一份 4 → 全班 20。'],
    art(el) { el.innerHTML = lessonEq('8 ÷ 2 × 5 = 20', 1); }
  },
  {
    title: ['Two small steps', '两步也别慌'],
    text: ['Eat 1/4 of 20, then 3 more: first 5, then 20−5−3=12.',
      '20 的 1/4 再吃 3：先 5，再 20−5−3=12。'],
    art(el) { el.innerHTML = lessonEq('20 − 5 − 3 = 12', 1); }
  },
  {
    title: ['Practice!', '加练！'],
    text: ['20 medium story problems after Camp E.',
      '营 E 之后再练 20 道中等应用题。'],
    art(el) {
      el.innerHTML = `<svg class="appear" viewBox="0 0 64 64" width="110" height="110"><use href="#roo"/></svg>`;
    }
  }
];

const Q_FRAC5B = [
  () => cq({ pts: 3, input: true, answer: 20,
    q: ['2/5 of a class is 8. Class size?', '全班的 2/5 是 8 人。全班几人？'],
    hints: [['8÷2=4; ×5=20.', '8÷2=4；×5=20。']], explain: ['20.', '20。'] }),
  () => cq({ pts: 3, input: true, answer: 20,
    q: ['2/5 of the apples is 8. How many apples?', '苹果的 2/5 是 8 个。一共几个？'],
    hints: [['8÷2×5=20.', '8÷2×5=20。']], explain: ['20.', '20。'] }),
  () => cq({ pts: 3, input: true, answer: 24,
    q: ['3/4 left is 18 sheets. Original number?', '还剩 3/4，是 18 张。原来几张？'],
    hints: [['18÷3=6; ×4=24.', '18÷3=6；×4=24。']], explain: ['24.', '24。'] }),
  () => cq({ pts: 3, input: true, answer: 12,
    q: ['20 cookies. Eat 1/4, then 3 more. Left?', '20 块饼干，先吃 1/4，再吃 3。还剩？'],
    hints: [['Eat 5 then 3; left 12.', '先 5 再 3，剩 12。']], explain: ['12.', '12。'] }),
  () => cq({ pts: 3, input: true, answer: 16,
    q: ['24 stickers. Give 1/3. Left?', '24 张贴纸，送出 1/3，还剩？'],
    hints: [['Give 8; left 16.', '送 8，剩 16。']], explain: ['16.', '16。'] }),
  () => cq({ pts: 4, input: true, answer: 15,
    q: ['3/5 of a bag is 9. Bag total?', '一袋的 3/5 是 9。一共多少？'],
    hints: [['9÷3=3; ×5=15.', '9÷3=3；×5=15。']], explain: ['15.', '15。'] }),
  () => cq({ pts: 4, input: true, answer: 4,
    q: ['24 flowers; 1/3 yellow; half of the yellow in a vase. How many in the vase?',
      '24 朵花，1/3 是黄花；黄花的一半插瓶。瓶里几朵？'],
    hints: [['Yellow 8; half 4.', '黄 8；一半 4。']], explain: ['4.', '4。'] }),
  () => cq({ pts: 3, input: true, answer: 21,
    q: ['2/3 of a rope is 14 m. Whole length?', '绳子的 2/3 是 14 米。整根？'],
    hints: [['14÷2=7; ×3=21.', '14÷2=7；×3=21。']], explain: ['21.', '21。'] }),
  () => cq({ pts: 3, input: true, answer: 18,
    q: ['30 pencils. Give 2/5. Left?', '30 支铅笔，送出 2/5，还剩？'],
    hints: [['Give 12; left 18.', '送 12，剩 18。']], explain: ['18.', '18。'] }),
  () => cq({ pts: 4, input: true, answer: 16,
    q: ['24 cookies. Eat 1/4, then 2 more. Left?', '24 块饼干，先吃 1/4，再吃 2。还剩？'],
    hints: [['Eat 6+2; left 16.', '吃 6+2，剩 16。']], explain: ['16.', '16。'] }),
  () => cq({ pts: 3, input: true, answer: 25,
    q: ['2/5 of a class is 10. Class size?', '全班 2/5 是 10 人。全班？'],
    hints: [['10÷2×5=25.', '10÷2×5=25。']], explain: ['25.', '25。'] }),
  () => cq({ pts: 4, input: true, answer: 20,
    q: ['3/4 left = 15 pages. Original?', '还剩 3/4 = 15 页。原来？'],
    hints: [['15÷3×4=20.', '15÷3×4=20。']], explain: ['20.', '20。'] }),
  () => cq({ pts: 3, input: true, answer: 9,
    q: ['36 toys. 1/4 are cars. How many cars?', '36 个玩具的 1/4 是车。车有几辆？'],
    hints: [['36÷4=9.', '36÷4=9。']], explain: ['9.', '9。'] }),
  () => cq({ pts: 4, input: true, answer: 5,
    q: ['30 flowers; 1/3 yellow; half of yellow in a vase?',
      '30 朵，1/3 黄；黄花一半入瓶？'],
    hints: [['Yellow 10; half 5.', '黄 10；半 5。']], explain: ['5.', '5。'] }),
  () => cq({ pts: 3, input: true, answer: 21,
    q: ['2/3 of a number is 14. The number?', '一个数的 2/3 是 14。这个数？'],
    hints: [['14÷2×3=21.', '14÷2×3=21。']], explain: ['21.', '21。'] }),
  () => cq({ pts: 3, input: true, answer: 12,
    q: ['16 cookies. Eat 1/4. Left?', '16 块饼干，吃掉 1/4，还剩？'],
    hints: [['16−4=12.', '16−4=12。']], explain: ['12.', '12。'] }),
  () => cq({ pts: 3, input: true, answer: 35,
    q: ['4/5 of a ribbon is 28 cm. Whole length?', '丝带的 4/5 是 28 厘米。整条？'],
    hints: [['28÷4=7; ×5=35.', '28÷4=7；×5=35。']], explain: ['35.', '35。'] }),
  () => cq({ pts: 3, input: true, answer: 25,
    q: ['40 apples. Give away 1/4, then eat 5. How many left?',
      '40 个苹果，送出 1/4，再吃掉 5 个。还剩几个？'],
    hints: [['40−10−5=25.', '40−10−5=25。']], explain: ['25.', '25。'] }),
  () => cq({ pts: 4, input: true, answer: 18,
    q: ['2/3 of a number is 12. What is the number?', '一个数的 2/3 是 12。这个数是多少？'],
    hints: [['12÷2×3=18.', '12÷2×3=18。']], explain: ['18.', '18。'] }),
  () => cq({ pts: 5, boss: true, input: true, answer: 12,
    q: ['Boss: 30 pencils. Give 2/5 to A, then 1/3 of what remains to B. Left in the box?',
      'Boss：30 支笔，先送出 2/5，再把剩下的 1/3 送出。盒中还剩？'],
    hints: [['Give 12, left 18; then give 6; left 12.', '先送 12 剩 18；再送 6 剩 12。']],
    explain: ['12.', '12。'] })
];

registerSeries({
  id: 'frac5b', camp: true, breakEvery: 10, perRound: 20, games: ['twostep', 'jarwhole', 'extraout'],
  tag: ['Fraction Stories · Extra', '分数应用 · 加练'],
  name: ['Fraction Stories · Extra', '分数应用题 · 加练'],
  desc: ['Medium stories after Camp E', '营 E 后的中等应用加练'],
  lesson: LESSON_FRAC5B, questions: Q_FRAC5B, next: 'mix1'
});
