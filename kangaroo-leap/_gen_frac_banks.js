/**
 * Generate ~180 bilingual fraction practice items → 4 named JSON files.
 * Format matches 数学基础练习/分数/*.json (correct_answer is 1-based).
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '题库');
fs.mkdirSync(outDir, { recursive: true });

const LETTERS = 'ABCDE';
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const simplify = (n, d) => {
  const g = gcd(n, d);
  return [n / g, d / g];
};
const lcm = (a, b) => (a / gcd(a, b)) * b;
const shuffle = (a) => {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};
const uniqChoices = (correct, wrongs, n = 5) => {
  const set = [];
  const push = (v) => {
    const s = String(v);
    if (!set.includes(s)) set.push(s);
  };
  push(correct);
  wrongs.forEach(push);
  let k = 1;
  while (set.length < n) {
    push(typeof correct === 'number' ? correct + k : `${k}/${k + 1}`);
    k++;
  }
  const five = shuffle(set.slice(0, n));
  const idx0 = five.indexOf(String(correct));
  return {
    choices: five.map((v) => ({ en: v, zh: v })),
    correct_answer: idx0 + 1,
    answer_letter: LETTERS[idx0]
  };
};

function item({ setTitle, setEn, setZh, qn, points, difficulty, topic, titleEn, titleZh, qEn, qZh, correct, wrongs, expEn, expZh }) {
  const c = uniqChoices(correct, wrongs);
  return {
    title: { en: `${setTitle} Q${qn}: ${titleEn}`, zh: `${setTitle} 第${qn}题：${titleZh}` },
    type: 'single_choice',
    content: { en: qEn, zh: qZh },
    choices: c.choices,
    correct_answer: c.correct_answer,
    explanation: { en: expEn, zh: expZh },
    meta: {
      contest: '袋鼠跃级薄弱加练',
      level_en: setEn,
      level_zh: setZh,
      question_number: qn,
      points,
      answer_letter: c.answer_letter,
      set_title: setTitle,
      topic,
      difficulty
    },
    is_published: true
  };
}

// ---------- 1. Equivalent fractions (45) ----------
function buildEquivalent() {
  const setTitle = '分数-等价分数';
  const setEn = 'Equivalent Fractions';
  const setZh = '等价分数';
  const qs = [];
  let qn = 1;
  const halves = [[1, 2], [2, 4], [3, 6], [4, 8], [5, 10], [6, 12]];
  for (const [n, d] of halves) {
    if (n === 1 && d === 2) continue;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 1, difficulty: 'easy', topic: 'equivalent',
      titleEn: `${n}/${d} equals half?`, titleZh: `${n}/${d} 等于一半吗`,
      qEn: `Which fraction equals ${n}/${d}?`, qZh: `哪个分数等于 ${n}/${d}？`,
      correct: '1/2', wrongs: ['1/3', '1/4', '2/3', `${n}/${d + 1}`, '2/2'],
      expEn: `${n}/${d} = 1/2.`, expZh: `${n}/${d} = 1/2。`
    }));
  }
  const pairs = [
    [1, 3, 2, 6], [1, 3, 3, 9], [1, 4, 2, 8], [1, 4, 3, 12], [2, 3, 4, 6],
    [2, 3, 6, 9], [3, 4, 6, 8], [3, 4, 9, 12], [1, 5, 2, 10], [2, 5, 4, 10],
    [1, 6, 2, 12], [5, 6, 10, 12], [1, 2, 4, 8], [1, 2, 5, 10], [2, 4, 3, 6]
  ];
  for (const [a, b, c, d] of pairs) {
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'easy', topic: 'equivalent',
      titleEn: `${a}/${b} = □/${d}`, titleZh: `${a}/${b} = □/${d}`,
      qEn: `${a}/${b} = □/${d}. What is □?`, qZh: `${a}/${b} = □/${d}，□ 是多少？`,
      correct: String(c), wrongs: [String(c + 1), String(Math.max(1, c - 1)), String(a), String(d), String(b)],
      expEn: `Multiply top and bottom by ${d / b}: □ = ${c}.`, expZh: `上下同乘 ${d / b}，□ = ${c}。`
    }));
  }
  const yesNo = [
    [2, 4, 1, 2, true], [3, 6, 1, 2, true], [2, 6, 1, 3, true], [4, 8, 1, 2, true],
    [2, 4, 2, 6, false], [3, 6, 2, 4, true], [1, 3, 1, 4, false], [4, 6, 2, 3, true],
    [5, 10, 1, 2, true], [3, 9, 1, 2, false], [6, 8, 3, 4, true], [2, 8, 1, 3, false]
  ];
  for (const [a, b, c, d, eq] of yesNo) {
    const correct = eq ? 'Equal' : `${a}/${b} larger`;
    // bilingual labels as choice text matching format - use Chinese+English short
    const choicesCorrect = eq ? 'Equal / 相等' : (a / b > c / d ? `${a}/${b} larger / 更大` : `${c}/${d} larger / 更大`);
    const wrongPool = eq
      ? [`${a}/${b} larger / 更大`, `${c}/${d} larger / 更大`, 'Cannot tell / 无法比较', 'Both = 1 / 都等于1']
      : ['Equal / 相等', 'Cannot tell / 无法比较', 'Both = 0 / 都等于0', `${a}/${b} = 1`];
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'medium', topic: 'equivalent',
      titleEn: `Compare ${a}/${b} and ${c}/${d}`, titleZh: `比较 ${a}/${b} 和 ${c}/${d}`,
      qEn: `Are ${a}/${b} and ${c}/${d} equal? If not, which is larger?`,
      qZh: `${a}/${b} 和 ${c}/${d} 相等吗？若不等，谁更大？`,
      correct: choicesCorrect, wrongs: wrongPool,
      expEn: eq ? `${a}/${b} = ${c}/${d}.` : `${a}/${b} and ${c}/${d} are not equal.`,
      expZh: eq ? `${a}/${b} = ${c}/${d}。` : `${a}/${b} 与 ${c}/${d} 不相等。`
    }));
  }
  // fill to 45
  const more = [
    [1, 2, 6], [1, 3, 4], [1, 4, 5], [2, 5, 3], [3, 5, 2], [1, 5, 4], [2, 3, 5], [3, 4, 2]
  ];
  for (const [a, b, k] of more) {
    if (qs.length >= 45) break;
    const c = a * k, d = b * k;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'medium', topic: 'equivalent',
      titleEn: `Write ${a}/${b} with denominator ${d}`, titleZh: `把 ${a}/${b} 写成分母 ${d}`,
      qEn: `${a}/${b} = ?/${d}`, qZh: `${a}/${b} = ?/${d}`,
      correct: `${c}/${d}`, wrongs: [`${a}/${d}`, `${c}/${b}`, `${c + 1}/${d}`, `${a * (k + 1)}/${d}`],
      expEn: `×${k}: ${a}/${b} = ${c}/${d}.`, expZh: `上下同乘 ${k}：${a}/${b} = ${c}/${d}。`
    }));
  }
  while (qs.length < 45) {
    const a = 1 + (qs.length % 4), b = a + 1 + (qs.length % 3), k = 2 + (qs.length % 3);
    const c = a * k, d = b * k;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 1, difficulty: 'easy', topic: 'equivalent',
      titleEn: `${a}/${b} = ${c}/□`, titleZh: `${a}/${b} = ${c}/□`,
      qEn: `${a}/${b} = ${c}/□. What is □?`, qZh: `${a}/${b} = ${c}/□，□ 是多少？`,
      correct: String(d), wrongs: [String(d + 1), String(b), String(c), String(d - 1)],
      expEn: `□ = ${d}.`, expZh: `□ = ${d}。`
    }));
  }
  return qs.slice(0, 45).map((q, i) => {
    q.meta.question_number = i + 1;
    q.title.en = q.title.en.replace(/Q\d+/, `Q${i + 1}`);
    q.title.zh = q.title.zh.replace(/第\d+题/, `第${i + 1}题`);
    return q;
  });
}

// ---------- 2. Reduce & common denominator (45) ----------
function buildReduceTong() {
  const setTitle = '分数-约分与通分';
  const setEn = 'Simplify & Common Denominator';
  const setZh = '约分与通分';
  const qs = [];
  let qn = 1;
  const reduceList = [
    [2, 4], [3, 6], [4, 8], [4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15],
    [4, 10], [6, 10], [8, 10], [2, 8], [3, 9], [5, 10], [6, 12], [8, 16], [9, 15],
    [10, 12], [12, 18], [14, 21], [15, 20], [16, 24], [18, 24]
  ];
  for (const [n, d] of reduceList) {
    const [sn, sd] = simplify(n, d);
    if (sn === n) continue;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'easy', topic: 'simplify',
      titleEn: `Simplify ${n}/${d}`, titleZh: `约分 ${n}/${d}`,
      qEn: `Simplify ${n}/${d} to lowest terms.`, qZh: `把 ${n}/${d} 约成最简分数。`,
      correct: `${sn}/${sd}`, wrongs: [`${n}/${sd}`, `${sn}/${d}`, `${sn + 1}/${sd}`, `${n / (gcd(n, d) === 1 ? 1 : gcd(n, d))}/${sd}`],
      expEn: `Divide by ${gcd(n, d)} → ${sn}/${sd}.`, expZh: `上下同除以 ${gcd(n, d)} → ${sn}/${sd}。`
    }));
  }
  const tongPairs = [
    [1, 2, 1, 3], [1, 2, 1, 4], [1, 3, 1, 4], [1, 2, 1, 5], [1, 3, 1, 6],
    [1, 4, 1, 6], [2, 3, 1, 2], [1, 4, 1, 3], [2, 5, 1, 2], [1, 6, 1, 4],
    [3, 4, 1, 2], [2, 3, 1, 4], [1, 5, 1, 10], [3, 5, 1, 2], [1, 3, 2, 5]
  ];
  for (const [a, b, c, d] of tongPairs) {
    const m = lcm(b, d);
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'medium', topic: 'common_denominator',
      titleEn: `LCD of ${a}/${b} and ${c}/${d}`, titleZh: `${a}/${b} 与 ${c}/${d} 的公分母`,
      qEn: `What is the least common denominator of ${a}/${b} and ${c}/${d}?`,
      qZh: `${a}/${b} 和 ${c}/${d} 通分时，最小公分母是多少？`,
      correct: String(m), wrongs: [String(b * d), String(b + d), String(Math.max(b, d)), String(m + b)],
      expEn: `LCM of ${b} and ${d} is ${m}.`, expZh: `${b} 和 ${d} 的最小公倍数是 ${m}。`
    }));
  }
  // rewrite with given denominator
  const rewrite = [[1, 2, 12], [1, 3, 12], [1, 4, 12], [2, 3, 12], [3, 4, 12], [1, 5, 10], [2, 5, 10]];
  for (const [a, b, den] of rewrite) {
    if (den % b !== 0) continue;
    const num = a * (den / b);
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'medium', topic: 'common_denominator',
      titleEn: `${a}/${b} with denominator ${den}`, titleZh: `${a}/${b} 通分为分母 ${den}`,
      qEn: `Rewrite ${a}/${b} with denominator ${den}.`, qZh: `把 ${a}/${b} 写成分母是 ${den} 的分数。`,
      correct: `${num}/${den}`, wrongs: [`${a}/${den}`, `${num}/${b}`, `${num + 1}/${den}`, `${a * den}/${den}`],
      expEn: `×${den / b}: ${num}/${den}.`, expZh: `上下同乘 ${den / b}：${num}/${den}。`
    }));
  }
  while (qs.length < 45) {
    const n = 2 * (1 + (qs.length % 6)), d = n + 2 * (1 + (qs.length % 4));
    const g = gcd(n, d);
    if (g === 1) { qs.length; continue; }
    const [sn, sd] = simplify(n, d);
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 1, difficulty: 'easy', topic: 'simplify',
      titleEn: `Numerator after simplifying ${n}/${d}`, titleZh: `${n}/${d} 约分后的分子`,
      qEn: `Simplify ${n}/${d}. What is the new numerator?`, qZh: `约分 ${n}/${d} 后，分子是多少？`,
      correct: String(sn), wrongs: [String(n), String(sd), String(sn + 1), String(g)],
      expEn: `New numerator ${sn}.`, expZh: `新分子是 ${sn}。`
    }));
  }
  return qs.slice(0, 45).map((q, i) => {
    q.meta.question_number = i + 1;
    q.title.en = q.title.en.replace(/Q\d+/, `Q${i + 1}`);
    q.title.zh = q.title.zh.replace(/第\d+题/, `第${i + 1}题`);
    return q;
  });
}

// ---------- 3. Easy word problems (45) ----------
function buildEasyStories() {
  const setTitle = '分数-应用题简易';
  const setEn = 'Fraction Word Problems · Easy';
  const setZh = '分数应用题 · 简易';
  const qs = [];
  let qn = 1;
  // of a whole
  const ofWhole = [
    [12, 2], [12, 3], [12, 4], [16, 2], [16, 4], [18, 2], [18, 3], [20, 2], [20, 4], [20, 5],
    [24, 2], [24, 3], [24, 4], [24, 6], [30, 2], [30, 3], [30, 5], [36, 2], [36, 3], [36, 4]
  ];
  for (const [N, d] of ofWhole) {
    const ans = N / d;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 1, difficulty: 'easy', topic: 'word_easy',
      titleEn: `${N} take 1/${d}`, titleZh: `${N} 的 1/${d}`,
      qEn: `There are ${N} candies. Take 1/${d} of them. How many?`,
      qZh: `有 ${N} 颗糖，拿走其中的 1/${d}，拿走几颗？`,
      correct: String(ans), wrongs: [String(N - ans), String(d), String(ans + 1), String(N / 2 === ans ? ans + 2 : Math.floor(N / 2))],
      expEn: `1/${d} of ${N} = ${ans}.`, expZh: `${N} 的 1/${d} = ${ans}。`
    }));
  }
  // unit fraction → whole
  const unitWhole = [
    [3, 4], [4, 3], [5, 4], [6, 3], [5, 5], [7, 3], [8, 4], [6, 5], [9, 3], [4, 5]
  ];
  for (const [part, d] of unitWhole) {
    const whole = part * d;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'easy', topic: 'word_easy',
      titleEn: `1/${d} is ${part}, find whole`, titleZh: `1/${d} 是 ${part}，求整体`,
      qEn: `1/${d} of a ribbon is ${part} m. How long is the whole ribbon?`,
      qZh: `丝带的 1/${d} 是 ${part} 米。整条有多长？`,
      correct: String(whole), wrongs: [String(part), String(part + d), String(whole + part), String(d)],
      expEn: `${part} × ${d} = ${whole}.`, expZh: `${part} × ${d} = ${whole}。`
    }));
  }
  // remaining after take 1/n
  const remain = [[12, 3], [12, 4], [16, 4], [20, 4], [20, 5], [24, 3], [24, 4], [30, 5], [18, 3], [15, 3]];
  for (const [N, d] of remain) {
    const left = N - N / d;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'easy', topic: 'word_easy',
      titleEn: `${N} give 1/${d}, left?`, titleZh: `${N} 送出 1/${d}，还剩`,
      qEn: `A box has ${N} pencils. Give away 1/${d}. How many are left?`,
      qZh: `盒子里有 ${N} 支铅笔，送出 1/${d}，还剩几支？`,
      correct: String(left), wrongs: [String(N / d), String(N), String(left - 1), String(d)],
      expEn: `${N} − ${N / d} = ${left}.`, expZh: `${N} − ${N / d} = ${left}。`
    }));
  }
  while (qs.length < 45) {
    const N = 10 + (qs.length % 5) * 2;
    const d = 2;
    const ans = N / d;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 1, difficulty: 'easy', topic: 'word_easy',
      titleEn: `Half of ${N}`, titleZh: `${N} 的一半`,
      qEn: `What is 1/2 of ${N}?`, qZh: `${N} 的 1/2 是多少？`,
      correct: String(ans), wrongs: [String(N), String(ans + 1), String(2), String(ans - 1)],
      expEn: `${N} ÷ 2 = ${ans}.`, expZh: `${N} ÷ 2 = ${ans}。`
    }));
  }
  return qs.slice(0, 45).map((q, i) => {
    q.meta.question_number = i + 1;
    q.title.en = q.title.en.replace(/Q\d+/, `Q${i + 1}`);
    q.title.zh = q.title.zh.replace(/第\d+题/, `第${i + 1}题`);
    return q;
  });
}

// ---------- 4. Advanced word problems (45) ----------
function buildAdvStories() {
  const setTitle = '分数-应用题进阶';
  const setEn = 'Fraction Word Problems · Advanced';
  const setZh = '分数应用题 · 进阶';
  const qs = [];
  let qn = 1;
  // k/d known → whole
  const knownParts = [
    [2, 5, 4], [2, 5, 6], [3, 4, 3], [3, 5, 3], [2, 3, 4], [2, 3, 5], [3, 4, 6],
    [2, 7, 4], [3, 5, 6], [4, 5, 4], [2, 5, 8], [3, 4, 9], [2, 6, 4], [3, 6, 5]
  ];
  for (const [k, d, share] of knownParts) {
    const known = k * share, whole = d * share;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 3, difficulty: 'medium', topic: 'word_advanced',
      titleEn: `${k}/${d} is ${known}, find whole`, titleZh: `${k}/${d} 是 ${known}，求整体`,
      qEn: `${k}/${d} of a class is ${known} students. How many students in all?`,
      qZh: `全班的 ${k}/${d} 是 ${known} 人。全班有多少人？`,
      correct: String(whole), wrongs: [String(known), String(share), String(known + share), String(whole + d)],
      expEn: `One share ${share}; whole ${share}×${d}=${whole}.`, expZh: `一份 ${share}；整体 ${share}×${d}=${whole}。`
    }));
  }
  // two-step: take fraction then subtract/add
  const twoStep = [
    [20, 4, 3], [24, 4, 2], [30, 5, 4], [16, 4, 1], [18, 3, 2], [24, 3, 3], [40, 5, 5], [36, 4, 4]
  ];
  for (const [N, d, extra] of twoStep) {
    const eaten = N / d, left = N - eaten - extra;
    if (left <= 0) continue;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 3, difficulty: 'medium', topic: 'word_advanced',
      titleEn: `${N}: eat 1/${d} then ${extra}`, titleZh: `${N}：先吃 1/${d} 再吃 ${extra}`,
      qEn: `${N} cookies. Eat 1/${d}, then eat ${extra} more. How many left?`,
      qZh: `有 ${N} 块饼干，先吃 1/${d}，再吃 ${extra} 块。还剩几块？`,
      correct: String(left), wrongs: [String(eaten), String(N - eaten), String(extra), String(left + 1)],
      expEn: `Eat ${eaten}, then ${extra}; left ${left}.`, expZh: `先吃 ${eaten}，再吃 ${extra}，剩 ${left}。`
    }));
  }
  // left is k/d
  const leftIs = [
    [3, 4, 6], [3, 4, 9], [2, 3, 8], [2, 3, 6], [3, 5, 6], [4, 5, 4], [2, 5, 8], [3, 4, 12]
  ];
  for (const [k, d, share] of leftIs) {
    const known = k * share, whole = d * share;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 3, difficulty: 'hard', topic: 'word_advanced',
      titleEn: `${k}/${d} left = ${known}`, titleZh: `剩下 ${k}/${d} = ${known}`,
      qEn: `${k}/${d} of the paper is left, and that is ${known} sheets. How many sheets at the start?`,
      qZh: `还剩纸的 ${k}/${d}，而且是 ${known} 张。原来有多少张？`,
      correct: String(whole), wrongs: [String(known), String(share), String(known + share), String(whole - share)],
      expEn: `${known}÷${k}=${share}; ×${d}=${whole}.`, expZh: `${known}÷${k}=${share}；×${d}=${whole}。`
    }));
  }
  // of of
  const ofOf = [
    [24, 3, 2], [30, 3, 2], [20, 4, 2], [36, 3, 2], [40, 4, 2], [18, 3, 2], [24, 4, 2], [32, 4, 2]
  ];
  for (const [N, d1, d2] of ofOf) {
    const part = N / d1, ans = part / d2;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 3, difficulty: 'hard', topic: 'word_advanced',
      titleEn: `1/${d1} of ${N}, then half of that`, titleZh: `${N} 的 1/${d1}，再取其 1/${d2}`,
      qEn: `A farm has ${N} flowers. 1/${d1} are yellow. Half of the yellow flowers are put in a vase. How many in the vase?`,
      qZh: `花园有 ${N} 朵花，其中 1/${d1} 是黄花。黄花的 1/${d2} 插进花瓶。花瓶里有几朵？`,
      correct: String(ans), wrongs: [String(part), String(N / d2), String(ans + 1), String(d1)],
      expEn: `Yellow ${part}; vase ${ans}.`, expZh: `黄花 ${part}；花瓶 ${ans}。`
    }));
  }
  while (qs.length < 45) {
    const share = 2 + (qs.length % 5), k = 2, d = 5, known = k * share, whole = d * share;
    qs.push(item({
      setTitle, setEn, setZh, qn: qn++, points: 2, difficulty: 'medium', topic: 'word_advanced',
      titleEn: `2/5 is ${known}`, titleZh: `2/5 是 ${known}`,
      qEn: `2/5 of a bag of apples is ${known}. How many apples in the bag?`,
      qZh: `一袋苹果的 2/5 是 ${known} 个。这袋一共多少个？`,
      correct: String(whole), wrongs: [String(known), String(share), String(whole + 2), String(known * 2)],
      expEn: `${known}÷2×5=${whole}.`, expZh: `${known}÷2×5=${whole}。`
    }));
  }
  return qs.slice(0, 45).map((q, i) => {
    q.meta.question_number = i + 1;
    q.title.en = q.title.en.replace(/Q\d+/, `Q${i + 1}`);
    q.title.zh = q.title.zh.replace(/第\d+题/, `第${i + 1}题`);
    return q;
  });
}

const banks = [
  ['分数-等价分数.json', buildEquivalent()],
  ['分数-约分与通分.json', buildReduceTong()],
  ['分数-应用题简易.json', buildEasyStories()],
  ['分数-应用题进阶.json', buildAdvStories()]
];

let total = 0;
for (const [name, data] of banks) {
  // ensure unique choices in each item
  for (const q of data) {
    const texts = q.choices.map((c) => c.en);
    if (new Set(texts).size !== texts.length) {
      console.warn('dup in', name, q.meta.question_number, texts);
    }
  }
  fs.writeFileSync(path.join(outDir, name), JSON.stringify(data, null, 2), 'utf8');
  total += data.length;
  console.log(name, data.length);
}
console.log('TOTAL', total);
