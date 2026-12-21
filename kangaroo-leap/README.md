# 袋鼠跃级 Kangaroo Leap（G4）

Higher-grade track for **四年级 / Grade 4**. Companion to `kangaroo-hop` (G3).

| | kangaroo-hop | kangaroo-leap（本目录） |
|---|---|---|
| 年级 | ~G3 | **G4 only** |
| G5 | — | **以后单独新建目录**，不写进 Leap |
| 引擎 | 自有 | **技术同源**（从 Hop 复制后改品牌），**数据完全独立** |
| 已开放 | （Hop 未做组仍在 Hop 做） | **分数营 A–E** + **混合运算营 A–D** + **大数** + **小数 1** + **因数倍数** + **周长面积** + **时间钱币** + **竞赛思维** |

## 打开方式

用浏览器打开本目录的 `index.html`（勿与 Hop 的 `index.html` 混用）。

已开放训练营：
- `series/frac1.html` 分数营 A：再认识
- `series/frac2.html` 分数营 B：等价与比较
- `series/frac2b.html` 等价分数 · 加练 1（1/2=3/6 等）
- `series/frac2c.html` 等价分数 · 加练 2（约分后再比）
- `series/frac2d.html` 等价分数 · 加练 3
- `series/fracr1.html` 约分与通分
- `series/frac3.html` 分数营 C：同分母加减
- `series/frac4.html` 分数营 D：一个数的几分之几
- `series/frac5easy.html` 分数应用题 · 入门（低难度）
- `series/frac5.html` 分数营 E：分数应用题
- `series/frac5b.html` 分数应用题 · 加练
- `series/mix1.html` 混合运算营 A：顺序与括号
- `series/mix1b.html` 顺序与括号 · 加练 1
- `series/mix1c.html` 顺序与括号 · 加练 2
- `series/mix2.html` 混合运算营 B：多步与缺数
- `series/mix2b.html` 多步与缺数 · 加练 1
- `series/mix2c.html` 多步与缺数 · 加练 2
- `series/mix3.html` 混合运算营 C：分数混合运算
- `series/mix4.html` 混合运算营 D：应用题与干扰信息
- `series/big1.html` 大数与估算：万以内与四舍五入
- `series/dec1.html` 小数营 1：十分位与百分位
- `series/fact1.html` 因数倍数入门
- `series/geom1.html` 周长面积：长方形与正方形
- `series/time1.html` 时间钱币：经过时间与找零
- `series/think1.html` 竞赛思维：规律与逻辑
- `series/div1.html` 除法营 1：平均分与表内除法
- `series/div1b.html` 除法营 2：有余数的除法
- `series/div1c.html` 除法营 3：两位数除以一位数
- `series/div2.html` 除法营 4：三位数除以一位数
- `series/div2b.html` 除法营 5：更难余数与两步
- `series/div2c.html` 除法营 6：除以整十与两位数
- `div-demo.html` 除法竖式动态演示（除、乘、减、落下，并说明试商）
- `year5-calc.html` Year 5 笔算：乘以两位数、最多四位数除以一位数、试商
- `mul-lesson.html` 网页讲解：笔算乘法，乘以两位数（中文朗读，可暂停、回看）
- `div-lesson.html` 网页讲解：除法，短除法与试商（中文朗读，可暂停、回看）
- `frac-lesson.html` 网页讲解：分数，上下约分（中文朗读，可暂停、回看）
- `videos/乘法-乘以两位数-中文.mp4` 中文讲解视频：笔算乘以两位数

在线：https://wenxiuxie.github.io/mk/kangaroo-leap/

Leap 专属小游戏（`engine/leap_games.js`）：
- 分数：双胞胎 · 蛋糕点分数 · 涂色挑战 · 接星星 · 过河 · 翻翻乐 · 披萨订单 · 分数跳格子 · 分碗达人 · 补齐罐子 · 两步小径 · 同分母接龙 · 十分位双胞胎
- 混合运算：先算谁 · 运算冲刺 · 括号修理工 · 运算三连击 · 算式机器 · 缺数转盘 · 多余的数
- 大数：四舍五入冲刺
- 因数 / 几何 / 时间 / 思维：因数泡泡 · 篱笆与地板 · 找零追击 · 找规律
- 除法：除法冲刺

## 独立原则（请保持）

1. **不要**让 Leap 的 `index.html` 去加载 Hop 的 `series/*.js`
2. **不要**让 Hop 去加载 Leap 的分数题
3. 两边的 `engine/` 是各自副本；改 Leap 引擎不影响 Hop
4. 本地存储键目前仍可能与 Hop 共用语言/声音开关（仅 UI 偏好）；题库互不共享

## 提纲

见 [训练营提纲.md](训练营提纲.md)。  
各类别开通/更新时间与自检勾选见 [类别时间核对.md](类别时间核对.md)。  
薄弱加练 JSON 题库（180 题 / 4 文件）见 [题库/](题库/)。
