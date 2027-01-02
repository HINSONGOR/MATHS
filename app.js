'use strict';

window.onerror = function(msg, src, line){
  const el = document.getElementById('load-msg');
  if(el) el.textContent = '錯誤：' + msg + ' (行' + line + ')';
  return false;
};

/* ════════════════════════════════════════════════
   QUESTION BANK
   ════════════════════════════════════════════════ */
const QB = {

/* ─── 整數運算 ─── */
integer: [],


/* ─── 分數 ─── */
fraction: [
  { id:'fr1', text:'計算：<sup>3</sup>/<sub>4</sub> + <sup>5</sup>/<sub>6</sub> = ?',
    opts:['1<sup>7</sup>/<sub>12</sub>','1<sup>1</sup>/<sub>2</sub>','1<sup>5</sup>/<sub>12</sub>','1<sup>2</sup>/<sub>3</sub>'], ans:0,
    expl:'第一步：分母通分為 12：<br><sup>3</sup>/<sub>4</sub> = <sup>9</sup>/<sub>12</sub>，<sup>5</sup>/<sub>6</sub> = <sup>10</sup>/<sub>12</sub><br>第二步：分子相加：<br><sup>9</sup>/<sub>12</sub> + <sup>10</sup>/<sub>12</sub> = <sup>19</sup>/<sub>12</sub><br>第三步：化為帶分數：<sup>19</sup>/<sub>12</sub> = <strong class="correct-hl">1<sup>7</sup>/<sub>12</sub></strong>' },
  { id:'fr2', text:'計算：2<sup>1</sup>/<sub>3</sub> − 1<sup>3</sup>/<sub>4</sub> = ?',
    opts:['<sup>7</sup>/<sub>12</sub>','<sup>5</sup>/<sub>12</sub>','<sup>1</sup>/<sub>2</sub>','<sup>11</sup>/<sub>12</sub>'], ans:0,
    expl:'第一步：化為假分數：<br>2<sup>1</sup>/<sub>3</sub> = <sup>7</sup>/<sub>3</sub>，1<sup>3</sup>/<sub>4</sub> = <sup>7</sup>/<sub>4</sub><br>第二步：通分為 12：<br><sup>7</sup>/<sub>3</sub> = <sup>28</sup>/<sub>12</sub>，<sup>7</sup>/<sub>4</sub> = <sup>21</sup>/<sub>12</sub><br>第三步：相減：28 − 21 = 7<br>差 = <strong class="correct-hl"><sup>7</sup>/<sub>12</sub></strong>' },
  { id:'fr3', text:'計算：<sup>3</sup>/<sub>5</sub> × <sup>5</sup>/<sub>6</sub> = ?',
    opts:['<sup>1</sup>/<sub>2</sub>','<sup>3</sup>/<sub>4</sub>','<sup>2</sup>/<sub>5</sub>','<sup>1</sup>/<sub>3</sub>'], ans:0,
    expl:'第一步：分子相乘、分母相乘：<br>3 × 5 = 15，5 × 6 = 30<br><sup>15</sup>/<sub>30</sub><br>第二步：化簡（同除 15）：<br><sup>15</sup>/<sub>30</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>2</sub></strong>' },
  { id:'fr4', text:'計算：<sup>5</sup>/<sub>8</sub> ÷ <sup>5</sup>/<sub>4</sub> = ?',
    opts:['<sup>1</sup>/<sub>2</sub>','<sup>2</sup>/<sub>5</sub>','<sup>25</sup>/<sub>32</sub>','<sup>4</sup>/<sub>5</sub>'], ans:0,
    expl:'第一步：除以分數＝乘以其倒數：<br><sup>5</sup>/<sub>8</sub> ÷ <sup>5</sup>/<sub>4</sub> = <sup>5</sup>/<sub>8</sub> × <sup>4</sup>/<sub>5</sub><br>第二步：分子分母相乘：<br><sup>20</sup>/<sub>40</sub><br>第三步：化簡：<sup>20</sup>/<sub>40</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>2</sub></strong>' },
  { id:'fr5', text:'化簡分數 <sup>24</sup>/<sub>36</sub>',
    opts:['<sup>1</sup>/<sub>2</sub>','<sup>2</sup>/<sub>3</sub>','<sup>3</sup>/<sub>4</sub>','<sup>4</sup>/<sub>6</sub>'], ans:1,
    expl:'第一步：求 24 和 36 的 H.C.F.：<br>24 = 2³×3，36 = 2²×3²，H.C.F. = 2²×3 = 12<br>第二步：分子分母同除 12：<br><sup>24÷12</sup>/<sub>36÷12</sub> = <strong class="correct-hl"><sup>2</sup>/<sub>3</sub></strong>' },
  { id:'fr6', text:'把 3<sup>2</sup>/<sub>5</sub> 化成假分數',
    opts:['<sup>15</sup>/<sub>5</sub>','<sup>16</sup>/<sub>5</sub>','<sup>17</sup>/<sub>5</sub>','<sup>18</sup>/<sub>5</sub>'], ans:2,
    expl:'第一步：整數部分乘分母，加分子：<br>3 × 5 + 2 = 17<br>第二步：分母不變：<br>3<sup>2</sup>/<sub>5</sub> = <strong class="correct-hl"><sup>17</sup>/<sub>5</sub></strong>' },
  { id:'fr7', text:'270 的 <sup>2</sup>/<sub>3</sub> 是多少？',
    opts:['135','160','180','200'], ans:2,
    expl:'第一步：先除以分母：<br>270 ÷ 3 = 90<br>第二步：再乘分子：<br>90 × 2 = <strong class="correct-hl">180</strong>' },
  { id:'fr8', text:'<sup>3</sup>/<sub>4</sub> ÷ <sup>1</sup>/<sub>8</sub> = ?',
    opts:['3','6','<sup>3</sup>/<sub>32</sub>','<sup>3</sup>/<sub>2</sub>'], ans:1,
    expl:'第一步：除以分數＝乘以其倒數：<br><sup>3</sup>/<sub>4</sub> ÷ <sup>1</sup>/<sub>8</sub> = <sup>3</sup>/<sub>4</sub> × 8<br>第二步：計算：<br>3 × 8 ÷ 4 = 24 ÷ 4 = <strong class="correct-hl">6</strong>' },
  { id:'fr9', text:'哪個分數較大：<sup>7</sup>/<sub>8</sub> 還是 <sup>11</sup>/<sub>13</sub>？',
    opts:['<sup>7</sup>/<sub>8</sub> 較大','<sup>11</sup>/<sub>13</sub> 較大','兩者相等','無法比較'], ans:0,
    expl:'第一步：分別化為小數方便比較：<br><sup>7</sup>/<sub>8</sub> = 7÷8 = 0.875<br><sup>11</sup>/<sub>13</sub> = 11÷13 ≈ 0.846<br>第二步：比較：0.875 > 0.846<br>所以 <strong class="correct-hl"><sup>7</sup>/<sub>8</sub> 較大</strong>' },
  { id:'fr10', text:'1<sup>1</sup>/<sub>2</sub> × 2<sup>2</sup>/<sub>3</sub> = ?',
    opts:['3','4','3<sup>2</sup>/<sub>3</sub>','4<sup>2</sup>/<sub>3</sub>'], ans:1,
    expl:'第一步：化為假分數：<br>1<sup>1</sup>/<sub>2</sub> = <sup>3</sup>/<sub>2</sub>，2<sup>2</sup>/<sub>3</sub> = <sup>8</sup>/<sub>3</sub><br>第二步：分子分母相乘：<br><sup>3</sup>/<sub>2</sub> × <sup>8</sup>/<sub>3</sub> = <sup>24</sup>/<sub>6</sub><br>第三步：化簡：24 ÷ 6 = <strong class="correct-hl">4</strong>' },
  { id:'fr11', text:'計算：<sup>3</sup>/<sub>4</sub> + <sup>1</sup>/<sub>6</sub> − <sup>1</sup>/<sub>3</sub> = ?',
    opts:['<sup>7</sup>/<sub>12</sub>','<sup>5</sup>/<sub>12</sub>','<sup>11</sup>/<sub>12</sub>','<sup>1</sup>/<sub>4</sub>'], ans:0,
    expl:'第一步：分母通分為 12：<br><sup>3</sup>/<sub>4</sub> = <sup>9</sup>/<sub>12</sub>，<sup>1</sup>/<sub>6</sub> = <sup>2</sup>/<sub>12</sub>，<sup>1</sup>/<sub>3</sub> = <sup>4</sup>/<sub>12</sub><br>第二步：分子相加減：<br>9 + 2 − 4 = 7<br>結果 = <strong class="correct-hl"><sup>7</sup>/<sub>12</sub></strong>' },
  { id:'fr12', text:'計算：2 ÷ <sup>2</sup>/<sub>3</sub> × <sup>1</sup>/<sub>2</sub> = ?',
    opts:['<sup>2</sup>/<sub>3</sub>','<sup>3</sup>/<sub>2</sub>','1','<sup>4</sup>/<sub>3</sub>'], ans:1,
    expl:'第一步：由左至右，先算除法：<br>2 ÷ <sup>2</sup>/<sub>3</sub> = 2 × <sup>3</sup>/<sub>2</sub> = 3<br>第二步：再乘：<br>3 × <sup>1</sup>/<sub>2</sub> = <strong class="correct-hl"><sup>3</sup>/<sub>2</sub></strong>' },
  { id:'fr13', text:'計算：(<sup>1</sup>/<sub>2</sub> + <sup>1</sup>/<sub>3</sub>) × 6 = ?',
    opts:['3','4','5','6'], ans:2,
    expl:'第一步：先算括號內（通分為 6）：<br><sup>1</sup>/<sub>2</sub> = <sup>3</sup>/<sub>6</sub>，<sup>1</sup>/<sub>3</sub> = <sup>2</sup>/<sub>6</sub>，相加 = <sup>5</sup>/<sub>6</sub><br>第二步：再乘 6：<br><sup>5</sup>/<sub>6</sub> × 6 = <strong class="correct-hl">5</strong>' },
  { id:'fr14', text:'計算：1<sup>1</sup>/<sub>4</sub> ÷ 2<sup>1</sup>/<sub>2</sub> = ?',
    opts:['<sup>1</sup>/<sub>2</sub>','<sup>2</sup>/<sub>5</sub>','<sup>3</sup>/<sub>4</sub>','<sup>5</sup>/<sub>8</sub>'], ans:0,
    expl:'第一步：化為假分數：<br>1<sup>1</sup>/<sub>4</sub> = <sup>5</sup>/<sub>4</sub>，2<sup>1</sup>/<sub>2</sub> = <sup>5</sup>/<sub>2</sub><br>第二步：除以分數＝乘以其倒數：<br><sup>5</sup>/<sub>4</sub> × <sup>2</sup>/<sub>5</sub> = <sup>10</sup>/<sub>20</sub><br>第三步：化簡：<sup>10</sup>/<sub>20</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>2</sub></strong>' },
  { id:'fr15', text:'全班 40 人，其中 <sup>2</sup>/<sub>5</sub> 戴眼鏡，戴眼鏡的有多少人？',
    opts:['8','12','16','20'], ans:2,
    expl:'第一步：先除以分母：<br>40 ÷ 5 = 8<br>第二步：再乘分子：<br>8 × 2 = <strong class="correct-hl">16</strong> 人' },
  { id:'fr16', text:'計算：<sup>7</sup>/<sub>8</sub> × 4 − <sup>1</sup>/<sub>2</sub> = ?',
    opts:['2','3','3<sup>1</sup>/<sub>2</sub>','3<sup>3</sup>/<sub>4</sub>'], ans:1,
    expl:'第一步：先做乘法：<br><sup>7</sup>/<sub>8</sub> × 4 = <sup>28</sup>/<sub>8</sub> = <sup>7</sup>/<sub>2</sub><br>第二步：再做減法（通分為 2）：<br><sup>7</sup>/<sub>2</sub> − <sup>1</sup>/<sub>2</sub> = <sup>6</sup>/<sub>2</sub> = <strong class="correct-hl">3</strong>' },
  { id:'fr17', text:'一條繩長 4<sup>1</sup>/<sub>2</sub> m，剪去 1<sup>3</sup>/<sub>4</sub> m，剩多少米？',
    opts:['2<sup>1</sup>/<sub>4</sub> m','2<sup>3</sup>/<sub>4</sub> m','3<sup>1</sup>/<sub>4</sub> m','3<sup>3</sup>/<sub>4</sub> m'], ans:1,
    expl:'第一步：化為假分數：<br>4<sup>1</sup>/<sub>2</sub> = <sup>9</sup>/<sub>2</sub>，1<sup>3</sup>/<sub>4</sub> = <sup>7</sup>/<sub>4</sub><br>第二步：通分為 4：<br><sup>9</sup>/<sub>2</sub> = <sup>18</sup>/<sub>4</sub><br>第三步：相減：<br><sup>18</sup>/<sub>4</sub> − <sup>7</sup>/<sub>4</sub> = <sup>11</sup>/<sub>4</sub> = <strong class="correct-hl">2<sup>3</sup>/<sub>4</sub></strong> m' },
  { id:'fr18', text:'下列哪個分數最大？',
    opts:['<sup>5</sup>/<sub>6</sub>','<sup>7</sup>/<sub>9</sub>','<sup>3</sup>/<sub>4</sub>','<sup>11</sup>/<sub>15</sub>'], ans:0,
    expl:'第一步：求 6、9、4、15 的公分母：180<br>第二步：分別通分：<br><sup>5</sup>/<sub>6</sub>=<sup>150</sup>/<sub>180</sub>，<sup>7</sup>/<sub>9</sub>=<sup>140</sup>/<sub>180</sub>，<sup>3</sup>/<sub>4</sub>=<sup>135</sup>/<sub>180</sub>，<sup>11</sup>/<sub>15</sub>=<sup>132</sup>/<sub>180</sub><br>第三步：比較分子，150 最大<br>所以 <strong class="correct-hl"><sup>5</sup>/<sub>6</sub></strong> 最大' },
],

/* ─── 小數 ─── */
decimal: [
  { id:'dec1', text:'計算：4.5 × 0.6 = ?',
    opts:['2.7','27','0.27','2.67'], ans:0,
    expl:'第一步：暫時忽略小數點，計算 45 × 6 = 270<br>第二步：數返兩個原數共有多少位小數：4.5 有 1 位，0.6 有 1 位，共 2 位<br>第三步：由右至左數 2 位放回小數點：<strong class="correct-hl">2.7</strong>' },
  { id:'dec2', text:'計算：7.56 ÷ 0.9 = ?',
    opts:['8','8.4','84','0.84'], ans:1,
    expl:'第一步：將除數化為整數，兩數同乘 10：<br>7.56 ÷ 0.9 = 75.6 ÷ 9<br>第二步：計算：75.6 ÷ 9 = <strong class="correct-hl">8.4</strong>' },
  { id:'dec3', text:'把 6.385 四捨五入至兩個小數位',
    opts:['6.38','6.39','6.40','6.4'], ans:1,
    expl:'第一步：看第三位小數（決定是否進位）：5<br>第二步：5 要進位，令第二位小數 8 變成 9<br>6.385 ≈ <strong class="correct-hl">6.39</strong>' },
  { id:'dec4', text:'3.2 + 0.85 − 1.63 = ?',
    opts:['2.42','2.32','1.42','3.42'], ans:0,
    expl:'第一步：先做加法：<br>3.2 + 0.85 = 4.05<br>第二步：再做減法：<br>4.05 − 1.63 = <strong class="correct-hl">2.42</strong>' },
  { id:'dec5', text:'<sup>3</sup>/<sub>8</sub> 化成小數是？',
    opts:['0.35','0.38','0.375','0.625'], ans:2,
    expl:'第一步：分子除以分母，用長除法：<br>30 ÷ 8 = 3 餘 6<br>60 ÷ 8 = 7 餘 4<br>40 ÷ 8 = 5 餘 0<br>結果：3 ÷ 8 = <strong class="correct-hl">0.375</strong>' },
  { id:'dec6', text:'0.6 化成最簡分數是？',
    opts:['<sup>6</sup>/<sub>10</sub>','<sup>3</sup>/<sub>5</sub>','<sup>2</sup>/<sub>3</sub>','<sup>1</sup>/<sub>6</sub>'], ans:1,
    expl:'第一步：先寫成分數：<br>0.6 = <sup>6</sup>/<sub>10</sub><br>第二步：求 H.C.F.(6,10) = 2，分子分母同除 2：<br><sup>6÷2</sup>/<sub>10÷2</sub> = <strong class="correct-hl"><sup>3</sup>/<sub>5</sub></strong>' },
  { id:'dec7', text:'1.4 × 1.4 = ?',
    opts:['1.6','1.86','1.96','2.8'], ans:2,
    expl:'第一步：忽略小數點，計算 14 × 14 = 196<br>第二步：數小數位：1.4 有 1 位，1.4 有 1 位，共 2 位<br>第三步：196 放回 2 位小數：<strong class="correct-hl">1.96</strong>' },
  { id:'dec8', text:'0.028 ÷ 0.007 = ?',
    opts:['0.04','0.4','4','40'], ans:2,
    expl:'第一步：兩數同乘 1000，化為整數：<br>0.028 ÷ 0.007 = 28 ÷ 7<br>第二步：計算：28 ÷ 7 = <strong class="correct-hl">4</strong>' },
  { id:'dec9', text:'下列哪個數最大？',
    opts:['0.305','0.35','0.3','0.053'], ans:1,
    expl:'第一步：統一補足小數位方便比較：<br>0.305、0.350、0.300、0.053<br>第二步：先比十分位：3、3、3、0 → 0.053 最小<br>再比百分位：0、5、0 → <strong class="correct-hl">0.35</strong> 最大' },
  { id:'dec10', text:'(2.5)² = ?',
    opts:['5','5.25','6.25','625'], ans:2,
    expl:'第一步：忽略小數點，計算 25 × 25 = 625<br>第二步：數小數位：2.5 有 1 位，2.5 有 1 位，共 2 位<br>第三步：625 放回 2 位小數：<strong class="correct-hl">6.25</strong>' },
  { id:'dec11', text:'計算：6.3 × 1.5 = ?',
    opts:['9.05','9.45','9.55','9.75'], ans:1,
    expl:'第一步：忽略小數點，計算 63 × 15 = 945<br>第二步：數小數位：6.3 有 1 位，1.5 有 1 位，共 2 位<br>第三步：945 放回 2 位小數：<strong class="correct-hl">9.45</strong>' },
  { id:'dec12', text:'把 0.125 化成最簡分數',
    opts:['<sup>1</sup>/<sub>4</sub>','<sup>1</sup>/<sub>8</sub>','<sup>5</sup>/<sub>40</sub>','<sup>3</sup>/<sub>24</sub>'], ans:1,
    expl:'第一步：先寫成分數：<br>0.125 = <sup>125</sup>/<sub>1000</sub><br>第二步：求 H.C.F.(125,1000) = 125，同除 125：<br><sup>125÷125</sup>/<sub>1000÷125</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>8</sub></strong>' },
  { id:'dec13', text:'4.82 四捨五入至最接近的整數是？',
    opts:['4','5','4.8','4.9'], ans:1,
    expl:'第一步：看十分位（決定是否進位）：8<br>第二步：8 ≥ 5 要進位，個位 4 變成 5<br>4.82 ≈ <strong class="correct-hl">5</strong>' },
  { id:'dec14', text:'計算：12.6 ÷ 0.04 = ?',
    opts:['31.5','315','3.15','3150'], ans:1,
    expl:'第一步：兩數同乘 100，化為整數：<br>12.6 ÷ 0.04 = 1260 ÷ 4<br>第二步：計算：1260 ÷ 4 = <strong class="correct-hl">315</strong>' },
  { id:'dec15', text:'計算：0.3 × 0.3 × 0.3 = ?',
    opts:['0.009','0.027','0.09','0.27'], ans:1,
    expl:'第一步：忽略小數點，計算 3 × 3 × 3 = 27<br>第二步：數小數位：三個 0.3 各有 1 位，共 3 位<br>第三步：27 放回 3 位小數：<strong class="correct-hl">0.027</strong>' },
  { id:'dec16', text:'下列哪個算式得出最大值？',
    opts:['0.9 × 0.9','0.9 + 0.9','0.9 ÷ 0.9','0.9 − 0.9'], ans:1,
    expl:'步驟①分別計算：0.9×0.9=0.81，0.9+0.9=1.8，0.9÷0.9=1，0.9−0.9=0；步驟②比較：1.8最大 → <strong class="correct-hl">0.9+0.9</strong>' },
  { id:'dec17', text:'計算：0.5 + 0.05 + 0.005 = ?',
    opts:['0.0555','0.555','0.5055','0.5505'], ans:1,
    expl:'第一步：統一補足三位小數：<br>0.500 + 0.050 + 0.005<br>第二步：直式相加：<br>= <strong class="correct-hl">0.555</strong>' },
  { id:'dec18', text:'把 <sup>7</sup>/<sub>8</sub> 化成小數',
    opts:['0.75','0.825','0.875','0.9'], ans:2,
    expl:'第一步：分子除以分母，用長除法：<br>70 ÷ 8 = 8 餘 6<br>60 ÷ 8 = 7 餘 4<br>40 ÷ 8 = 5 餘 0<br>結果：7 ÷ 8 = <strong class="correct-hl">0.875</strong>' },
],

/* ─── 百分率 ─── */
percent: [],

/* ─── 百分數和分數互化 ─── */
pct_a: [
    // A
    { id:'pa_a01', cat:'A', text:'35% 化成最簡分數是？', opts:['3<sup>1</sup>/<sub>2</sub>', '<sup>7</sup>/<sub>20</sub>', '<sup>7</sup>/<sub>100</sub>', '<sup>7</sup>/<sub>25</sub>'], ans:1,
      expl:'步驟①「%」即是「除以 100」：35% = <sup>35</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 5：35 ÷ 5 = 7，100 ÷ 5 = 20；步驟③所以 35% = <strong class="correct-hl"><sup>7</sup>/<sub>20</sub></strong>' },
    { id:'pa_a02', cat:'A', text:'55% 化成最簡分數是？', opts:['<sup>11</sup>/<sub>25</sub>', '5<sup>1</sup>/<sub>2</sub>', '<sup>11</sup>/<sub>20</sub>', '<sup>11</sup>/<sub>100</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」：55% = <sup>55</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 5：55 ÷ 5 = 11，100 ÷ 5 = 20；步驟③所以 55% = <strong class="correct-hl"><sup>11</sup>/<sub>20</sub></strong>' },
    { id:'pa_a03', cat:'A', text:'64% 化成最簡分數是？', opts:['6<sup>2</sup>/<sub>5</sub>', '<sup>16</sup>/<sub>25</sub>', '<sup>16</sup>/<sub>100</sub>', '<sup>32</sup>/<sub>50</sub>'], ans:1,
      expl:'步驟①「%」即是「除以 100」：64% = <sup>64</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 4：64 ÷ 4 = 16，100 ÷ 4 = 25；步驟③所以 64% = <strong class="correct-hl"><sup>16</sup>/<sub>25</sub></strong>' },
    { id:'pa_a04', cat:'A', text:'15% 化成最簡分數是？', opts:['<sup>3</sup>/<sub>100</sub>', '1<sup>1</sup>/<sub>2</sub>', '<sup>3</sup>/<sub>25</sub>', '<sup>3</sup>/<sub>20</sub>'], ans:3,
      expl:'步驟①「%」即是「除以 100」：15% = <sup>15</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 5：15 ÷ 5 = 3，100 ÷ 5 = 20；步驟③所以 15% = <strong class="correct-hl"><sup>3</sup>/<sub>20</sub></strong>' },
    { id:'pa_a05', cat:'A', text:'85% 化成最簡分數是？', opts:['<sup>17</sup>/<sub>20</sub>', '8<sup>1</sup>/<sub>2</sub>', '<sup>17</sup>/<sub>25</sub>', '<sup>17</sup>/<sub>100</sub>'], ans:0,
      expl:'步驟①「%」即是「除以 100」：85% = <sup>85</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 5：85 ÷ 5 = 17，100 ÷ 5 = 20；步驟③所以 85% = <strong class="correct-hl"><sup>17</sup>/<sub>20</sub></strong>' },
    { id:'pa_a06', cat:'A', text:'12% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>12</sub>', '<sup>6</sup>/<sub>50</sub>', '1<sup>1</sup>/<sub>5</sub>', '<sup>3</sup>/<sub>25</sub>'], ans:3,
      expl:'步驟①「%」即是「除以 100」：12% = <sup>12</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 4：12 ÷ 4 = 3，100 ÷ 4 = 25；步驟③所以 12% = <strong class="correct-hl"><sup>3</sup>/<sub>25</sub></strong>' },
    { id:'pa_a07', cat:'A', text:'72% 化成最簡分數是？', opts:['<sup>18</sup>/<sub>25</sub>', '<sup>36</sup>/<sub>50</sub>', '<sup>18</sup>/<sub>100</sub>', '7<sup>1</sup>/<sub>5</sub>'], ans:0,
      expl:'步驟①「%」即是「除以 100」：72% = <sup>72</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 4：72 ÷ 4 = 18，100 ÷ 4 = 25；步驟③所以 72% = <strong class="correct-hl"><sup>18</sup>/<sub>25</sub></strong>' },
    { id:'pa_a08', cat:'A', text:'5% 化成最簡分數是？', opts:['<sup>5</sup>/<sub>100</sub>', '<sup>1</sup>/<sub>5</sub>', '<sup>1</sup>/<sub>2</sub>', '<sup>1</sup>/<sub>20</sub>'], ans:3,
      expl:'步驟①「%」即是「除以 100」：5% = <sup>5</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 5：5 ÷ 5 = 1，100 ÷ 5 = 20；步驟③所以 5% = <strong class="correct-hl"><sup>1</sup>/<sub>20</sub></strong>' },
    { id:'pa_a09', cat:'A', text:'6% 化成最簡分數是？', opts:['<sup>3</sup>/<sub>5</sub>', '<sup>1</sup>/<sub>6</sub>', '<sup>3</sup>/<sub>50</sub>', '<sup>6</sup>/<sub>100</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」：6% = <sup>6</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 2：6 ÷ 2 = 3，100 ÷ 2 = 50；步驟③所以 6% = <strong class="correct-hl"><sup>3</sup>/<sub>50</sub></strong>' },
    { id:'pa_a10', cat:'A', text:'4% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>25</sub>', '<sup>1</sup>/<sub>4</sub>', '<sup>2</sup>/<sub>5</sub>', '<sup>2</sup>/<sub>50</sub>'], ans:0,
      expl:'步驟①「%」即是「除以 100」：4% = <sup>4</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 4：4 ÷ 4 = 1，100 ÷ 4 = 25；步驟③所以 4% = <strong class="correct-hl"><sup>1</sup>/<sub>25</sub></strong>' },
    { id:'pa_a11', cat:'A', text:'95% 化成最簡分數是？', opts:['9<sup>1</sup>/<sub>2</sub>', '<sup>19</sup>/<sub>25</sub>', '<sup>19</sup>/<sub>20</sub>', '<sup>19</sup>/<sub>100</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」：95% = <sup>95</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 5：95 ÷ 5 = 19，100 ÷ 5 = 20；步驟③所以 95% = <strong class="correct-hl"><sup>19</sup>/<sub>20</sub></strong>' },
    { id:'pa_a12', cat:'A', text:'28% 化成最簡分數是？', opts:['<sup>7</sup>/<sub>25</sub>', '2<sup>4</sup>/<sub>5</sub>', '<sup>14</sup>/<sub>50</sub>', '<sup>7</sup>/<sub>20</sub>'], ans:0,
      expl:'步驟①「%」即是「除以 100」：28% = <sup>28</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 4：28 ÷ 4 = 7，100 ÷ 4 = 25；步驟③所以 28% = <strong class="correct-hl"><sup>7</sup>/<sub>25</sub></strong>' },
    { id:'pa_a13', cat:'A', text:'54% 化成最簡分數是？', opts:['5<sup>2</sup>/<sub>5</sub>', '<sup>27</sup>/<sub>50</sub>', '<sup>14</sup>/<sub>25</sub>', '<sup>27</sup>/<sub>100</sub>'], ans:1,
      expl:'步驟①「%」即是「除以 100」：54% = <sup>54</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 2：54 ÷ 2 = 27，100 ÷ 2 = 50；步驟③所以 54% = <strong class="correct-hl"><sup>27</sup>/<sub>50</sub></strong>' },
    { id:'pa_a14', cat:'A', text:'96% 化成最簡分數是？', opts:['9<sup>3</sup>/<sub>5</sub>', '<sup>48</sup>/<sub>50</sub>', '<sup>24</sup>/<sub>25</sub>', '<sup>24</sup>/<sub>100</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」：96% = <sup>96</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 4：96 ÷ 4 = 24，100 ÷ 4 = 25；步驟③所以 96% = <strong class="correct-hl"><sup>24</sup>/<sub>25</sub></strong>' },
    { id:'pa_a15', cat:'A', text:'2% 化成最簡分數是？', opts:['<sup>2</sup>/<sub>100</sub>', '<sup>1</sup>/<sub>5</sub>', '<sup>1</sup>/<sub>50</sub>', '<sup>1</sup>/<sub>2</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」：2% = <sup>2</sup>/<sub>100</sub>；步驟②化簡，分子和分母同時除以 2：2 ÷ 2 = 1，100 ÷ 2 = 50；步驟③所以 2% = <strong class="correct-hl"><sup>1</sup>/<sub>50</sub></strong>' },
    { id:'pa_a16', cat:'A', text:'37% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>37</sub>', '<sup>3</sup>/<sub>7</sub>', '3<sup>7</sup>/<sub>10</sub>', '<sup>37</sup>/<sub>100</sub>'], ans:3,
      expl:'步驟①「%」即是「除以 100」：37% = <sup>37</sup>/<sub>100</sub>；步驟②37 和 100 沒有大於 1 的公因數，不能再化簡；步驟③所以答案是 <strong class="correct-hl"><sup>37</sup>/<sub>100</sub></strong>' },
    { id:'pa_a17', cat:'A', text:'120% 化成最簡帶分數是？', opts:['1<sup>1</sup>/<sub>20</sub>', '1<sup>1</sup>/<sub>2</sub>', '1<sup>2</sup>/<sub>10</sub>', '1<sup>1</sup>/<sub>5</sub>'], ans:3,
      expl:'步驟①「%」即是「除以 100」：120% = <sup>120</sup>/<sub>100</sub>；步驟②化成帶分數：<sup>120</sup>/<sub>100</sub> = 1<sup>20</sup>/<sub>100</sub>；步驟③化簡分數部分（分子、分母同時除以 20）：<sup>20</sup>/<sub>100</sub> = <sup>1</sup>/<sub>5</sub>；步驟④所以 120% = <strong class="correct-hl">1<sup>1</sup>/<sub>5</sub></strong>' },
    { id:'pa_a18', cat:'A', text:'175% 化成最簡帶分數是？', opts:['1<sup>15</sup>/<sub>20</sub>', '1<sup>3</sup>/<sub>4</sub>', '1<sup>1</sup>/<sub>4</sub>', '17<sup>1</sup>/<sub>2</sub>'], ans:1,
      expl:'步驟①「%」即是「除以 100」：175% = <sup>175</sup>/<sub>100</sub>；步驟②化成帶分數：<sup>175</sup>/<sub>100</sub> = 1<sup>75</sup>/<sub>100</sub>；步驟③化簡分數部分（分子、分母同時除以 25）：<sup>75</sup>/<sub>100</sub> = <sup>3</sup>/<sub>4</sub>；步驟④所以 175% = <strong class="correct-hl">1<sup>3</sup>/<sub>4</sub></strong>' },
    { id:'pa_a19', cat:'A', text:'260% 化成最簡帶分數是？', opts:['2<sup>3</sup>/<sub>5</sub>', '2<sup>6</sup>/<sub>10</sub>', '2<sup>1</sup>/<sub>6</sub>', '2<sup>3</sup>/<sub>50</sub>'], ans:0,
      expl:'步驟①「%」即是「除以 100」：260% = <sup>260</sup>/<sub>100</sub>；步驟②化成帶分數：<sup>260</sup>/<sub>100</sub> = 2<sup>60</sup>/<sub>100</sub>；步驟③化簡分數部分（分子、分母同時除以 20）：<sup>60</sup>/<sub>100</sub> = <sup>3</sup>/<sub>5</sub>；步驟④所以 260% = <strong class="correct-hl">2<sup>3</sup>/<sub>5</sub></strong>' },
    { id:'pa_a20', cat:'A', text:'308% 化成最簡帶分數是？', opts:['3<sup>4</sup>/<sub>5</sub>', '3<sup>2</sup>/<sub>25</sub>', '3<sup>4</sup>/<sub>50</sub>', '30<sup>4</sup>/<sub>5</sub>'], ans:1,
      expl:'步驟①「%」即是「除以 100」：308% = <sup>308</sup>/<sub>100</sub>；步驟②化成帶分數：<sup>308</sup>/<sub>100</sub> = 3<sup>8</sup>/<sub>100</sub>；步驟③化簡分數部分（分子、分母同時除以 4）：<sup>8</sup>/<sub>100</sub> = <sup>2</sup>/<sub>25</sub>；步驟④所以 308% = <strong class="correct-hl">3<sup>2</sup>/<sub>25</sub></strong>' },
    // B
    { id:'pa_b01', cat:'B', text:'<sup>13</sup>/<sub>20</sub> 化成百分數是？', opts:['13%', '6.5%', '65%', '26%'], ans:2,
      expl:'步驟①把分母變成 100（分子、分母同時乘 5）：<sup>13</sup>/<sub>20</sub> = <sup>65</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>65</sup>/<sub>100</sub> = <strong class="correct-hl">65%</strong>' },
    { id:'pa_b02', cat:'B', text:'<sup>3</sup>/<sub>5</sub> 化成百分數是？', opts:['6%', '3%', '35%', '60%'], ans:3,
      expl:'步驟①把分母變成 100（分子、分母同時乘 20）：<sup>3</sup>/<sub>5</sub> = <sup>60</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>60</sup>/<sub>100</sub> = <strong class="correct-hl">60%</strong>' },
    { id:'pa_b03', cat:'B', text:'<sup>8</sup>/<sub>25</sub> 化成百分數是？', opts:['32%', '3.2%', '16%', '8%'], ans:0,
      expl:'步驟①把分母變成 100（分子、分母同時乘 4）：<sup>8</sup>/<sub>25</sub> = <sup>32</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>32</sup>/<sub>100</sub> = <strong class="correct-hl">32%</strong>' },
    { id:'pa_b04', cat:'B', text:'<sup>11</sup>/<sub>50</sub> 化成百分數是？', opts:['11%', '22%', '44%', '2.2%'], ans:1,
      expl:'步驟①把分母變成 100（分子、分母同時乘 2）：<sup>11</sup>/<sub>50</sub> = <sup>22</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>22</sup>/<sub>100</sub> = <strong class="correct-hl">22%</strong>' },
    { id:'pa_b05', cat:'B', text:'<sup>19</sup>/<sub>25</sub> 化成百分數是？', opts:['76%', '38%', '19%', '7.6%'], ans:0,
      expl:'步驟①把分母變成 100（分子、分母同時乘 4）：<sup>19</sup>/<sub>25</sub> = <sup>76</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>76</sup>/<sub>100</sub> = <strong class="correct-hl">76%</strong>' },
    { id:'pa_b06', cat:'B', text:'<sup>9</sup>/<sub>25</sub> 化成百分數是？', opts:['3.6%', '9%', '36%', '45%'], ans:2,
      expl:'步驟①把分母變成 100（分子、分母同時乘 4）：<sup>9</sup>/<sub>25</sub> = <sup>36</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>36</sup>/<sub>100</sub> = <strong class="correct-hl">36%</strong>' },
    { id:'pa_b07', cat:'B', text:'<sup>7</sup>/<sub>50</sub> 化成百分數是？', opts:['35%', '7%', '1.4%', '14%'], ans:3,
      expl:'步驟①把分母變成 100（分子、分母同時乘 2）：<sup>7</sup>/<sub>50</sub> = <sup>14</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>14</sup>/<sub>100</sub> = <strong class="correct-hl">14%</strong>' },
    { id:'pa_b08', cat:'B', text:'<sup>2</sup>/<sub>25</sub> 化成百分數是？', opts:['80%', '25%', '0.8%', '8%'], ans:3,
      expl:'步驟①把分母變成 100（分子、分母同時乘 4）：<sup>2</sup>/<sub>25</sub> = <sup>8</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>8</sup>/<sub>100</sub> = <strong class="correct-hl">8%</strong>' },
    { id:'pa_b09', cat:'B', text:'<sup>23</sup>/<sub>50</sub> 化成百分數是？', opts:['4.6%', '46%', '92%', '23%'], ans:1,
      expl:'步驟①把分母變成 100（分子、分母同時乘 2）：<sup>23</sup>/<sub>50</sub> = <sup>46</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>46</sup>/<sub>100</sub> = <strong class="correct-hl">46%</strong>' },
    { id:'pa_b10', cat:'B', text:'<sup>22</sup>/<sub>25</sub> 化成百分數是？', opts:['22%', '88%', '8.8%', '44%'], ans:1,
      expl:'步驟①把分母變成 100（分子、分母同時乘 4）：<sup>22</sup>/<sub>25</sub> = <sup>88</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>88</sup>/<sub>100</sub> = <strong class="correct-hl">88%</strong>' },
    { id:'pa_b11', cat:'B', text:'<sup>12</sup>/<sub>30</sub> 化成百分數是？', opts:['40%', '36%', '4%', '12%'], ans:0,
      expl:'步驟①先化簡（分子、分母同時除以 6）：<sup>12</sup>/<sub>30</sub> = <sup>2</sup>/<sub>5</sub>；步驟②把分母變成 100（分子、分母同時乘 20）：<sup>2</sup>/<sub>5</sub> = <sup>40</sup>/<sub>100</sub>；步驟③分母是 100，分子就是百分數：<sup>40</sup>/<sub>100</sub> = <strong class="correct-hl">40%</strong>' },
    { id:'pa_b12', cat:'B', text:'<sup>21</sup>/<sub>28</sub> 化成百分數是？', opts:['21%', '7.5%', '75%', '28%'], ans:2,
      expl:'步驟①先化簡（分子、分母同時除以 7）：<sup>21</sup>/<sub>28</sub> = <sup>3</sup>/<sub>4</sub>；步驟②把分母變成 100（分子、分母同時乘 25）：<sup>3</sup>/<sub>4</sub> = <sup>75</sup>/<sub>100</sub>；步驟③分母是 100，分子就是百分數：<sup>75</sup>/<sub>100</sub> = <strong class="correct-hl">75%</strong>' },
    { id:'pa_b13', cat:'B', text:'<sup>14</sup>/<sub>40</sub> 化成百分數是？', opts:['35%', '14%', '40%', '3.5%'], ans:0,
      expl:'步驟①先化簡（分子、分母同時除以 2）：<sup>14</sup>/<sub>40</sub> = <sup>7</sup>/<sub>20</sub>；步驟②把分母變成 100（分子、分母同時乘 5）：<sup>7</sup>/<sub>20</sub> = <sup>35</sup>/<sub>100</sub>；步驟③分母是 100，分子就是百分數：<sup>35</sup>/<sub>100</sub> = <strong class="correct-hl">35%</strong>' },
    { id:'pa_b14', cat:'B', text:'<sup>33</sup>/<sub>60</sub> 化成百分數是？', opts:['5.5%', '55%', '33%', '60%'], ans:1,
      expl:'步驟①先化簡（分子、分母同時除以 3）：<sup>33</sup>/<sub>60</sub> = <sup>11</sup>/<sub>20</sub>；步驟②把分母變成 100（分子、分母同時乘 5）：<sup>11</sup>/<sub>20</sub> = <sup>55</sup>/<sub>100</sub>；步驟③分母是 100，分子就是百分數：<sup>55</sup>/<sub>100</sub> = <strong class="correct-hl">55%</strong>' },
    { id:'pa_b15', cat:'B', text:'1<sup>3</sup>/<sub>4</sub> 化成百分數是？', opts:['175%', '75%', '134%', '17.5%'], ans:0,
      expl:'步驟①整數部分：1 = 100%；步驟②分數部分（分子、分母同時乘 25）：<sup>3</sup>/<sub>4</sub> = <sup>75</sup>/<sub>100</sub> = 75%；步驟③相加：100% + 75% = <strong class="correct-hl">175%</strong>' },
    { id:'pa_b16', cat:'B', text:'2<sup>2</sup>/<sub>5</sub> 化成百分數是？', opts:['40%', '240%', '24%', '225%'], ans:1,
      expl:'步驟①整數部分：2 = 200%；步驟②分數部分（分子、分母同時乘 20）：<sup>2</sup>/<sub>5</sub> = <sup>40</sup>/<sub>100</sub> = 40%；步驟③相加：200% + 40% = <strong class="correct-hl">240%</strong>' },
    { id:'pa_b17', cat:'B', text:'1<sup>7</sup>/<sub>20</sub> 化成百分數是？', opts:['13.5%', '35%', '135%', '107%'], ans:2,
      expl:'步驟①整數部分：1 = 100%；步驟②分數部分（分子、分母同時乘 5）：<sup>7</sup>/<sub>20</sub> = <sup>35</sup>/<sub>100</sub> = 35%；步驟③相加：100% + 35% = <strong class="correct-hl">135%</strong>' },
    { id:'pa_b18', cat:'B', text:'3<sup>1</sup>/<sub>2</sub> 化成百分數是？', opts:['35%', '50%', '312%', '350%'], ans:3,
      expl:'步驟①整數部分：3 = 300%；步驟②分數部分（分子、分母同時乘 50）：<sup>1</sup>/<sub>2</sub> = <sup>50</sup>/<sub>100</sub> = 50%；步驟③相加：300% + 50% = <strong class="correct-hl">350%</strong>' },
    { id:'pa_b19', cat:'B', text:'<sup>9</sup>/<sub>5</sub> 化成百分數是？', opts:['80%', '95%', '18%', '180%'], ans:3,
      expl:'步驟①把分母變成 100（分子、分母同時乘 20）：<sup>9</sup>/<sub>5</sub> = <sup>180</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>180</sup>/<sub>100</sub> = <strong class="correct-hl">180%</strong>' },
    { id:'pa_b20', cat:'B', text:'<sup>31</sup>/<sub>20</sub> 化成百分數是？', opts:['15.5%', '31%', '155%', '55%'], ans:2,
      expl:'步驟①把分母變成 100（分子、分母同時乘 5）：<sup>31</sup>/<sub>20</sub> = <sup>155</sup>/<sub>100</sub>；步驟②分母是 100，分子就是百分數：<sup>155</sup>/<sub>100</sub> = <strong class="correct-hl">155%</strong>' },
    // C
    { id:'pa_c01', cat:'C', text:'12<sup>1</sup>/<sub>2</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>12</sub>', '1<sup>1</sup>/<sub>4</sub>', '<sup>1</sup>/<sub>80</sub>', '<sup>1</sup>/<sub>8</sub>'], ans:3,
      expl:'步驟①先把帶分數化成假分數：12<sup>1</sup>/<sub>2</sub> = <sup>25</sup>/<sub>2</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>25</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>25</sup>/<sub>200</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>25</sup>/<sub>200</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>8</sub></strong>' },
    { id:'pa_c02', cat:'C', text:'37<sup>1</sup>/<sub>2</sub>% 化成最簡分數是？', opts:['<sup>3</sup>/<sub>4</sub>', '<sup>3</sup>/<sub>8</sub>', '3<sup>3</sup>/<sub>4</sub>', '<sup>3</sup>/<sub>80</sub>'], ans:1,
      expl:'步驟①先把帶分數化成假分數：37<sup>1</sup>/<sub>2</sub> = <sup>75</sup>/<sub>2</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>75</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>75</sup>/<sub>200</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>75</sup>/<sub>200</sub> = <strong class="correct-hl"><sup>3</sup>/<sub>8</sub></strong>' },
    { id:'pa_c03', cat:'C', text:'2<sup>1</sup>/<sub>2</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>40</sub>', '2<sup>1</sup>/<sub>2</sub>', '<sup>1</sup>/<sub>4</sub>', '<sup>1</sup>/<sub>400</sub>'], ans:0,
      expl:'步驟①先把帶分數化成假分數：2<sup>1</sup>/<sub>2</sub> = <sup>5</sup>/<sub>2</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>5</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>5</sup>/<sub>200</sub>；步驟③化簡（分子、分母同時除以 5）：<sup>5</sup>/<sub>200</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>40</sub></strong>' },
    { id:'pa_c04', cat:'C', text:'7<sup>1</sup>/<sub>2</sub>% 化成最簡分數是？', opts:['<sup>3</sup>/<sub>40</sub>', '<sup>3</sup>/<sub>4</sub>', '7<sup>1</sup>/<sub>2</sub>', '<sup>3</sup>/<sub>400</sub>'], ans:0,
      expl:'步驟①先把帶分數化成假分數：7<sup>1</sup>/<sub>2</sub> = <sup>15</sup>/<sub>2</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>15</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>15</sup>/<sub>200</sub>；步驟③化簡（分子、分母同時除以 5）：<sup>15</sup>/<sub>200</sub> = <strong class="correct-hl"><sup>3</sup>/<sub>40</sub></strong>' },
    { id:'pa_c05', cat:'C', text:'22<sup>1</sup>/<sub>2</sub>% 化成最簡分數是？', opts:['<sup>9</sup>/<sub>20</sub>', '2<sup>1</sup>/<sub>4</sub>', '<sup>9</sup>/<sub>40</sub>', '<sup>9</sup>/<sub>400</sub>'], ans:2,
      expl:'步驟①先把帶分數化成假分數：22<sup>1</sup>/<sub>2</sub> = <sup>45</sup>/<sub>2</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>45</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>45</sup>/<sub>200</sub>；步驟③化簡（分子、分母同時除以 5）：<sup>45</sup>/<sub>200</sub> = <strong class="correct-hl"><sup>9</sup>/<sub>40</sub></strong>' },
    { id:'pa_c06', cat:'C', text:'6<sup>1</sup>/<sub>4</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>16</sub>', '<sup>5</sup>/<sub>8</sub>', '6<sup>1</sup>/<sub>4</sub>', '<sup>1</sup>/<sub>160</sub>'], ans:0,
      expl:'步驟①先把帶分數化成假分數：6<sup>1</sup>/<sub>4</sub> = <sup>25</sup>/<sub>4</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>25</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>25</sup>/<sub>400</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>25</sup>/<sub>400</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>16</sub></strong>' },
    { id:'pa_c07', cat:'C', text:'18<sup>3</sup>/<sub>4</sub>% 化成最簡分數是？', opts:['<sup>3</sup>/<sub>16</sub>', '<sup>3</sup>/<sub>160</sub>', '<sup>3</sup>/<sub>4</sub>', '1<sup>7</sup>/<sub>8</sub>'], ans:0,
      expl:'步驟①先把帶分數化成假分數：18<sup>3</sup>/<sub>4</sub> = <sup>75</sup>/<sub>4</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>75</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>75</sup>/<sub>400</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>75</sup>/<sub>400</sub> = <strong class="correct-hl"><sup>3</sup>/<sub>16</sub></strong>' },
    { id:'pa_c08', cat:'C', text:'43<sup>3</sup>/<sub>4</sub>% 化成最簡分數是？', opts:['<sup>7</sup>/<sub>160</sub>', '<sup>7</sup>/<sub>16</sub>', '<sup>7</sup>/<sub>8</sub>', '4<sup>3</sup>/<sub>8</sub>'], ans:1,
      expl:'步驟①先把帶分數化成假分數：43<sup>3</sup>/<sub>4</sub> = <sup>175</sup>/<sub>4</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>175</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>175</sup>/<sub>400</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>175</sup>/<sub>400</sub> = <strong class="correct-hl"><sup>7</sup>/<sub>16</sub></strong>' },
    { id:'pa_c09', cat:'C', text:'33<sup>1</sup>/<sub>3</sub>% 化成最簡分數是？', opts:['3<sup>1</sup>/<sub>3</sub>', '<sup>1</sup>/<sub>30</sub>', '<sup>1</sup>/<sub>3</sub>', '<sup>33</sup>/<sub>100</sub>'], ans:2,
      expl:'步驟①先把帶分數化成假分數：33<sup>1</sup>/<sub>3</sub> = <sup>100</sup>/<sub>3</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>100</sup>/<sub>3</sub> × <sup>1</sup>/<sub>100</sub> = <sup>100</sup>/<sub>300</sub>；步驟③化簡（分子、分母同時除以 100）：<sup>100</sup>/<sub>300</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>3</sub></strong>' },
    { id:'pa_c10', cat:'C', text:'66<sup>2</sup>/<sub>3</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>15</sub>', '<sup>2</sup>/<sub>3</sub>', '<sup>33</sup>/<sub>50</sub>', '6<sup>2</sup>/<sub>3</sub>'], ans:1,
      expl:'步驟①先把帶分數化成假分數：66<sup>2</sup>/<sub>3</sub> = <sup>200</sup>/<sub>3</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>200</sup>/<sub>3</sub> × <sup>1</sup>/<sub>100</sub> = <sup>200</sup>/<sub>300</sub>；步驟③化簡（分子、分母同時除以 100）：<sup>200</sup>/<sub>300</sub> = <strong class="correct-hl"><sup>2</sup>/<sub>3</sub></strong>' },
    { id:'pa_c11', cat:'C', text:'16<sup>2</sup>/<sub>3</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>60</sub>', '<sup>4</sup>/<sub>25</sub>', '<sup>1</sup>/<sub>6</sub>', '1<sup>2</sup>/<sub>3</sub>'], ans:2,
      expl:'步驟①先把帶分數化成假分數：16<sup>2</sup>/<sub>3</sub> = <sup>50</sup>/<sub>3</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>50</sup>/<sub>3</sub> × <sup>1</sup>/<sub>100</sub> = <sup>50</sup>/<sub>300</sub>；步驟③化簡（分子、分母同時除以 50）：<sup>50</sup>/<sub>300</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>6</sub></strong>' },
    { id:'pa_c12', cat:'C', text:'83<sup>1</sup>/<sub>3</sub>% 化成最簡分數是？', opts:['8<sup>1</sup>/<sub>3</sub>', '<sup>5</sup>/<sub>6</sub>', '<sup>1</sup>/<sub>12</sub>', '<sup>83</sup>/<sub>100</sub>'], ans:1,
      expl:'步驟①先把帶分數化成假分數：83<sup>1</sup>/<sub>3</sub> = <sup>250</sup>/<sub>3</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>250</sup>/<sub>3</sub> × <sup>1</sup>/<sub>100</sub> = <sup>250</sup>/<sub>300</sub>；步驟③化簡（分子、分母同時除以 50）：<sup>250</sup>/<sub>300</sub> = <strong class="correct-hl"><sup>5</sup>/<sub>6</sub></strong>' },
    { id:'pa_c13', cat:'C', text:'8<sup>1</sup>/<sub>3</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>120</sub>', '<sup>2</sup>/<sub>25</sub>', '<sup>5</sup>/<sub>6</sub>', '<sup>1</sup>/<sub>12</sub>'], ans:3,
      expl:'步驟①先把帶分數化成假分數：8<sup>1</sup>/<sub>3</sub> = <sup>25</sup>/<sub>3</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>25</sup>/<sub>3</sub> × <sup>1</sup>/<sub>100</sub> = <sup>25</sup>/<sub>300</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>25</sup>/<sub>300</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>12</sub></strong>' },
    { id:'pa_c14', cat:'C', text:'14<sup>2</sup>/<sub>7</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>70</sub>', '<sup>1</sup>/<sub>7</sub>', '1<sup>3</sup>/<sub>7</sub>', '<sup>7</sup>/<sub>50</sub>'], ans:1,
      expl:'步驟①先把帶分數化成假分數：14<sup>2</sup>/<sub>7</sub> = <sup>100</sup>/<sub>7</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>100</sup>/<sub>7</sub> × <sup>1</sup>/<sub>100</sub> = <sup>100</sup>/<sub>700</sub>；步驟③化簡（分子、分母同時除以 100）：<sup>100</sup>/<sub>700</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>7</sub></strong>' },
    { id:'pa_c15', cat:'C', text:'11<sup>1</sup>/<sub>9</sub>% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>9</sub>', '<sup>1</sup>/<sub>90</sub>', '1<sup>1</sup>/<sub>9</sub>', '<sup>11</sup>/<sub>100</sub>'], ans:0,
      expl:'步驟①先把帶分數化成假分數：11<sup>1</sup>/<sub>9</sub> = <sup>100</sup>/<sub>9</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>100</sup>/<sub>9</sub> × <sup>1</sup>/<sub>100</sub> = <sup>100</sup>/<sub>900</sub>；步驟③化簡（分子、分母同時除以 100）：<sup>100</sup>/<sub>900</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>9</sub></strong>' },
    { id:'pa_c16', cat:'C', text:'4.8% 化成最簡分數是？', opts:['<sup>24</sup>/<sub>500</sub>', '<sup>12</sup>/<sub>25</sub>', '4<sup>4</sup>/<sub>5</sub>', '<sup>6</sup>/<sub>125</sub>'], ans:3,
      expl:'步驟①「%」即是「除以 100」：4.8% = <sup>4.8</sup>/<sub>100</sub>；步驟②分子、分母同時乘 10，把分子變成整數：<sup>48</sup>/<sub>1000</sub>；步驟③化簡（分子、分母同時除以 8）：<sup>48</sup>/<sub>1000</sub> = <strong class="correct-hl"><sup>6</sup>/<sub>125</sub></strong>' },
    { id:'pa_c17', cat:'C', text:'0.5% 化成最簡分數是？', opts:['<sup>1</sup>/<sub>2</sub>', '<sup>1</sup>/<sub>20</sub>', '<sup>1</sup>/<sub>200</sub>', '<sup>5</sup>/<sub>1000</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」：0.5% = <sup>0.5</sup>/<sub>100</sub>；步驟②分子、分母同時乘 10，把分子變成整數：<sup>5</sup>/<sub>1000</sub>；步驟③化簡（分子、分母同時除以 5）：<sup>5</sup>/<sub>1000</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>200</sub></strong>' },
    { id:'pa_c18', cat:'C', text:'<sup>3</sup>/<sub>4</sub>% 化成最簡分數是？', opts:['<sup>3</sup>/<sub>4000</sub>', '<sup>3</sup>/<sub>40</sub>', '<sup>3</sup>/<sub>400</sub>', '<sup>3</sup>/<sub>4</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>3</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>3</sup>/<sub>400</sub>；步驟②3 和 400 沒有大於 1 的公因數，已經是最簡：<strong class="correct-hl"><sup>3</sup>/<sub>400</sub></strong>' },
    { id:'pa_c19', cat:'C', text:'112<sup>1</sup>/<sub>2</sub>% 化成最簡帶分數是？', opts:['1<sup>1</sup>/<sub>4</sub>', '11<sup>1</sup>/<sub>4</sub>', '1<sup>3</sup>/<sub>25</sub>', '1<sup>1</sup>/<sub>8</sub>'], ans:3,
      expl:'步驟①先把帶分數化成假分數：112<sup>1</sup>/<sub>2</sub> = <sup>225</sup>/<sub>2</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>225</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>225</sup>/<sub>200</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>225</sup>/<sub>200</sub> = <sup>9</sup>/<sub>8</sub>；步驟④化成帶分數：<sup>9</sup>/<sub>8</sub> = <strong class="correct-hl">1<sup>1</sup>/<sub>8</sub></strong>' },
    { id:'pa_c20', cat:'C', text:'1<sup>3</sup>/<sub>5</sub>% 化成最簡分數是？', opts:['<sup>4</sup>/<sub>25</sub>', '1<sup>3</sup>/<sub>5</sub>', '<sup>8</sup>/<sub>500</sub>', '<sup>2</sup>/<sub>125</sub>'], ans:3,
      expl:'步驟①先把帶分數化成假分數：1<sup>3</sup>/<sub>5</sub> = <sup>8</sup>/<sub>5</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>8</sup>/<sub>5</sub> × <sup>1</sup>/<sub>100</sub> = <sup>8</sup>/<sub>500</sub>；步驟③化簡（分子、分母同時除以 4）：<sup>8</sup>/<sub>500</sub> = <strong class="correct-hl"><sup>2</sup>/<sub>125</sub></strong>' },
    // D
    { id:'pa_d01', cat:'D', text:'<sup>5</sup>/<sub>8</sub> 化成百分數是？', opts:['58%', '6<sup>1</sup>/<sub>4</sub>%', '62<sup>1</sup>/<sub>2</sub>%', '160%'], ans:2,
      expl:'步驟①分數化百分數，要乘 100%：<sup>5</sup>/<sub>8</sub> × 100% = <sup>500</sup>/<sub>8</sub>%；步驟②化簡（分子、分母同時除以 4）：<sup>500</sup>/<sub>8</sub>% = <sup>125</sup>/<sub>2</sub>%；步驟③化成帶分數：125 ÷ 2 = 62 餘 1，所以答案是 <strong class="correct-hl">62<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pa_d02', cat:'D', text:'<sup>7</sup>/<sub>8</sub> 化成百分數是？', opts:['8<sup>3</sup>/<sub>4</sub>%', '87<sup>1</sup>/<sub>2</sub>%', '78%', '0.875%'], ans:1,
      expl:'步驟①分數化百分數，要乘 100%：<sup>7</sup>/<sub>8</sub> × 100% = <sup>700</sup>/<sub>8</sub>%；步驟②化簡（分子、分母同時除以 4）：<sup>700</sup>/<sub>8</sub>% = <sup>175</sup>/<sub>2</sub>%；步驟③化成帶分數：175 ÷ 2 = 87 餘 1，所以答案是 <strong class="correct-hl">87<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pa_d03', cat:'D', text:'<sup>1</sup>/<sub>3</sub> 化成百分數是？', opts:['33<sup>1</sup>/<sub>3</sub>%', '30%', '13%', '3<sup>1</sup>/<sub>3</sub>%'], ans:0,
      expl:'步驟①分數化百分數，要乘 100%：<sup>1</sup>/<sub>3</sub> × 100% = <sup>100</sup>/<sub>3</sub>%；步驟②化成帶分數：100 ÷ 3 = 33 餘 1，所以答案是 <strong class="correct-hl">33<sup>1</sup>/<sub>3</sub>%</strong>' },
    { id:'pa_d04', cat:'D', text:'<sup>2</sup>/<sub>3</sub> 化成百分數是？', opts:['60%', '6<sup>2</sup>/<sub>3</sub>%', '23%', '66<sup>2</sup>/<sub>3</sub>%'], ans:3,
      expl:'步驟①分數化百分數，要乘 100%：<sup>2</sup>/<sub>3</sub> × 100% = <sup>200</sup>/<sub>3</sub>%；步驟②化成帶分數：200 ÷ 3 = 66 餘 2，所以答案是 <strong class="correct-hl">66<sup>2</sup>/<sub>3</sub>%</strong>' },
    { id:'pa_d05', cat:'D', text:'<sup>1</sup>/<sub>6</sub> 化成百分數是？', opts:['1<sup>2</sup>/<sub>3</sub>%', '16%', '16<sup>2</sup>/<sub>3</sub>%', '6%'], ans:2,
      expl:'步驟①分數化百分數，要乘 100%：<sup>1</sup>/<sub>6</sub> × 100% = <sup>100</sup>/<sub>6</sub>%；步驟②化簡（分子、分母同時除以 2）：<sup>100</sup>/<sub>6</sub>% = <sup>50</sup>/<sub>3</sub>%；步驟③化成帶分數：50 ÷ 3 = 16 餘 2，所以答案是 <strong class="correct-hl">16<sup>2</sup>/<sub>3</sub>%</strong>' },
    { id:'pa_d06', cat:'D', text:'<sup>5</sup>/<sub>6</sub> 化成百分數是？', opts:['120%', '56%', '83<sup>1</sup>/<sub>3</sub>%', '8<sup>1</sup>/<sub>3</sub>%'], ans:2,
      expl:'步驟①分數化百分數，要乘 100%：<sup>5</sup>/<sub>6</sub> × 100% = <sup>500</sup>/<sub>6</sub>%；步驟②化簡（分子、分母同時除以 2）：<sup>500</sup>/<sub>6</sub>% = <sup>250</sup>/<sub>3</sub>%；步驟③化成帶分數：250 ÷ 3 = 83 餘 1，所以答案是 <strong class="correct-hl">83<sup>1</sup>/<sub>3</sub>%</strong>' },
    { id:'pa_d07', cat:'D', text:'<sup>2</sup>/<sub>7</sub> 化成百分數是？', opts:['2<sup>6</sup>/<sub>7</sub>%', '28%', '27%', '28<sup>4</sup>/<sub>7</sub>%'], ans:3,
      expl:'步驟①分數化百分數，要乘 100%：<sup>2</sup>/<sub>7</sub> × 100% = <sup>200</sup>/<sub>7</sub>%；步驟②化成帶分數：200 ÷ 7 = 28 餘 4，所以答案是 <strong class="correct-hl">28<sup>4</sup>/<sub>7</sub>%</strong>' },
    { id:'pa_d08', cat:'D', text:'<sup>3</sup>/<sub>7</sub> 化成百分數是？', opts:['4<sup>2</sup>/<sub>7</sub>%', '42<sup>6</sup>/<sub>7</sub>%', '42%', '37%'], ans:1,
      expl:'步驟①分數化百分數，要乘 100%：<sup>3</sup>/<sub>7</sub> × 100% = <sup>300</sup>/<sub>7</sub>%；步驟②化成帶分數：300 ÷ 7 = 42 餘 6，所以答案是 <strong class="correct-hl">42<sup>6</sup>/<sub>7</sub>%</strong>' },
    { id:'pa_d09', cat:'D', text:'<sup>4</sup>/<sub>9</sub> 化成百分數是？', opts:['44<sup>4</sup>/<sub>9</sub>%', '49%', '4<sup>4</sup>/<sub>9</sub>%', '44%'], ans:0,
      expl:'步驟①分數化百分數，要乘 100%：<sup>4</sup>/<sub>9</sub> × 100% = <sup>400</sup>/<sub>9</sub>%；步驟②化成帶分數：400 ÷ 9 = 44 餘 4，所以答案是 <strong class="correct-hl">44<sup>4</sup>/<sub>9</sub>%</strong>' },
    { id:'pa_d10', cat:'D', text:'<sup>5</sup>/<sub>9</sub> 化成百分數是？', opts:['180%', '5<sup>5</sup>/<sub>9</sub>%', '55<sup>5</sup>/<sub>9</sub>%', '59%'], ans:2,
      expl:'步驟①分數化百分數，要乘 100%：<sup>5</sup>/<sub>9</sub> × 100% = <sup>500</sup>/<sub>9</sub>%；步驟②化成帶分數：500 ÷ 9 = 55 餘 5，所以答案是 <strong class="correct-hl">55<sup>5</sup>/<sub>9</sub>%</strong>' },
    { id:'pa_d11', cat:'D', text:'<sup>7</sup>/<sub>12</sub> 化成百分數是？', opts:['5<sup>5</sup>/<sub>6</sub>%', '84%', '58%', '58<sup>1</sup>/<sub>3</sub>%'], ans:3,
      expl:'步驟①分數化百分數，要乘 100%：<sup>7</sup>/<sub>12</sub> × 100% = <sup>700</sup>/<sub>12</sub>%；步驟②化簡（分子、分母同時除以 4）：<sup>700</sup>/<sub>12</sub>% = <sup>175</sup>/<sub>3</sub>%；步驟③化成帶分數：175 ÷ 3 = 58 餘 1，所以答案是 <strong class="correct-hl">58<sup>1</sup>/<sub>3</sub>%</strong>' },
    { id:'pa_d12', cat:'D', text:'<sup>3</sup>/<sub>16</sub> 化成百分數是？', opts:['48%', '18<sup>3</sup>/<sub>4</sub>%', '1<sup>7</sup>/<sub>8</sub>%', '18%'], ans:1,
      expl:'步驟①分數化百分數，要乘 100%：<sup>3</sup>/<sub>16</sub> × 100% = <sup>300</sup>/<sub>16</sub>%；步驟②化簡（分子、分母同時除以 4）：<sup>300</sup>/<sub>16</sub>% = <sup>75</sup>/<sub>4</sub>%；步驟③化成帶分數：75 ÷ 4 = 18 餘 3，所以答案是 <strong class="correct-hl">18<sup>3</sup>/<sub>4</sub>%</strong>' },
    { id:'pa_d13', cat:'D', text:'<sup>1</sup>/<sub>40</sub> 化成百分數是？', opts:['2<sup>1</sup>/<sub>2</sub>%', '40%', '25%', '<sup>1</sup>/<sub>4</sub>%'], ans:0,
      expl:'步驟①分數化百分數，要乘 100%：<sup>1</sup>/<sub>40</sub> × 100% = <sup>100</sup>/<sub>40</sub>%；步驟②化簡（分子、分母同時除以 20）：<sup>100</sup>/<sub>40</sub>% = <sup>5</sup>/<sub>2</sub>%；步驟③化成帶分數：5 ÷ 2 = 2 餘 1，所以答案是 <strong class="correct-hl">2<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pa_d14', cat:'D', text:'<sup>11</sup>/<sub>40</sub> 化成百分數是？', opts:['11%', '55%', '2<sup>3</sup>/<sub>4</sub>%', '27<sup>1</sup>/<sub>2</sub>%'], ans:3,
      expl:'步驟①分數化百分數，要乘 100%：<sup>11</sup>/<sub>40</sub> × 100% = <sup>1100</sup>/<sub>40</sub>%；步驟②化簡（分子、分母同時除以 20）：<sup>1100</sup>/<sub>40</sub>% = <sup>55</sup>/<sub>2</sub>%；步驟③化成帶分數：55 ÷ 2 = 27 餘 1，所以答案是 <strong class="correct-hl">27<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pa_d15', cat:'D', text:'<sup>7</sup>/<sub>200</sub> 化成百分數是？', opts:['14%', '3.5%', '7%', '35%'], ans:1,
      expl:'步驟①分數化百分數，要乘 100%：<sup>7</sup>/<sub>200</sub> × 100% = <sup>700</sup>/<sub>200</sub>%；步驟②分子除以分母：700 ÷ 200 = 3.5，所以答案是 <strong class="correct-hl">3.5%</strong>' },
    { id:'pa_d16', cat:'D', text:'<sup>11</sup>/<sub>125</sub> 化成百分數是？', opts:['88%', '8.8%', '11%', '0.88%'], ans:1,
      expl:'步驟①分數化百分數，要乘 100%：<sup>11</sup>/<sub>125</sub> × 100% = <sup>1100</sup>/<sub>125</sub>%；步驟②分子除以分母：1100 ÷ 125 = 8.8，所以答案是 <strong class="correct-hl">8.8%</strong>' },
    { id:'pa_d17', cat:'D', text:'<sup>4</sup>/<sub>15</sub> 化成百分數是？', opts:['26<sup>2</sup>/<sub>3</sub>%', '2<sup>2</sup>/<sub>3</sub>%', '60%', '26%'], ans:0,
      expl:'步驟①分數化百分數，要乘 100%：<sup>4</sup>/<sub>15</sub> × 100% = <sup>400</sup>/<sub>15</sub>%；步驟②化簡（分子、分母同時除以 5）：<sup>400</sup>/<sub>15</sub>% = <sup>80</sup>/<sub>3</sub>%；步驟③化成帶分數：80 ÷ 3 = 26 餘 2，所以答案是 <strong class="correct-hl">26<sup>2</sup>/<sub>3</sub>%</strong>' },
    { id:'pa_d18', cat:'D', text:'1<sup>3</sup>/<sub>8</sub> 化成百分數是？', opts:['137<sup>1</sup>/<sub>2</sub>%', '37<sup>1</sup>/<sub>2</sub>%', '13<sup>3</sup>/<sub>4</sub>%', '138%'], ans:0,
      expl:'步驟①先把帶分數化成假分數：1<sup>3</sup>/<sub>8</sub> = <sup>11</sup>/<sub>8</sub>；步驟②分數化百分數，要乘 100%：<sup>11</sup>/<sub>8</sub> × 100% = <sup>1100</sup>/<sub>8</sub>%；步驟③化簡（分子、分母同時除以 4）：<sup>1100</sup>/<sub>8</sub>% = <sup>275</sup>/<sub>2</sub>%；步驟④化成帶分數：275 ÷ 2 = 137 餘 1，所以答案是 <strong class="correct-hl">137<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pa_d19', cat:'D', text:'2<sup>1</sup>/<sub>3</sub> 化成百分數是？', opts:['23<sup>1</sup>/<sub>3</sub>%', '33<sup>1</sup>/<sub>3</sub>%', '213%', '233<sup>1</sup>/<sub>3</sub>%'], ans:3,
      expl:'步驟①先把帶分數化成假分數：2<sup>1</sup>/<sub>3</sub> = <sup>7</sup>/<sub>3</sub>；步驟②分數化百分數，要乘 100%：<sup>7</sup>/<sub>3</sub> × 100% = <sup>700</sup>/<sub>3</sub>%；步驟③化成帶分數：700 ÷ 3 = 233 餘 1，所以答案是 <strong class="correct-hl">233<sup>1</sup>/<sub>3</sub>%</strong>' },
    { id:'pa_d20', cat:'D', text:'1<sup>5</sup>/<sub>6</sub> 化成百分數是？', opts:['156%', '18<sup>1</sup>/<sub>3</sub>%', '183<sup>1</sup>/<sub>3</sub>%', '83<sup>1</sup>/<sub>3</sub>%'], ans:2,
      expl:'步驟①先把帶分數化成假分數：1<sup>5</sup>/<sub>6</sub> = <sup>11</sup>/<sub>6</sub>；步驟②分數化百分數，要乘 100%：<sup>11</sup>/<sub>6</sub> × 100% = <sup>1100</sup>/<sub>6</sub>%；步驟③化簡（分子、分母同時除以 2）：<sup>1100</sup>/<sub>6</sub>% = <sup>550</sup>/<sub>3</sub>%；步驟④化成帶分數：550 ÷ 3 = 183 餘 1，所以答案是 <strong class="correct-hl">183<sup>1</sup>/<sub>3</sub>%</strong>' },
  ],

/* ─── 百份數和小數互化 ─── */
pct_b: [
/* ── Cat A：整數 百份數→小數 ── */
{id:'pb_a01',cat:'A',text:'25% 化成小數是？',opts:['0.025','0.25','2.5','25'],ans:1,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：25 ÷ 100 = <strong class="correct-hl">0.25</strong>'},
{id:'pb_a02',cat:'A',text:'50% 化成小數是？',opts:['0.05','5','0.5','50'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：50 ÷ 100 = <strong class="correct-hl">0.5</strong>'},
{id:'pb_a03',cat:'A',text:'10% 化成小數是？',opts:['1','0.01','10','0.1'],ans:3,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：10 ÷ 100 = <strong class="correct-hl">0.1</strong>'},
{id:'pb_a04',cat:'A',text:'75% 化成小數是？',opts:['0.075','7.5','75','0.75'],ans:3,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：75 ÷ 100 = <strong class="correct-hl">0.75</strong>'},
{id:'pb_a05',cat:'A',text:'5% 化成小數是？',opts:['0.5','0.005','0.05','5'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：5 ÷ 100 = <strong class="correct-hl">0.05</strong>'},
{id:'pb_a06',cat:'A',text:'1% 化成小數是？',opts:['0.001','0.1','0.01','1'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：1 ÷ 100 = <strong class="correct-hl">0.01</strong>'},
{id:'pb_a07',cat:'A',text:'30% 化成小數是？',opts:['3','0.3','0.03','300'],ans:1,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：30 ÷ 100 = <strong class="correct-hl">0.3</strong>'},
{id:'pb_a08',cat:'A',text:'60% 化成小數是？',opts:['0.06','6','60','0.6'],ans:3,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：60 ÷ 100 = <strong class="correct-hl">0.6</strong>'},
{id:'pb_a09',cat:'A',text:'80% 化成小數是？',opts:['0.08','0.008','0.8','80'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：80 ÷ 100 = <strong class="correct-hl">0.8</strong>'},
{id:'pb_a10',cat:'A',text:'100% 化成小數是？',opts:['0.01','0.1','10','1'],ans:3,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：100 ÷ 100 = <strong class="correct-hl">1</strong>'},
{id:'pb_a11',cat:'A',text:'150% 化成小數是？',opts:['0.15','0.5','1.5','15'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：150 ÷ 100 = <strong class="correct-hl">1.5</strong>'},
{id:'pb_a12',cat:'A',text:'200% 化成小數是？',opts:['2','0.2','20','0.02'],ans:0,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：200 ÷ 100 = <strong class="correct-hl">2</strong>'},
{id:'pb_a13',cat:'A',text:'400% 化成小數是？',opts:['0.4','40','4','400'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：400 ÷ 100 = <strong class="correct-hl">4</strong>'},
{id:'pb_a14',cat:'A',text:'8% 化成小數是？',opts:['0.008','0.8','8','0.08'],ans:3,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：8 ÷ 100 = <strong class="correct-hl">0.08</strong>'},
{id:'pb_a15',cat:'A',text:'12% 化成小數是？',opts:['0.012','1.2','12','0.12'],ans:3,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：12 ÷ 100 = <strong class="correct-hl">0.12</strong>'},
{id:'pb_a16',cat:'A',text:'45% 化成小數是？',opts:['4.5','0.045','0.45','45'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：45 ÷ 100 = <strong class="correct-hl">0.45</strong>'},
{id:'pb_a17',cat:'A',text:'90% 化成小數是？',opts:['0.9','9','0.09','900'],ans:0,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：90 ÷ 100 = <strong class="correct-hl">0.9</strong>'},
{id:'pb_a18',cat:'A',text:'125% 化成小數是？',opts:['0.125','12.5','1.25','125'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：125 ÷ 100 = <strong class="correct-hl">1.25</strong>'},
{id:'pb_a19',cat:'A',text:'35% 化成小數是？',opts:['3.5','35','0.035','0.35'],ans:3,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：35 ÷ 100 = <strong class="correct-hl">0.35</strong>'},
{id:'pb_a20',cat:'A',text:'350% 化成小數是？',opts:['0.35','35','3.5','350'],ans:2,expl:'步驟①：百份數化小數，小數點向左移兩位並刪去 %；步驟②：350 ÷ 100 = <strong class="correct-hl">3.5</strong>'},
/* ── Cat B：整數 小數→百份數 ── */
{id:'pb_b01',cat:'B',text:'0.5 化成百份數是？',opts:['5%','0.5%','500%','50%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.5 × 100% = <strong class="correct-hl">50%</strong>'},
{id:'pb_b02',cat:'B',text:'0.25 化成百份數是？',opts:['25%','2.5%','0.25%','250%'],ans:0,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.25 × 100% = <strong class="correct-hl">25%</strong>'},
{id:'pb_b03',cat:'B',text:'0.1 化成百份數是？',opts:['0.1%','1%','100%','10%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.1 × 100% = <strong class="correct-hl">10%</strong>'},
{id:'pb_b04',cat:'B',text:'0.75 化成百份數是？',opts:['7.5%','750%','75%','0.75%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.75 × 100% = <strong class="correct-hl">75%</strong>'},
{id:'pb_b05',cat:'B',text:'0.05 化成百份數是？',opts:['50%','0.05%','5%','0.5%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.05 × 100% = <strong class="correct-hl">5%</strong>'},
{id:'pb_b06',cat:'B',text:'0.01 化成百份數是？',opts:['0.01%','10%','0.1%','1%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.01 × 100% = <strong class="correct-hl">1%</strong>'},
{id:'pb_b07',cat:'B',text:'0.3 化成百份數是？',opts:['3%','300%','30%','0.3%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.3 × 100% = <strong class="correct-hl">30%</strong>'},
{id:'pb_b08',cat:'B',text:'0.6 化成百份數是？',opts:['60%','6%','600%','0.6%'],ans:0,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.6 × 100% = <strong class="correct-hl">60%</strong>'},
{id:'pb_b09',cat:'B',text:'0.8 化成百份數是？',opts:['8%','800%','0.8%','80%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.8 × 100% = <strong class="correct-hl">80%</strong>'},
{id:'pb_b10',cat:'B',text:'1 化成百份數是？',opts:['10%','1%','1000%','100%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：1 × 100% = <strong class="correct-hl">100%</strong>'},
{id:'pb_b11',cat:'B',text:'1.5 化成百份數是？',opts:['1.5%','15%','1500%','150%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：1.5 × 100% = <strong class="correct-hl">150%</strong>'},
{id:'pb_b12',cat:'B',text:'2 化成百份數是？',opts:['20%','200%','2%','0.2%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：2 × 100% = <strong class="correct-hl">200%</strong>'},
{id:'pb_b13',cat:'B',text:'4 化成百份數是？',opts:['4%','0.4%','400%','40%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：4 × 100% = <strong class="correct-hl">400%</strong>'},
{id:'pb_b14',cat:'B',text:'0.08 化成百份數是？',opts:['0.8%','80%','0.08%','8%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.08 × 100% = <strong class="correct-hl">8%</strong>'},
{id:'pb_b15',cat:'B',text:'0.12 化成百份數是？',opts:['12%','1.2%','120%','0.12%'],ans:0,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.12 × 100% = <strong class="correct-hl">12%</strong>'},
{id:'pb_b16',cat:'B',text:'0.45 化成百份數是？',opts:['4.5%','0.045%','450%','45%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.45 × 100% = <strong class="correct-hl">45%</strong>'},
{id:'pb_b17',cat:'B',text:'0.9 化成百份數是？',opts:['0.9%','9%','90%','900%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.9 × 100% = <strong class="correct-hl">90%</strong>'},
{id:'pb_b18',cat:'B',text:'1.25 化成百份數是？',opts:['125%','1.25%','12.5%','1250%'],ans:0,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：1.25 × 100% = <strong class="correct-hl">125%</strong>'},
{id:'pb_b19',cat:'B',text:'0.35 化成百份數是？',opts:['3.5%','0.35%','350%','35%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.35 × 100% = <strong class="correct-hl">35%</strong>'},
{id:'pb_b20',cat:'B',text:'3.5 化成百份數是？',opts:['35%','350%','3.5%','0.35%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：3.5 × 100% = <strong class="correct-hl">350%</strong>'},
/* ── Cat C：分數 百份數→小數 ── */
{id:'pb_c01',cat:'C',text:'6<sup>3</sup>/<sub>10</sub>% 化成小數是？',opts:['0.63','0.063','6.3','0.0063'],ans:1,expl:'步驟①：先化分數：6<sup>3</sup>/<sub>10</sub>% = 6.3%；步驟②：6.3 ÷ 100 = <strong class="correct-hl">0.063</strong>'},
{id:'pb_c02',cat:'C',text:'2<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.25','0.0025','2.5','0.025'],ans:3,expl:'步驟①：先化分數：2<sup>1</sup>/<sub>2</sub>% = 2.5%；步驟②：2.5 ÷ 100 = <strong class="correct-hl">0.025</strong>'},
{id:'pb_c03',cat:'C',text:'7<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.075','0.75','7.5','0.0075'],ans:0,expl:'步驟①：先化分數：7<sup>1</sup>/<sub>2</sub>% = 7.5%；步驟②：7.5 ÷ 100 = <strong class="correct-hl">0.075</strong>'},
{id:'pb_c04',cat:'C',text:'12<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['1.25','0.0125','0.125','12.5'],ans:2,expl:'步驟①：先化分數：12<sup>1</sup>/<sub>2</sub>% = 12.5%；步驟②：12.5 ÷ 100 = <strong class="correct-hl">0.125</strong>'},
{id:'pb_c05',cat:'C',text:'37<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['3.75','0.375','0.0375','37.5'],ans:1,expl:'步驟①：先化分數：37<sup>1</sup>/<sub>2</sub>% = 37.5%；步驟②：37.5 ÷ 100 = <strong class="correct-hl">0.375</strong>'},
{id:'pb_c06',cat:'C',text:'62<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.0625','6.25','62.5','0.625'],ans:3,expl:'步驟①：先化分數：62<sup>1</sup>/<sub>2</sub>% = 62.5%；步驟②：62.5 ÷ 100 = <strong class="correct-hl">0.625</strong>'},
{id:'pb_c07',cat:'C',text:'87<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.875','8.75','87.5','0.0875'],ans:0,expl:'步驟①：先化分數：87<sup>1</sup>/<sub>2</sub>% = 87.5%；步驟②：87.5 ÷ 100 = <strong class="correct-hl">0.875</strong>'},
{id:'pb_c08',cat:'C',text:'8<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.0085','0.85','8.5','0.085'],ans:3,expl:'步驟①：先化分數：8<sup>1</sup>/<sub>2</sub>% = 8.5%；步驟②：8.5 ÷ 100 = <strong class="correct-hl">0.085</strong>'},
{id:'pb_c09',cat:'C',text:'5<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.55','5.5','0.055','0.0055'],ans:2,expl:'步驟①：先化分數：5<sup>1</sup>/<sub>2</sub>% = 5.5%；步驟②：5.5 ÷ 100 = <strong class="correct-hl">0.055</strong>'},
{id:'pb_c10',cat:'C',text:'9<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.0095','0.095','0.95','9.5'],ans:1,expl:'步驟①：先化分數：9<sup>1</sup>/<sub>2</sub>% = 9.5%；步驟②：9.5 ÷ 100 = <strong class="correct-hl">0.095</strong>'},
{id:'pb_c11',cat:'C',text:'11<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['1.15','0.0115','11.5','0.115'],ans:3,expl:'步驟①：先化分數：11<sup>1</sup>/<sub>2</sub>% = 11.5%；步驟②：11.5 ÷ 100 = <strong class="correct-hl">0.115</strong>'},
{id:'pb_c12',cat:'C',text:'16<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.165','1.65','16.5','0.0165'],ans:0,expl:'步驟①：先化分數：16<sup>1</sup>/<sub>2</sub>% = 16.5%；步驟②：16.5 ÷ 100 = <strong class="correct-hl">0.165</strong>'},
{id:'pb_c13',cat:'C',text:'24<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['2.45','0.0245','24.5','0.245'],ans:3,expl:'步驟①：先化分數：24<sup>1</sup>/<sub>2</sub>% = 24.5%；步驟②：24.5 ÷ 100 = <strong class="correct-hl">0.245</strong>'},
{id:'pb_c14',cat:'C',text:'112<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.1125','11.25','1.125','112.5'],ans:2,expl:'步驟①：先化分數：112<sup>1</sup>/<sub>2</sub>% = 112.5%；步驟②：112.5 ÷ 100 = <strong class="correct-hl">1.125</strong>'},
{id:'pb_c15',cat:'C',text:'4<sup>2</sup>/<sub>5</sub>% 化成小數是？',opts:['0.44','4.4','0.0044','0.044'],ans:3,expl:'步驟①：先化分數：4<sup>2</sup>/<sub>5</sub>% = 4.4%；步驟②：4.4 ÷ 100 = <strong class="correct-hl">0.044</strong>'},
{id:'pb_c16',cat:'C',text:'8<sup>2</sup>/<sub>5</sub>% 化成小數是？',opts:['0.084','0.84','8.4','0.0084'],ans:0,expl:'步驟①：先化分數：8<sup>2</sup>/<sub>5</sub>% = 8.4%；步驟②：8.4 ÷ 100 = <strong class="correct-hl">0.084</strong>'},
{id:'pb_c17',cat:'C',text:'1<sup>1</sup>/<sub>5</sub>% 化成小數是？',opts:['0.12','0.0012','1.2','0.012'],ans:3,expl:'步驟①：先化分數：1<sup>1</sup>/<sub>5</sub>% = 1.2%；步驟②：1.2 ÷ 100 = <strong class="correct-hl">0.012</strong>'},
{id:'pb_c18',cat:'C',text:'3<sup>1</sup>/<sub>2</sub>% 化成小數是？',opts:['0.35','0.0035','0.035','3.5'],ans:2,expl:'步驟①：先化分數：3<sup>1</sup>/<sub>2</sub>% = 3.5%；步驟②：3.5 ÷ 100 = <strong class="correct-hl">0.035</strong>'},
{id:'pb_c19',cat:'C',text:'33<sup>1</sup>/<sub>3</sub>% 化成小數是？（取近似值至小數後三位）',opts:['3.33','0.0333','33.3','0.333'],ans:3,expl:'步驟①：先化分數：33<sup>1</sup>/<sub>3</sub>% = 33.33...%（循環）；步驟②：33.33... ÷ 100 ≈ <strong class="correct-hl">0.333</strong>'},
{id:'pb_c20',cat:'C',text:'66<sup>2</sup>/<sub>3</sub>% 化成小數是？（取近似值至小數後三位）',opts:['6.67','0.0667','66.7','0.667'],ans:3,expl:'步驟①：先化分數：66<sup>2</sup>/<sub>3</sub>% = 66.67...%（循環）；步驟②：66.67... ÷ 100 ≈ <strong class="correct-hl">0.667</strong>'},
/* ── Cat D：分數 小數→百份數 ── */
{id:'pb_d01',cat:'D',text:'0.063 化成百份數是？',opts:['63%','6.3%','0.63%','0.063%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.063 × 100% = <strong class="correct-hl">6.3%</strong>'},
{id:'pb_d02',cat:'D',text:'0.025 化成百份數是？',opts:['2.5%','25%','0.025%','0.25%'],ans:0,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.025 × 100% = <strong class="correct-hl">2.5%</strong>'},
{id:'pb_d03',cat:'D',text:'0.075 化成百份數是？',opts:['75%','0.75%','7.5%','0.075%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.075 × 100% = <strong class="correct-hl">7.5%</strong>'},
{id:'pb_d04',cat:'D',text:'0.125 化成百份數是？',opts:['1.25%','125%','0.125%','12.5%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.125 × 100% = <strong class="correct-hl">12.5%</strong>'},
{id:'pb_d05',cat:'D',text:'0.375 化成百份數是？',opts:['37.5%','375%','3.75%','0.375%'],ans:0,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.375 × 100% = <strong class="correct-hl">37.5%</strong>'},
{id:'pb_d06',cat:'D',text:'0.625 化成百份數是？',opts:['0.625%','625%','6.25%','62.5%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.625 × 100% = <strong class="correct-hl">62.5%</strong>'},
{id:'pb_d07',cat:'D',text:'0.875 化成百份數是？',opts:['8.75%','87.5%','875%','0.875%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.875 × 100% = <strong class="correct-hl">87.5%</strong>'},
{id:'pb_d08',cat:'D',text:'0.085 化成百份數是？',opts:['85%','0.85%','0.085%','8.5%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.085 × 100% = <strong class="correct-hl">8.5%</strong>'},
{id:'pb_d09',cat:'D',text:'0.055 化成百份數是？',opts:['0.55%','5.5%','55%','0.055%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.055 × 100% = <strong class="correct-hl">5.5%</strong>'},
{id:'pb_d10',cat:'D',text:'0.095 化成百份數是？',opts:['9.5%','95%','0.95%','0.095%'],ans:0,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.095 × 100% = <strong class="correct-hl">9.5%</strong>'},
{id:'pb_d11',cat:'D',text:'0.115 化成百份數是？',opts:['1.15%','0.115%','115%','11.5%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.115 × 100% = <strong class="correct-hl">11.5%</strong>'},
{id:'pb_d12',cat:'D',text:'0.165 化成百份數是？',opts:['165%','16.5%','1.65%','0.165%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.165 × 100% = <strong class="correct-hl">16.5%</strong>'},
{id:'pb_d13',cat:'D',text:'0.245 化成百份數是？',opts:['2.45%','245%','0.245%','24.5%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.245 × 100% = <strong class="correct-hl">24.5%</strong>'},
{id:'pb_d14',cat:'D',text:'1.125 化成百份數是？',opts:['11.25%','1.125%','112.5%','1125%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：1.125 × 100% = <strong class="correct-hl">112.5%</strong>'},
{id:'pb_d15',cat:'D',text:'0.044 化成百份數是？',opts:['44%','0.44%','4.4%','0.044%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.044 × 100% = <strong class="correct-hl">4.4%</strong>'},
{id:'pb_d16',cat:'D',text:'0.084 化成百份數是？',opts:['0.84%','84%','8.4%','0.084%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.084 × 100% = <strong class="correct-hl">8.4%</strong>'},
{id:'pb_d17',cat:'D',text:'0.012 化成百份數是？',opts:['12%','1.2%','0.12%','120%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.012 × 100% = <strong class="correct-hl">1.2%</strong>'},
{id:'pb_d18',cat:'D',text:'0.035 化成百份數是？',opts:['35%','3.5%','0.35%','350%'],ans:1,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.035 × 100% = <strong class="correct-hl">3.5%</strong>'},
{id:'pb_d19',cat:'D',text:'0.333 化成百份數是？（取近似值）',opts:['3.33%','0.333%','333%','33.3%'],ans:3,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.333 × 100% ≈ <strong class="correct-hl">33.3%</strong>'},
{id:'pb_d20',cat:'D',text:'0.667 化成百份數是？（取近似值）',opts:['667%','6.67%','66.7%','0.667%'],ans:2,expl:'步驟①：小數化百份數，小數點向右移兩位並加上 %；步驟②：0.667 × 100% ≈ <strong class="correct-hl">66.7%</strong>'},
],

/* ─── 比較百份數、分數、小數 ─── */
pct_c: [
    // A
    { id:'pc_a01', cat:'A', text:'以下哪個數比 65% 大？', opts:['<sup>7</sup>/<sub>10</sub>', '0.605', '0.65', '<sup>3</sup>/<sub>5</sub>'], ans:0,
      expl:'步驟①把選項全部化成百分數：<sup>7</sup>/<sub>10</sub> = 70%，0.605 = 60.5%，0.65 = 65%，<sup>3</sup>/<sub>5</sub> = 60%；步驟②只有 70% 比 65% 大，所以答案是 <strong class="correct-hl"><sup>7</sup>/<sub>10</sub></strong>' },
    { id:'pc_a02', cat:'A', text:'以下哪個數比 0.3 大？', opts:['<sup>1</sup>/<sub>4</sub>', '30%', '3%', '<sup>1</sup>/<sub>3</sub>'], ans:3,
      expl:'步驟①先把 0.3 化成百分數：0.3 = 30%；步驟②把選項也化成百分數：<sup>1</sup>/<sub>4</sub> = 25%，30%，3%，<sup>1</sup>/<sub>3</sub> = 33<sup>1</sup>/<sub>3</sub>%；步驟③只有 33<sup>1</sup>/<sub>3</sub>% 比 30% 大，所以答案是 <strong class="correct-hl"><sup>1</sup>/<sub>3</sub></strong>' },
    { id:'pc_a03', cat:'A', text:'以下哪個數比 <sup>3</sup>/<sub>4</sub> 大？', opts:['75%', '0.7', '0.8', '74%'], ans:2,
      expl:'步驟①先把 <sup>3</sup>/<sub>4</sub> 化成百分數：<sup>3</sup>/<sub>4</sub> = 75%；步驟②把選項也化成百分數：75%，0.7 = 70%，0.8 = 80%，74%；步驟③只有 80% 比 75% 大，所以答案是 <strong class="correct-hl">0.8</strong>' },
    { id:'pc_a04', cat:'A', text:'以下哪個數比 0.08 大？', opts:['0.8%', '8%', '9%', '<sup>1</sup>/<sub>20</sub>'], ans:2,
      expl:'步驟①先把 0.08 化成百分數：0.08 = 8%；步驟②把選項也化成百分數：0.8%，8%，9%，<sup>1</sup>/<sub>20</sub> = 5%；步驟③只有 9% 比 8% 大，所以答案是 <strong class="correct-hl">9%</strong>' },
    { id:'pc_a05', cat:'A', text:'以下哪個數比 <sup>2</sup>/<sub>5</sub> 大？', opts:['0.4', '45%', '4%', '0.25'], ans:1,
      expl:'步驟①先把 <sup>2</sup>/<sub>5</sub> 化成百分數：<sup>2</sup>/<sub>5</sub> = 40%；步驟②把選項也化成百分數：0.4 = 40%，45%，4%，0.25 = 25%；步驟③只有 45% 比 40% 大，所以答案是 <strong class="correct-hl">45%</strong>' },
    { id:'pc_a06', cat:'A', text:'以下哪個數比 1 大？', opts:['0.998', '101%', '99%', '<sup>19</sup>/<sub>20</sub>'], ans:1,
      expl:'步驟①先把 1 化成百分數：1 = 100%；步驟②把選項也化成百分數：0.998 = 99.8%，101%，99%，<sup>19</sup>/<sub>20</sub> = 95%；步驟③只有 101% 比 100% 大，所以答案是 <strong class="correct-hl">101%</strong>' },
    { id:'pc_a07', cat:'A', text:'以下哪個數比 120% 大？', opts:['1<sup>1</sup>/<sub>6</sub>', '1.2', '1.02', '1<sup>1</sup>/<sub>4</sub>'], ans:3,
      expl:'步驟①把選項全部化成百分數：1<sup>1</sup>/<sub>6</sub> = 116<sup>2</sup>/<sub>3</sub>%，1.2 = 120%，1.02 = 102%，1<sup>1</sup>/<sub>4</sub> = 125%；步驟②只有 125% 比 120% 大，所以答案是 <strong class="correct-hl">1<sup>1</sup>/<sub>4</sub></strong>' },
    { id:'pc_a08', cat:'A', text:'以下哪個數比 <sup>1</sup>/<sub>2</sub> 小？', opts:['51%', '0.5', '5%', '<sup>3</sup>/<sub>5</sub>'], ans:2,
      expl:'步驟①先把 <sup>1</sup>/<sub>2</sub> 化成百分數：<sup>1</sup>/<sub>2</sub> = 50%；步驟②把選項也化成百分數：51%，0.5 = 50%，5%，<sup>3</sup>/<sub>5</sub> = 60%；步驟③只有 5% 比 50% 小，所以答案是 <strong class="correct-hl">5%</strong>' },
    { id:'pc_a09', cat:'A', text:'以下哪個數比 <sup>7</sup>/<sub>20</sub> 小？', opts:['0.4', '0.3', '35%', '36%'], ans:1,
      expl:'步驟①先把 <sup>7</sup>/<sub>20</sub> 化成百分數：<sup>7</sup>/<sub>20</sub> = 35%；步驟②把選項也化成百分數：0.4 = 40%，0.3 = 30%，35%，36%；步驟③只有 30% 比 35% 小，所以答案是 <strong class="correct-hl">0.3</strong>' },
    { id:'pc_a10', cat:'A', text:'以下哪個數比 90% 小？', opts:['91%', '0.9', '<sup>19</sup>/<sub>20</sub>', '<sup>8</sup>/<sub>9</sub>'], ans:3,
      expl:'步驟①把選項全部化成百分數：91%，0.9 = 90%，<sup>19</sup>/<sub>20</sub> = 95%，<sup>8</sup>/<sub>9</sub> = 88<sup>8</sup>/<sub>9</sub>%；步驟②只有 88<sup>8</sup>/<sub>9</sub>% 比 90% 小，所以答案是 <strong class="correct-hl"><sup>8</sup>/<sub>9</sub></strong>' },
    { id:'pc_a11', cat:'A', text:'以下哪個數比 0.06 小？', opts:['5.9%', '<sup>1</sup>/<sub>10</sub>', '6%', '0.6'], ans:0,
      expl:'步驟①先把 0.06 化成百分數：0.06 = 6%；步驟②把選項也化成百分數：5.9%，<sup>1</sup>/<sub>10</sub> = 10%，6%，0.6 = 60%；步驟③只有 5.9% 比 6% 小，所以答案是 <strong class="correct-hl">5.9%</strong>' },
    { id:'pc_a12', cat:'A', text:'以下哪個數比 <sup>1</sup>/<sub>3</sub> 小？', opts:['<sup>2</sup>/<sub>5</sub>', '33%', '0.34', '35%'], ans:1,
      expl:'步驟①先把 <sup>1</sup>/<sub>3</sub> 化成百分數：<sup>1</sup>/<sub>3</sub> = 33<sup>1</sup>/<sub>3</sub>%；步驟②把選項也化成百分數：<sup>2</sup>/<sub>5</sub> = 40%，33%，0.34 = 34%，35%；步驟③只有 33% 比 33<sup>1</sup>/<sub>3</sub>% 小，所以答案是 <strong class="correct-hl">33%</strong>' },
    { id:'pc_a13', cat:'A', text:'以下哪個數比 4% 小？', opts:['0.4', '<sup>1</sup>/<sub>20</sub>', '0.03', '0.04'], ans:2,
      expl:'步驟①把選項全部化成百分數：0.4 = 40%，<sup>1</sup>/<sub>20</sub> = 5%，0.03 = 3%，0.04 = 4%；步驟②只有 3% 比 4% 小，所以答案是 <strong class="correct-hl">0.03</strong>' },
    { id:'pc_a14', cat:'A', text:'以下哪個數比 1.5 小？', opts:['155%', '150%', '1<sup>3</sup>/<sub>5</sub>', '148%'], ans:3,
      expl:'步驟①先把 1.5 化成百分數：1.5 = 150%；步驟②把選項也化成百分數：155%，150%，1<sup>3</sup>/<sub>5</sub> = 160%，148%；步驟③只有 148% 比 150% 小，所以答案是 <strong class="correct-hl">148%</strong>' },
    { id:'pc_a15', cat:'A', text:'以下哪個數和 <sup>3</sup>/<sub>8</sub> 相等？', opts:['0.375', '0.38', '37%', '3.8%'], ans:0,
      expl:'步驟①先把 <sup>3</sup>/<sub>8</sub> 化成百分數：<sup>3</sup>/<sub>8</sub> = 37.5%；步驟②把選項也化成百分數：0.375 = 37.5%，0.38 = 38%，37%，3.8%；步驟③只有 37.5% 和 37.5% 相等，所以答案是 <strong class="correct-hl">0.375</strong>' },
    { id:'pc_a16', cat:'A', text:'以下哪個數和 0.7% 相等？', opts:['0.007', '0.07', '0.7', '<sup>1</sup>/<sub>7</sub>'], ans:0,
      expl:'步驟①把選項全部化成百分數：0.007 = 0.7%，0.07 = 7%，0.7 = 70%，<sup>1</sup>/<sub>7</sub> = 14<sup>2</sup>/<sub>7</sub>%；步驟②只有 0.7% 和 0.7% 相等，所以答案是 <strong class="correct-hl">0.007</strong>' },
    { id:'pc_a17', cat:'A', text:'以下哪個數和 2.4 相等？', opts:['204%', '240%', '24%', '2.4%'], ans:1,
      expl:'步驟①先把 2.4 化成百分數：2.4 = 240%；步驟②把選項也化成百分數：204%，240%，24%，2.4%；步驟③只有 240% 和 240% 相等，所以答案是 <strong class="correct-hl">240%</strong>' },
    { id:'pc_a18', cat:'A', text:'以下哪個數和 1<sup>1</sup>/<sub>4</sub> 相等？', opts:['125%', '12.5%', '114%', '1.4'], ans:0,
      expl:'步驟①先把 1<sup>1</sup>/<sub>4</sub> 化成百分數：1<sup>1</sup>/<sub>4</sub> = 125%；步驟②把選項也化成百分數：125%，12.5%，114%，1.4 = 140%；步驟③只有 125% 和 125% 相等，所以答案是 <strong class="correct-hl">125%</strong>' },
    { id:'pc_a19', cat:'A', text:'以下哪個數和 62.5% 相等？', opts:['<sup>6</sup>/<sub>25</sub>', '6.25', '<sup>3</sup>/<sub>5</sub>', '<sup>5</sup>/<sub>8</sub>'], ans:3,
      expl:'步驟①把選項全部化成百分數：<sup>6</sup>/<sub>25</sub> = 24%，6.25 = 625%，<sup>3</sup>/<sub>5</sub> = 60%，<sup>5</sup>/<sub>8</sub> = 62.5%；步驟②只有 62.5% 和 62.5% 相等，所以答案是 <strong class="correct-hl"><sup>5</sup>/<sub>8</sub></strong>' },
    { id:'pc_a20', cat:'A', text:'以下哪個數和 0.045 相等？', opts:['0.45%', '45%', '4.5%', '<sup>4</sup>/<sub>5</sub>'], ans:2,
      expl:'步驟①先把 0.045 化成百分數：0.045 = 4.5%；步驟②把選項也化成百分數：0.45%，45%，4.5%，<sup>4</sup>/<sub>5</sub> = 80%；步驟③只有 4.5% 和 4.5% 相等，所以答案是 <strong class="correct-hl">4.5%</strong>' },
    // B
    { id:'pc_b01', cat:'B', text:'<sup>3</sup>/<sub>4</sub>、78%、0.08、0.8，哪個數最大？', opts:['<sup>3</sup>/<sub>4</sub>', '78%', '0.08', '0.8'], ans:3,
      expl:'步驟①全部化成百分數：<sup>3</sup>/<sub>4</sub> = 75%，78%，0.08 = 8%，0.8 = 80%；步驟②排次序：80% ＞ 78% ＞ 75% ＞ 8%；步驟③最大的是 80%，所以答案是 <strong class="correct-hl">0.8</strong>' },
    { id:'pc_b02', cat:'B', text:'0.65、<sup>2</sup>/<sub>3</sub>、0.6、66%，哪個數最大？', opts:['0.65', '<sup>2</sup>/<sub>3</sub>', '0.6', '66%'], ans:1,
      expl:'步驟①全部化成百分數：0.65 = 65%，<sup>2</sup>/<sub>3</sub> = 66<sup>2</sup>/<sub>3</sub>%，0.6 = 60%，66%；步驟②排次序：66<sup>2</sup>/<sub>3</sub>% ＞ 66% ＞ 65% ＞ 60%；步驟③最大的是 66<sup>2</sup>/<sub>3</sub>%，所以答案是 <strong class="correct-hl"><sup>2</sup>/<sub>3</sub></strong>' },
    { id:'pc_b03', cat:'B', text:'0.405、<sup>2</sup>/<sub>5</sub>、0.045、45%，哪個數最大？', opts:['0.405', '<sup>2</sup>/<sub>5</sub>', '0.045', '45%'], ans:3,
      expl:'步驟①全部化成百分數：0.405 = 40.5%，<sup>2</sup>/<sub>5</sub> = 40%，0.045 = 4.5%，45%；步驟②排次序：45% ＞ 40.5% ＞ 40% ＞ 4.5%；步驟③最大的是 45%，所以答案是 <strong class="correct-hl">45%</strong>' },
    { id:'pc_b04', cat:'B', text:'1<sup>1</sup>/<sub>10</sub>、102%、1.2、12%，哪個數最大？', opts:['1<sup>1</sup>/<sub>10</sub>', '102%', '1.2', '12%'], ans:2,
      expl:'步驟①全部化成百分數：1<sup>1</sup>/<sub>10</sub> = 110%，102%，1.2 = 120%，12%；步驟②排次序：120% ＞ 110% ＞ 102% ＞ 12%；步驟③最大的是 120%，所以答案是 <strong class="correct-hl">1.2</strong>' },
    { id:'pc_b05', cat:'B', text:'0.807、0.78、<sup>7</sup>/<sub>8</sub>、87%，哪個數最大？', opts:['0.807', '0.78', '<sup>7</sup>/<sub>8</sub>', '87%'], ans:2,
      expl:'步驟①全部化成百分數：0.807 = 80.7%，0.78 = 78%，<sup>7</sup>/<sub>8</sub> = 87.5%，87%；步驟②排次序：87.5% ＞ 87% ＞ 80.7% ＞ 78%；步驟③最大的是 87.5%，所以答案是 <strong class="correct-hl"><sup>7</sup>/<sub>8</sub></strong>' },
    { id:'pc_b06', cat:'B', text:'<sup>1</sup>/<sub>20</sub>、9%、0.08、0.009，哪個數最大？', opts:['<sup>1</sup>/<sub>20</sub>', '9%', '0.08', '0.009'], ans:1,
      expl:'步驟①全部化成百分數：<sup>1</sup>/<sub>20</sub> = 5%，9%，0.08 = 8%，0.009 = 0.9%；步驟②排次序：9% ＞ 8% ＞ 5% ＞ 0.9%；步驟③最大的是 9%，所以答案是 <strong class="correct-hl">9%</strong>' },
    { id:'pc_b07', cat:'B', text:'1<sup>1</sup>/<sub>2</sub>、112%、1.15、105%，哪個數最大？', opts:['1<sup>1</sup>/<sub>2</sub>', '112%', '1.15', '105%'], ans:0,
      expl:'步驟①全部化成百分數：1<sup>1</sup>/<sub>2</sub> = 150%，112%，1.15 = 115%，105%；步驟②排次序：150% ＞ 115% ＞ 112% ＞ 105%；步驟③最大的是 150%，所以答案是 <strong class="correct-hl">1<sup>1</sup>/<sub>2</sub></strong>' },
    { id:'pc_b08', cat:'B', text:'0.9、<sup>22</sup>/<sub>25</sub>、9%、89%，哪個數最大？', opts:['0.9', '<sup>22</sup>/<sub>25</sub>', '9%', '89%'], ans:0,
      expl:'步驟①全部化成百分數：0.9 = 90%，<sup>22</sup>/<sub>25</sub> = 88%，9%，89%；步驟②排次序：90% ＞ 89% ＞ 88% ＞ 9%；步驟③最大的是 90%，所以答案是 <strong class="correct-hl">0.9</strong>' },
    { id:'pc_b09', cat:'B', text:'0.3、<sup>8</sup>/<sub>25</sub>、3.3%、33%，哪個數最大？', opts:['0.3', '<sup>8</sup>/<sub>25</sub>', '3.3%', '33%'], ans:3,
      expl:'步驟①全部化成百分數：0.3 = 30%，<sup>8</sup>/<sub>25</sub> = 32%，3.3%，33%；步驟②排次序：33% ＞ 32% ＞ 30% ＞ 3.3%；步驟③最大的是 33%，所以答案是 <strong class="correct-hl">33%</strong>' },
    { id:'pc_b10', cat:'B', text:'<sup>5</sup>/<sub>6</sub>、<sup>4</sup>/<sub>5</sub>、0.83、82%，哪個數最大？', opts:['<sup>5</sup>/<sub>6</sub>', '<sup>4</sup>/<sub>5</sub>', '0.83', '82%'], ans:0,
      expl:'步驟①全部化成百分數：<sup>5</sup>/<sub>6</sub> = 83<sup>1</sup>/<sub>3</sub>%，<sup>4</sup>/<sub>5</sub> = 80%，0.83 = 83%，82%；步驟②排次序：83<sup>1</sup>/<sub>3</sub>% ＞ 83% ＞ 82% ＞ 80%；步驟③最大的是 83<sup>1</sup>/<sub>3</sub>%，所以答案是 <strong class="correct-hl"><sup>5</sup>/<sub>6</sub></strong>' },
    { id:'pc_b11', cat:'B', text:'0.29、<sup>1</sup>/<sub>4</sub>、28%、0.3，哪個數最小？', opts:['0.29', '<sup>1</sup>/<sub>4</sub>', '28%', '0.3'], ans:1,
      expl:'步驟①全部化成百分數：0.29 = 29%，<sup>1</sup>/<sub>4</sub> = 25%，28%，0.3 = 30%；步驟②排次序：25% ＜ 28% ＜ 29% ＜ 30%；步驟③最小的是 25%，所以答案是 <strong class="correct-hl"><sup>1</sup>/<sub>4</sub></strong>' },
    { id:'pc_b12', cat:'B', text:'0.6、<sup>1</sup>/<sub>6</sub>、0.16、6%，哪個數最小？', opts:['0.6', '<sup>1</sup>/<sub>6</sub>', '0.16', '6%'], ans:3,
      expl:'步驟①全部化成百分數：0.6 = 60%，<sup>1</sup>/<sub>6</sub> = 16<sup>2</sup>/<sub>3</sub>%，0.16 = 16%，6%；步驟②排次序：6% ＜ 16% ＜ 16<sup>2</sup>/<sub>3</sub>% ＜ 60%；步驟③最小的是 6%，所以答案是 <strong class="correct-hl">6%</strong>' },
    { id:'pc_b13', cat:'B', text:'7.7%、70%、0.07、<sup>1</sup>/<sub>7</sub>，哪個數最小？', opts:['7.7%', '70%', '0.07', '<sup>1</sup>/<sub>7</sub>'], ans:2,
      expl:'步驟①全部化成百分數：7.7%，70%，0.07 = 7%，<sup>1</sup>/<sub>7</sub> = 14<sup>2</sup>/<sub>7</sub>%；步驟②排次序：7% ＜ 7.7% ＜ 14<sup>2</sup>/<sub>7</sub>% ＜ 70%；步驟③最小的是 7%，所以答案是 <strong class="correct-hl">0.07</strong>' },
    { id:'pc_b14', cat:'B', text:'61%、<sup>2</sup>/<sub>3</sub>、0.62、<sup>3</sup>/<sub>5</sub>，哪個數最小？', opts:['61%', '<sup>2</sup>/<sub>3</sub>', '0.62', '<sup>3</sup>/<sub>5</sub>'], ans:3,
      expl:'步驟①全部化成百分數：61%，<sup>2</sup>/<sub>3</sub> = 66<sup>2</sup>/<sub>3</sub>%，0.62 = 62%，<sup>3</sup>/<sub>5</sub> = 60%；步驟②排次序：60% ＜ 61% ＜ 62% ＜ 66<sup>2</sup>/<sub>3</sub>%；步驟③最小的是 60%，所以答案是 <strong class="correct-hl"><sup>3</sup>/<sub>5</sub></strong>' },
    { id:'pc_b15', cat:'B', text:'0.5%、5.5%、<sup>1</sup>/<sub>5</sub>、0.05，哪個數最小？', opts:['0.5%', '5.5%', '<sup>1</sup>/<sub>5</sub>', '0.05'], ans:0,
      expl:'步驟①全部化成百分數：0.5%，5.5%，<sup>1</sup>/<sub>5</sub> = 20%，0.05 = 5%；步驟②排次序：0.5% ＜ 5% ＜ 5.5% ＜ 20%；步驟③最小的是 0.5%，所以答案是 <strong class="correct-hl">0.5%</strong>' },
    { id:'pc_b16', cat:'B', text:'<sup>3</sup>/<sub>4</sub>、0.79、0.709、71%，哪個數最小？', opts:['<sup>3</sup>/<sub>4</sub>', '0.79', '0.709', '71%'], ans:2,
      expl:'步驟①全部化成百分數：<sup>3</sup>/<sub>4</sub> = 75%，0.79 = 79%，0.709 = 70.9%，71%；步驟②排次序：70.9% ＜ 71% ＜ 75% ＜ 79%；步驟③最小的是 70.9%，所以答案是 <strong class="correct-hl">0.709</strong>' },
    { id:'pc_b17', cat:'B', text:'1.03、103.5%、130%、1<sup>1</sup>/<sub>3</sub>，哪個數最小？', opts:['1.03', '103.5%', '130%', '1<sup>1</sup>/<sub>3</sub>'], ans:0,
      expl:'步驟①全部化成百分數：1.03 = 103%，103.5%，130%，1<sup>1</sup>/<sub>3</sub> = 133<sup>1</sup>/<sub>3</sub>%；步驟②排次序：103% ＜ 103.5% ＜ 130% ＜ 133<sup>1</sup>/<sub>3</sub>%；步驟③最小的是 103%，所以答案是 <strong class="correct-hl">1.03</strong>' },
    { id:'pc_b18', cat:'B', text:'0.485、49%、<sup>12</sup>/<sub>25</sub>、0.5，哪個數最小？', opts:['0.485', '49%', '<sup>12</sup>/<sub>25</sub>', '0.5'], ans:2,
      expl:'步驟①全部化成百分數：0.485 = 48.5%，49%，<sup>12</sup>/<sub>25</sub> = 48%，0.5 = 50%；步驟②排次序：48% ＜ 48.5% ＜ 49% ＜ 50%；步驟③最小的是 48%，所以答案是 <strong class="correct-hl"><sup>12</sup>/<sub>25</sub></strong>' },
    { id:'pc_b19', cat:'B', text:'0.195、19%、0.2、<sup>1</sup>/<sub>4</sub>，哪個數最小？', opts:['0.195', '19%', '0.2', '<sup>1</sup>/<sub>4</sub>'], ans:1,
      expl:'步驟①全部化成百分數：0.195 = 19.5%，19%，0.2 = 20%，<sup>1</sup>/<sub>4</sub> = 25%；步驟②排次序：19% ＜ 19.5% ＜ 20% ＜ 25%；步驟③最小的是 19%，所以答案是 <strong class="correct-hl">19%</strong>' },
    { id:'pc_b20', cat:'B', text:'0.78、<sup>7</sup>/<sub>9</sub>、<sup>4</sup>/<sub>5</sub>、79%，哪個數最小？', opts:['0.78', '<sup>7</sup>/<sub>9</sub>', '<sup>4</sup>/<sub>5</sub>', '79%'], ans:1,
      expl:'步驟①全部化成百分數：0.78 = 78%，<sup>7</sup>/<sub>9</sub> = 77<sup>7</sup>/<sub>9</sub>%，<sup>4</sup>/<sub>5</sub> = 80%，79%；步驟②排次序：77<sup>7</sup>/<sub>9</sub>% ＜ 78% ＜ 79% ＜ 80%；步驟③最小的是 77<sup>7</sup>/<sub>9</sub>%，所以答案是 <strong class="correct-hl"><sup>7</sup>/<sub>9</sub></strong>' },
    // C
    { id:'pc_c01', cat:'C', text:'由大至小排列：<sup>3</sup>/<sub>5</sub>、58%、0.62', opts:['58% ＞ <sup>3</sup>/<sub>5</sub> ＞ 0.62', '0.62 ＞ <sup>3</sup>/<sub>5</sub> ＞ 58%', '<sup>3</sup>/<sub>5</sub> ＞ 58% ＞ 0.62', '<sup>3</sup>/<sub>5</sub> ＞ 0.62 ＞ 58%'], ans:1,
      expl:'步驟①全部化成百分數：<sup>3</sup>/<sub>5</sub> = 60%，58%，0.62 = 62%；步驟②由大至小排列：62% ＞ 60% ＞ 58%；步驟③寫回原來的數：<strong class="correct-hl">0.62 ＞ <sup>3</sup>/<sub>5</sub> ＞ 58%</strong>' },
    { id:'pc_c02', cat:'C', text:'由小至大排列：0.7、7%、<sup>3</sup>/<sub>4</sub>', opts:['<sup>3</sup>/<sub>4</sub> ＜ 7% ＜ 0.7', '0.7 ＜ <sup>3</sup>/<sub>4</sub> ＜ 7%', '7% ＜ 0.7 ＜ <sup>3</sup>/<sub>4</sub>', '0.7 ＜ 7% ＜ <sup>3</sup>/<sub>4</sub>'], ans:2,
      expl:'步驟①全部化成百分數：0.7 = 70%，7%，<sup>3</sup>/<sub>4</sub> = 75%；步驟②由小至大排列：7% ＜ 70% ＜ 75%；步驟③寫回原來的數：<strong class="correct-hl">7% ＜ 0.7 ＜ <sup>3</sup>/<sub>4</sub></strong>' },
    { id:'pc_c03', cat:'C', text:'由大至小排列：0.12、12<sup>1</sup>/<sub>2</sub>%、<sup>1</sup>/<sub>9</sub>', opts:['12<sup>1</sup>/<sub>2</sub>% ＞ 0.12 ＞ <sup>1</sup>/<sub>9</sub>', '12<sup>1</sup>/<sub>2</sub>% ＞ <sup>1</sup>/<sub>9</sub> ＞ 0.12', '0.12 ＞ <sup>1</sup>/<sub>9</sub> ＞ 12<sup>1</sup>/<sub>2</sub>%', '<sup>1</sup>/<sub>9</sub> ＞ 12<sup>1</sup>/<sub>2</sub>% ＞ 0.12'], ans:0,
      expl:'步驟①全部化成百分數：0.12 = 12%，12<sup>1</sup>/<sub>2</sub>% = 12.5%，<sup>1</sup>/<sub>9</sub> = 11<sup>1</sup>/<sub>9</sub>%；步驟②由大至小排列：12.5% ＞ 12% ＞ 11<sup>1</sup>/<sub>9</sub>%；步驟③寫回原來的數：<strong class="correct-hl">12<sup>1</sup>/<sub>2</sub>% ＞ 0.12 ＞ <sup>1</sup>/<sub>9</sub></strong>' },
    { id:'pc_c04', cat:'C', text:'由小至大排列：37%、0.38、<sup>3</sup>/<sub>8</sub>', opts:['0.38 ＜ <sup>3</sup>/<sub>8</sub> ＜ 37%', '<sup>3</sup>/<sub>8</sub> ＜ 37% ＜ 0.38', '37% ＜ 0.38 ＜ <sup>3</sup>/<sub>8</sub>', '37% ＜ <sup>3</sup>/<sub>8</sub> ＜ 0.38'], ans:3,
      expl:'步驟①全部化成百分數：37%，0.38 = 38%，<sup>3</sup>/<sub>8</sub> = 37.5%；步驟②由小至大排列：37% ＜ 37.5% ＜ 38%；步驟③寫回原來的數：<strong class="correct-hl">37% ＜ <sup>3</sup>/<sub>8</sub> ＜ 0.38</strong>' },
    { id:'pc_c05', cat:'C', text:'由大至小排列：1<sup>1</sup>/<sub>4</sub>、1.2、130%', opts:['1.2 ＞ 130% ＞ 1<sup>1</sup>/<sub>4</sub>', '1<sup>1</sup>/<sub>4</sub> ＞ 130% ＞ 1.2', '130% ＞ 1<sup>1</sup>/<sub>4</sub> ＞ 1.2', '130% ＞ 1.2 ＞ 1<sup>1</sup>/<sub>4</sub>'], ans:2,
      expl:'步驟①全部化成百分數：1<sup>1</sup>/<sub>4</sub> = 125%，1.2 = 120%，130%；步驟②由大至小排列：130% ＞ 125% ＞ 120%；步驟③寫回原來的數：<strong class="correct-hl">130% ＞ 1<sup>1</sup>/<sub>4</sub> ＞ 1.2</strong>' },
    { id:'pc_c06', cat:'C', text:'由小至大排列：0.66、<sup>7</sup>/<sub>10</sub>、66<sup>2</sup>/<sub>3</sub>%', opts:['0.66 ＜ 66<sup>2</sup>/<sub>3</sub>% ＜ <sup>7</sup>/<sub>10</sub>', '<sup>7</sup>/<sub>10</sub> ＜ 66<sup>2</sup>/<sub>3</sub>% ＜ 0.66', '0.66 ＜ <sup>7</sup>/<sub>10</sub> ＜ 66<sup>2</sup>/<sub>3</sub>%', '66<sup>2</sup>/<sub>3</sub>% ＜ 0.66 ＜ <sup>7</sup>/<sub>10</sub>'], ans:0,
      expl:'步驟①全部化成百分數：0.66 = 66%，<sup>7</sup>/<sub>10</sub> = 70%，66<sup>2</sup>/<sub>3</sub>%；步驟②由小至大排列：66% ＜ 66<sup>2</sup>/<sub>3</sub>% ＜ 70%；步驟③寫回原來的數：<strong class="correct-hl">0.66 ＜ 66<sup>2</sup>/<sub>3</sub>% ＜ <sup>7</sup>/<sub>10</sub></strong>' },
    { id:'pc_c07', cat:'C', text:'由大至小排列：0.8、<sup>5</sup>/<sub>6</sub>、78<sup>1</sup>/<sub>2</sub>%', opts:['<sup>5</sup>/<sub>6</sub> ＞ 0.8 ＞ 78<sup>1</sup>/<sub>2</sub>%', '<sup>5</sup>/<sub>6</sub> ＞ 78<sup>1</sup>/<sub>2</sub>% ＞ 0.8', '0.8 ＞ 78<sup>1</sup>/<sub>2</sub>% ＞ <sup>5</sup>/<sub>6</sub>', '78<sup>1</sup>/<sub>2</sub>% ＞ <sup>5</sup>/<sub>6</sub> ＞ 0.8'], ans:0,
      expl:'步驟①全部化成百分數：0.8 = 80%，<sup>5</sup>/<sub>6</sub> = 83<sup>1</sup>/<sub>3</sub>%，78<sup>1</sup>/<sub>2</sub>% = 78.5%；步驟②由大至小排列：83<sup>1</sup>/<sub>3</sub>% ＞ 80% ＞ 78.5%；步驟③寫回原來的數：<strong class="correct-hl"><sup>5</sup>/<sub>6</sub> ＞ 0.8 ＞ 78<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pc_c08', cat:'C', text:'由小至大排列：0.25、2<sup>1</sup>/<sub>2</sub>%、<sup>2</sup>/<sub>5</sub>', opts:['<sup>2</sup>/<sub>5</sub> ＜ 0.25 ＜ 2<sup>1</sup>/<sub>2</sub>%', '2<sup>1</sup>/<sub>2</sub>% ＜ 0.25 ＜ <sup>2</sup>/<sub>5</sub>', '0.25 ＜ <sup>2</sup>/<sub>5</sub> ＜ 2<sup>1</sup>/<sub>2</sub>%', '0.25 ＜ 2<sup>1</sup>/<sub>2</sub>% ＜ <sup>2</sup>/<sub>5</sub>'], ans:1,
      expl:'步驟①全部化成百分數：0.25 = 25%，2<sup>1</sup>/<sub>2</sub>% = 2.5%，<sup>2</sup>/<sub>5</sub> = 40%；步驟②由小至大排列：2.5% ＜ 25% ＜ 40%；步驟③寫回原來的數：<strong class="correct-hl">2<sup>1</sup>/<sub>2</sub>% ＜ 0.25 ＜ <sup>2</sup>/<sub>5</sub></strong>' },
    { id:'pc_c09', cat:'C', text:'由大至小排列：44%、0.45、<sup>4</sup>/<sub>9</sub>', opts:['<sup>4</sup>/<sub>9</sub> ＞ 0.45 ＞ 44%', '44% ＞ <sup>4</sup>/<sub>9</sub> ＞ 0.45', '0.45 ＞ <sup>4</sup>/<sub>9</sub> ＞ 44%', '<sup>4</sup>/<sub>9</sub> ＞ 44% ＞ 0.45'], ans:2,
      expl:'步驟①全部化成百分數：44%，0.45 = 45%，<sup>4</sup>/<sub>9</sub> = 44<sup>4</sup>/<sub>9</sub>%；步驟②由大至小排列：45% ＞ 44<sup>4</sup>/<sub>9</sub>% ＞ 44%；步驟③寫回原來的數：<strong class="correct-hl">0.45 ＞ <sup>4</sup>/<sub>9</sub> ＞ 44%</strong>' },
    { id:'pc_c10', cat:'C', text:'由小至大排列：<sup>5</sup>/<sub>8</sub>、6<sup>1</sup>/<sub>4</sub>%、0.6', opts:['0.6 ＜ <sup>5</sup>/<sub>8</sub> ＜ 6<sup>1</sup>/<sub>4</sub>%', '6<sup>1</sup>/<sub>4</sub>% ＜ 0.6 ＜ <sup>5</sup>/<sub>8</sub>', '6<sup>1</sup>/<sub>4</sub>% ＜ <sup>5</sup>/<sub>8</sub> ＜ 0.6', '<sup>5</sup>/<sub>8</sub> ＜ 6<sup>1</sup>/<sub>4</sub>% ＜ 0.6'], ans:1,
      expl:'步驟①全部化成百分數：<sup>5</sup>/<sub>8</sub> = 62.5%，6<sup>1</sup>/<sub>4</sub>% = 6.25%，0.6 = 60%；步驟②由小至大排列：6.25% ＜ 60% ＜ 62.5%；步驟③寫回原來的數：<strong class="correct-hl">6<sup>1</sup>/<sub>4</sub>% ＜ 0.6 ＜ <sup>5</sup>/<sub>8</sub></strong>' },
    { id:'pc_c11', cat:'C', text:'由大至小排列：2.02、2<sup>1</sup>/<sub>4</sub>、220%', opts:['2.02 ＞ 2<sup>1</sup>/<sub>4</sub> ＞ 220%', '2<sup>1</sup>/<sub>4</sub> ＞ 220% ＞ 2.02', '2.02 ＞ 220% ＞ 2<sup>1</sup>/<sub>4</sub>', '2<sup>1</sup>/<sub>4</sub> ＞ 2.02 ＞ 220%'], ans:1,
      expl:'步驟①全部化成百分數：2.02 = 202%，2<sup>1</sup>/<sub>4</sub> = 225%，220%；步驟②由大至小排列：225% ＞ 220% ＞ 202%；步驟③寫回原來的數：<strong class="correct-hl">2<sup>1</sup>/<sub>4</sub> ＞ 220% ＞ 2.02</strong>' },
    { id:'pc_c12', cat:'C', text:'由小至大排列：<sup>1</sup>/<sub>3</sub>、0.3、31<sup>1</sup>/<sub>4</sub>%', opts:['<sup>1</sup>/<sub>3</sub> ＜ 0.3 ＜ 31<sup>1</sup>/<sub>4</sub>%', '31<sup>1</sup>/<sub>4</sub>% ＜ <sup>1</sup>/<sub>3</sub> ＜ 0.3', '0.3 ＜ 31<sup>1</sup>/<sub>4</sub>% ＜ <sup>1</sup>/<sub>3</sub>', '0.3 ＜ <sup>1</sup>/<sub>3</sub> ＜ 31<sup>1</sup>/<sub>4</sub>%'], ans:2,
      expl:'步驟①全部化成百分數：<sup>1</sup>/<sub>3</sub> = 33<sup>1</sup>/<sub>3</sub>%，0.3 = 30%，31<sup>1</sup>/<sub>4</sub>% = 31.25%；步驟②由小至大排列：30% ＜ 31.25% ＜ 33<sup>1</sup>/<sub>3</sub>%；步驟③寫回原來的數：<strong class="correct-hl">0.3 ＜ 31<sup>1</sup>/<sub>4</sub>% ＜ <sup>1</sup>/<sub>3</sub></strong>' },
    { id:'pc_c13', cat:'C', text:'由大至小排列：0.8、<sup>17</sup>/<sub>20</sub>、84<sup>1</sup>/<sub>2</sub>%', opts:['<sup>17</sup>/<sub>20</sub> ＞ 84<sup>1</sup>/<sub>2</sub>% ＞ 0.8', '<sup>17</sup>/<sub>20</sub> ＞ 0.8 ＞ 84<sup>1</sup>/<sub>2</sub>%', '84<sup>1</sup>/<sub>2</sub>% ＞ <sup>17</sup>/<sub>20</sub> ＞ 0.8', '0.8 ＞ <sup>17</sup>/<sub>20</sub> ＞ 84<sup>1</sup>/<sub>2</sub>%'], ans:0,
      expl:'步驟①全部化成百分數：0.8 = 80%，<sup>17</sup>/<sub>20</sub> = 85%，84<sup>1</sup>/<sub>2</sub>% = 84.5%；步驟②由大至小排列：85% ＞ 84.5% ＞ 80%；步驟③寫回原來的數：<strong class="correct-hl"><sup>17</sup>/<sub>20</sub> ＞ 84<sup>1</sup>/<sub>2</sub>% ＞ 0.8</strong>' },
    { id:'pc_c14', cat:'C', text:'由小至大排列：<sup>1</sup>/<sub>5</sub>、0.5%、0.05', opts:['0.05 ＜ <sup>1</sup>/<sub>5</sub> ＜ 0.5%', '0.5% ＜ 0.05 ＜ <sup>1</sup>/<sub>5</sub>', '0.05 ＜ 0.5% ＜ <sup>1</sup>/<sub>5</sub>', '<sup>1</sup>/<sub>5</sub> ＜ 0.5% ＜ 0.05'], ans:1,
      expl:'步驟①全部化成百分數：<sup>1</sup>/<sub>5</sub> = 20%，0.5%，0.05 = 5%；步驟②由小至大排列：0.5% ＜ 5% ＜ 20%；步驟③寫回原來的數：<strong class="correct-hl">0.5% ＜ 0.05 ＜ <sup>1</sup>/<sub>5</sub></strong>' },
    { id:'pc_c15', cat:'C', text:'由大至小排列：0.57、57<sup>1</sup>/<sub>2</sub>%、<sup>4</sup>/<sub>7</sub>', opts:['<sup>4</sup>/<sub>7</sub> ＞ 57<sup>1</sup>/<sub>2</sub>% ＞ 0.57', '0.57 ＞ 57<sup>1</sup>/<sub>2</sub>% ＞ <sup>4</sup>/<sub>7</sub>', '57<sup>1</sup>/<sub>2</sub>% ＞ 0.57 ＞ <sup>4</sup>/<sub>7</sub>', '57<sup>1</sup>/<sub>2</sub>% ＞ <sup>4</sup>/<sub>7</sub> ＞ 0.57'], ans:3,
      expl:'步驟①全部化成百分數：0.57 = 57%，57<sup>1</sup>/<sub>2</sub>% = 57.5%，<sup>4</sup>/<sub>7</sub> = 57<sup>1</sup>/<sub>7</sub>%；步驟②由大至小排列：57.5% ＞ 57<sup>1</sup>/<sub>7</sub>% ＞ 57%；步驟③寫回原來的數：<strong class="correct-hl">57<sup>1</sup>/<sub>2</sub>% ＞ <sup>4</sup>/<sub>7</sub> ＞ 0.57</strong>' },
    { id:'pc_c16', cat:'C', text:'由小至大排列：0.17、<sup>3</sup>/<sub>20</sub>、16<sup>2</sup>/<sub>3</sub>%', opts:['<sup>3</sup>/<sub>20</sub> ＜ 0.17 ＜ 16<sup>2</sup>/<sub>3</sub>%', '16<sup>2</sup>/<sub>3</sub>% ＜ <sup>3</sup>/<sub>20</sub> ＜ 0.17', '<sup>3</sup>/<sub>20</sub> ＜ 16<sup>2</sup>/<sub>3</sub>% ＜ 0.17', '0.17 ＜ <sup>3</sup>/<sub>20</sub> ＜ 16<sup>2</sup>/<sub>3</sub>%'], ans:2,
      expl:'步驟①全部化成百分數：0.17 = 17%，<sup>3</sup>/<sub>20</sub> = 15%，16<sup>2</sup>/<sub>3</sub>%；步驟②由小至大排列：15% ＜ 16<sup>2</sup>/<sub>3</sub>% ＜ 17%；步驟③寫回原來的數：<strong class="correct-hl"><sup>3</sup>/<sub>20</sub> ＜ 16<sup>2</sup>/<sub>3</sub>% ＜ 0.17</strong>' },
    { id:'pc_c17', cat:'C', text:'由大至小排列：1.12、1<sup>1</sup>/<sub>8</sub>、108%', opts:['1<sup>1</sup>/<sub>8</sub> ＞ 108% ＞ 1.12', '108% ＞ 1.12 ＞ 1<sup>1</sup>/<sub>8</sub>', '108% ＞ 1<sup>1</sup>/<sub>8</sub> ＞ 1.12', '1<sup>1</sup>/<sub>8</sub> ＞ 1.12 ＞ 108%'], ans:3,
      expl:'步驟①全部化成百分數：1.12 = 112%，1<sup>1</sup>/<sub>8</sub> = 112.5%，108%；步驟②由大至小排列：112.5% ＞ 112% ＞ 108%；步驟③寫回原來的數：<strong class="correct-hl">1<sup>1</sup>/<sub>8</sub> ＞ 1.12 ＞ 108%</strong>' },
    { id:'pc_c18', cat:'C', text:'由小至大排列：<sup>7</sup>/<sub>8</sub>、0.087、8<sup>3</sup>/<sub>4</sub>%', opts:['0.087 ＜ 8<sup>3</sup>/<sub>4</sub>% ＜ <sup>7</sup>/<sub>8</sub>', '<sup>7</sup>/<sub>8</sub> ＜ 0.087 ＜ 8<sup>3</sup>/<sub>4</sub>%', '8<sup>3</sup>/<sub>4</sub>% ＜ <sup>7</sup>/<sub>8</sub> ＜ 0.087', '<sup>7</sup>/<sub>8</sub> ＜ 8<sup>3</sup>/<sub>4</sub>% ＜ 0.087'], ans:0,
      expl:'步驟①全部化成百分數：<sup>7</sup>/<sub>8</sub> = 87.5%，0.087 = 8.7%，8<sup>3</sup>/<sub>4</sub>% = 8.75%；步驟②由小至大排列：8.7% ＜ 8.75% ＜ 87.5%；步驟③寫回原來的數：<strong class="correct-hl">0.087 ＜ 8<sup>3</sup>/<sub>4</sub>% ＜ <sup>7</sup>/<sub>8</sub></strong>' },
    { id:'pc_c19', cat:'C', text:'由大至小排列：3.05、3<sup>1</sup>/<sub>2</sub>、35%', opts:['3<sup>1</sup>/<sub>2</sub> ＞ 35% ＞ 3.05', '3.05 ＞ 35% ＞ 3<sup>1</sup>/<sub>2</sub>', '35% ＞ 3<sup>1</sup>/<sub>2</sub> ＞ 3.05', '3<sup>1</sup>/<sub>2</sub> ＞ 3.05 ＞ 35%'], ans:3,
      expl:'步驟①全部化成百分數：3.05 = 305%，3<sup>1</sup>/<sub>2</sub> = 350%，35%；步驟②由大至小排列：350% ＞ 305% ＞ 35%；步驟③寫回原來的數：<strong class="correct-hl">3<sup>1</sup>/<sub>2</sub> ＞ 3.05 ＞ 35%</strong>' },
    { id:'pc_c20', cat:'C', text:'由小至大排列：0.88、87%、<sup>7</sup>/<sub>8</sub>', opts:['<sup>7</sup>/<sub>8</sub> ＜ 87% ＜ 0.88', '<sup>7</sup>/<sub>8</sub> ＜ 0.88 ＜ 87%', '0.88 ＜ <sup>7</sup>/<sub>8</sub> ＜ 87%', '87% ＜ <sup>7</sup>/<sub>8</sub> ＜ 0.88'], ans:3,
      expl:'步驟①全部化成百分數：0.88 = 88%，87%，<sup>7</sup>/<sub>8</sub> = 87.5%；步驟②由小至大排列：87% ＜ 87.5% ＜ 88%；步驟③寫回原來的數：<strong class="correct-hl">87% ＜ <sup>7</sup>/<sub>8</sub> ＜ 0.88</strong>' },
    // D
    { id:'pc_d01', cat:'D', text:'以下哪個數比 45% 大，但比 <sup>1</sup>/<sub>2</sub> 小？', opts:['<sup>9</sup>/<sub>20</sub>', '0.48', '54%', '0.5'], ans:1,
      expl:'步驟①先把題目的數化成百分數：<sup>1</sup>/<sub>2</sub> = 50%，即要找比 45% 大、比 50% 小的數；步驟②把選項化成百分數：<sup>9</sup>/<sub>20</sub> = 45%，0.48 = 48%，54%，0.5 = 50%；步驟③只有 48% 符合，所以答案是 <strong class="correct-hl">0.48</strong>' },
    { id:'pc_d02', cat:'D', text:'以下哪個數比 0.6 大，但比 <sup>2</sup>/<sub>3</sub> 小？', opts:['<sup>3</sup>/<sub>5</sub>', '65%', '0.7', '6.5%'], ans:1,
      expl:'步驟①先把題目的數化成百分數：0.6 = 60%，<sup>2</sup>/<sub>3</sub> = 66<sup>2</sup>/<sub>3</sub>%，即要找比 60% 大、比 66<sup>2</sup>/<sub>3</sub>% 小的數；步驟②把選項化成百分數：<sup>3</sup>/<sub>5</sub> = 60%，65%，0.7 = 70%，6.5%；步驟③只有 65% 符合，所以答案是 <strong class="correct-hl">65%</strong>' },
    { id:'pc_d03', cat:'D', text:'以下哪個數比 37<sup>1</sup>/<sub>2</sub>% 大，但比 0.4 小？', opts:['<sup>3</sup>/<sub>8</sub>', '0.35', '39%', '<sup>2</sup>/<sub>5</sub>'], ans:2,
      expl:'步驟①先把題目的數化成百分數：37<sup>1</sup>/<sub>2</sub>% = 37.5%，0.4 = 40%，即要找比 37.5% 大、比 40% 小的數；步驟②把選項化成百分數：<sup>3</sup>/<sub>8</sub> = 37.5%，0.35 = 35%，39%，<sup>2</sup>/<sub>5</sub> = 40%；步驟③只有 39% 符合，所以答案是 <strong class="correct-hl">39%</strong>' },
    { id:'pc_d04', cat:'D', text:'以下哪個數比 <sup>1</sup>/<sub>8</sub> 大，但比 15% 小？', opts:['0.14', '<sup>1</sup>/<sub>5</sub>', '0.014', '12%'], ans:0,
      expl:'步驟①先把題目的數化成百分數：<sup>1</sup>/<sub>8</sub> = 12.5%，即要找比 12.5% 大、比 15% 小的數；步驟②把選項化成百分數：0.14 = 14%，<sup>1</sup>/<sub>5</sub> = 20%，0.014 = 1.4%，12%；步驟③只有 14% 符合，所以答案是 <strong class="correct-hl">0.14</strong>' },
    { id:'pc_d05', cat:'D', text:'以下哪個數比 <sup>7</sup>/<sub>10</sub> 大，但比 72% 小？', opts:['0.71', '7.1%', '0.7', '<sup>3</sup>/<sub>4</sub>'], ans:0,
      expl:'步驟①先把題目的數化成百分數：<sup>7</sup>/<sub>10</sub> = 70%，即要找比 70% 大、比 72% 小的數；步驟②把選項化成百分數：0.71 = 71%，7.1%，0.7 = 70%，<sup>3</sup>/<sub>4</sub> = 75%；步驟③只有 71% 符合，所以答案是 <strong class="correct-hl">0.71</strong>' },
    { id:'pc_d06', cat:'D', text:'以下哪個數比 1.2 大，但比 1<sup>1</sup>/<sub>4</sub> 小？', opts:['102%', '1.3', '12.3%', '123%'], ans:3,
      expl:'步驟①先把題目的數化成百分數：1.2 = 120%，1<sup>1</sup>/<sub>4</sub> = 125%，即要找比 120% 大、比 125% 小的數；步驟②把選項化成百分數：102%，1.3 = 130%，12.3%，123%；步驟③只有 123% 符合，所以答案是 <strong class="correct-hl">123%</strong>' },
    { id:'pc_d07', cat:'D', text:'以下哪個數比 0.03 大，但比 <sup>1</sup>/<sub>20</sub> 小？', opts:['40%', '3%', '0.3', '4%'], ans:3,
      expl:'步驟①先把題目的數化成百分數：0.03 = 3%，<sup>1</sup>/<sub>20</sub> = 5%，即要找比 3% 大、比 5% 小的數；步驟②把選項化成百分數：40%，3%，0.3 = 30%，4%；步驟③只有 4% 符合，所以答案是 <strong class="correct-hl">4%</strong>' },
    { id:'pc_d08', cat:'D', text:'以下哪個數比 83% 大，但比 0.85 小？', opts:['<sup>5</sup>/<sub>6</sub>', '<sup>4</sup>/<sub>5</sub>', '0.083', '<sup>7</sup>/<sub>8</sub>'], ans:0,
      expl:'步驟①先把題目的數化成百分數：0.85 = 85%，即要找比 83% 大、比 85% 小的數；步驟②把選項化成百分數：<sup>5</sup>/<sub>6</sub> = 83<sup>1</sup>/<sub>3</sub>%，<sup>4</sup>/<sub>5</sub> = 80%，0.083 = 8.3%，<sup>7</sup>/<sub>8</sub> = 87.5%；步驟③只有 83<sup>1</sup>/<sub>3</sub>% 符合，所以答案是 <strong class="correct-hl"><sup>5</sup>/<sub>6</sub></strong>' },
    { id:'pc_d09', cat:'D', text:'四位同學的投籃命中率：子浩 62%，詠珊 0.6，海晴 <sup>5</sup>/<sub>8</sub>，柏然 61.5%。誰的命中率最高？', opts:['柏然', '詠珊', '海晴', '子浩'], ans:2,
      expl:'步驟①全部化成百分數：子浩 62%，詠珊 0.6 = 60%，海晴 <sup>5</sup>/<sub>8</sub> = 62.5%，柏然 61.5%；步驟②排次序：62.5% ＞ 62% ＞ 61.5% ＞ 60%；步驟③命中率最高的是 <strong class="correct-hl">海晴</strong>（62.5%）' },
    { id:'pc_d10', cat:'D', text:'四部平板電腦的剩餘電量：紅色 <sup>9</sup>/<sub>25</sub>，藍色 35%，綠色 0.4，黃色 37%。哪一部的剩餘電量最少？', opts:['藍色', '綠色', '紅色', '黃色'], ans:0,
      expl:'步驟①全部化成百分數：紅色 <sup>9</sup>/<sub>25</sub> = 36%，藍色 35%，綠色 0.4 = 40%，黃色 37%；步驟②排次序：35% ＜ 36% ＜ 37% ＜ 40%；步驟③剩餘電量最少的是 <strong class="correct-hl">藍色</strong>（35%）' },
    { id:'pc_d11', cat:'D', text:'四間店舖售賣同一款書包，原價相同。甲店減價 30%，乙店減價 <sup>1</sup>/<sub>4</sub>，丙店按原價的 72% 出售，丁店按原價的 <sup>4</sup>/<sub>5</sub> 出售。哪一間最便宜？', opts:['乙店', '丁店', '甲店', '丙店'], ans:2,
      expl:'步驟①先找出現價是原價的百分之幾：甲店 100% − 30% = 70%；步驟②乙店 <sup>1</sup>/<sub>4</sub> = 25%，100% − 25% = 75%；丙店 72%；丁店 <sup>4</sup>/<sub>5</sub> = 80%；步驟③70% ＜ 72% ＜ 75% ＜ 80%，最便宜的是 <strong class="correct-hl">甲店</strong>' },
    { id:'pc_d12', cat:'D', text:'四人看同一本書，已看的部分佔全書：志明 0.55，家欣 <sup>5</sup>/<sub>9</sub>，美琪 54<sup>1</sup>/<sub>2</sub>%，俊傑 <sup>1</sup>/<sub>2</sub>。誰看得最多？', opts:['家欣', '美琪', '俊傑', '志明'], ans:0,
      expl:'步驟①全部化成百分數：志明 0.55 = 55%，家欣 <sup>5</sup>/<sub>9</sub> = 55<sup>5</sup>/<sub>9</sub>%，美琪 54<sup>1</sup>/<sub>2</sub>% = 54.5%，俊傑 <sup>1</sup>/<sub>2</sub> = 50%；步驟②排次序：55<sup>5</sup>/<sub>9</sub>% ＞ 55% ＞ 54.5% ＞ 50%；步驟③看得最多的是 <strong class="correct-hl">家欣</strong>（55<sup>5</sup>/<sub>9</sub>%）' },
    { id:'pc_d13', cat:'D', text:'四杯飲品的橙汁含量：第一杯 <sup>1</sup>/<sub>6</sub>，第二杯 16%，第三杯 0.15，第四杯 17%。哪一杯的橙汁含量最高？', opts:['第一杯', '第二杯', '第三杯', '第四杯'], ans:3,
      expl:'步驟①全部化成百分數：第一杯 <sup>1</sup>/<sub>6</sub> = 16<sup>2</sup>/<sub>3</sub>%，第二杯 16%，第三杯 0.15 = 15%，第四杯 17%；步驟②排次序：17% ＞ 16<sup>2</sup>/<sub>3</sub>% ＞ 16% ＞ 15%；步驟③橙汁含量最高的是 <strong class="correct-hl">第四杯</strong>（17%）' },
    { id:'pc_d14', cat:'D', text:'三位同學完成功課的進度：詠珊 <sup>3</sup>/<sub>4</sub>，子浩 72%，海晴 0.735。由多至少排列是？', opts:['子浩 ＞ 海晴 ＞ 詠珊', '詠珊 ＞ 海晴 ＞ 子浩', '海晴 ＞ 詠珊 ＞ 子浩', '子浩 ＞ 詠珊 ＞ 海晴'], ans:1,
      expl:'步驟①全部化成百分數：詠珊 <sup>3</sup>/<sub>4</sub> = 75%，子浩 72%，海晴 0.735 = 73.5%；步驟②排次序：75% ＞ 73.5% ＞ 72%；步驟③所以是 <strong class="correct-hl">詠珊 ＞ 海晴 ＞ 子浩</strong>' },
    { id:'pc_d15', cat:'D', text:'四個水塘的存水量佔全滿的：甲水塘 0.62，乙水塘 58%，丙水塘 60%，丁水塘 <sup>13</sup>/<sub>20</sub>。存水量低於全滿的 <sup>3</sup>/<sub>5</sub> 就要節約用水，哪一個水塘要節約用水？', opts:['丁水塘', '丙水塘', '甲水塘', '乙水塘'], ans:3,
      expl:'步驟①先把 <sup>3</sup>/<sub>5</sub> 化成百分數：<sup>3</sup>/<sub>5</sub> = 60%，即低於 60% 就要節約用水；步驟②甲水塘 0.62 = 62%，乙水塘 58%，丙水塘 60%（剛好等於，不算低於），丁水塘 <sup>13</sup>/<sub>20</sub> = 65%；步驟③只有 58% 比 60% 小，所以是 <strong class="correct-hl">乙水塘</strong>' },
    { id:'pc_d16', cat:'D', text:'測驗的答對率達到 <sup>4</sup>/<sub>5</sub> 或以上可以得到獎狀。子浩的答對率是 0.79，詠珊是 78.5%，海晴是 <sup>7</sup>/<sub>9</sub>，柏然是 81%。誰可以得到獎狀？', opts:['詠珊', '海晴', '柏然', '子浩'], ans:2,
      expl:'步驟①先把 <sup>4</sup>/<sub>5</sub> 化成百分數：<sup>4</sup>/<sub>5</sub> = 80%；步驟②子浩 0.79 = 79%，詠珊 78.5%，海晴 <sup>7</sup>/<sub>9</sub> = 77<sup>7</sup>/<sub>9</sub>%，柏然 81%；步驟③只有 81% 達到 80% 或以上，所以是 <strong class="correct-hl">柏然</strong>' },
    { id:'pc_d17', cat:'D', text:'明天四個地區的降雨機會：沙田 0.35，西貢 <sup>3</sup>/<sub>8</sub>，大埔 36%，元朗 <sup>1</sup>/<sub>3</sub>。哪一區最有可能下雨？', opts:['大埔', '元朗', '西貢', '沙田'], ans:2,
      expl:'步驟①全部化成百分數：沙田 0.35 = 35%，西貢 <sup>3</sup>/<sub>8</sub> = 37.5%，大埔 36%，元朗 <sup>1</sup>/<sub>3</sub> = 33<sup>1</sup>/<sub>3</sub>%；步驟②排次序：37.5% ＞ 36% ＞ 35% ＞ 33<sup>1</sup>/<sub>3</sub>%；步驟③降雨機會最大的是 <strong class="correct-hl">西貢</strong>（37.5%）' },
    { id:'pc_d18', cat:'D', text:'四人參加同一項長跑，已跑的部分佔全程：小敏 <sup>5</sup>/<sub>6</sub>，小強 84%，小玲 0.8，小文 82<sup>1</sup>/<sub>2</sub>%。誰離終點最近？', opts:['小敏', '小強', '小文', '小玲'], ans:1,
      expl:'步驟①全部化成百分數：小敏 <sup>5</sup>/<sub>6</sub> = 83<sup>1</sup>/<sub>3</sub>%，小強 84%，小玲 0.8 = 80%，小文 82<sup>1</sup>/<sub>2</sub>% = 82.5%；步驟②排次序：84% ＞ 83<sup>1</sup>/<sub>3</sub>% ＞ 82.5% ＞ 80%；步驟③跑得最多、離終點最近的是 <strong class="correct-hl">小強</strong>（84%）' },
    { id:'pc_d19', cat:'D', text:'四款朱古力的可可含量：甲款 <sup>3</sup>/<sub>4</sub>，乙款 70%，丙款 0.72，丁款 <sup>7</sup>/<sub>9</sub>。哪一款的可可含量最低？', opts:['丁款', '甲款', '丙款', '乙款'], ans:3,
      expl:'步驟①全部化成百分數：甲款 <sup>3</sup>/<sub>4</sub> = 75%，乙款 70%，丙款 0.72 = 72%，丁款 <sup>7</sup>/<sub>9</sub> = 77<sup>7</sup>/<sub>9</sub>%；步驟②排次序：70% ＜ 72% ＜ 75% ＜ 77<sup>7</sup>/<sub>9</sub>%；步驟③可可含量最低的是 <strong class="correct-hl">乙款</strong>（70%）' },
    { id:'pc_d20', cat:'D', text:'三人儲錢買禮物，已儲的錢佔目標：哥哥 0.405，姐姐 <sup>2</sup>/<sub>5</sub>，弟弟 42%。由少至多排列是？', opts:['哥哥 ＜ 弟弟 ＜ 姐姐', '姐姐 ＜ 哥哥 ＜ 弟弟', '姐姐 ＜ 弟弟 ＜ 哥哥', '弟弟 ＜ 姐姐 ＜ 哥哥'], ans:1,
      expl:'步驟①全部化成百分數：哥哥 0.405 = 40.5%，姐姐 <sup>2</sup>/<sub>5</sub> = 40%，弟弟 42%；步驟②排次序：40% ＜ 40.5% ＜ 42%；步驟③所以是 <strong class="correct-hl">姐姐 ＜ 哥哥 ＜ 弟弟</strong>' },
  ],

/* ─── 混合題 ─── */
pct_d: [
    // A
    { id:'pd_a01', cat:'A', text:'32<sup>1</sup>/<sub>2</sub>% 化成最簡分數是？', opts:['<sup>13</sup>/<sub>40</sub>', '<sup>13</sup>/<sub>20</sub>', '<sup>13</sup>/<sub>400</sub>', '3<sup>1</sup>/<sub>4</sub>'], ans:0,
      expl:'步驟①先把帶分數化成假分數：32<sup>1</sup>/<sub>2</sub> = <sup>65</sup>/<sub>2</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>65</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>65</sup>/<sub>200</sub>；步驟③化簡（分子、分母同時除以 5）：<sup>65</sup>/<sub>200</sub> = <strong class="correct-hl"><sup>13</sup>/<sub>40</sub></strong>' },
    { id:'pd_a02', cat:'A', text:'<sup>11</sup>/<sub>16</sub> 化成百分數是？', opts:['55%', '68%', '6<sup>7</sup>/<sub>8</sub>%', '68<sup>3</sup>/<sub>4</sub>%'], ans:3,
      expl:'步驟①分數化百分數，要乘 100%：<sup>11</sup>/<sub>16</sub> × 100% = <sup>1100</sup>/<sub>16</sub>%；步驟②化簡（分子、分母同時除以 4）：<sup>1100</sup>/<sub>16</sub>% = <sup>275</sup>/<sub>4</sub>%；步驟③化成帶分數：275 ÷ 4 = 68 餘 3，所以答案是 <strong class="correct-hl">68<sup>3</sup>/<sub>4</sub>%</strong>' },
    { id:'pd_a03', cat:'A', text:'<sup>3</sup>/<sub>4</sub>% 化成小數是？', opts:['0.75', '0.0075', '0.075', '0.00075'], ans:1,
      expl:'步驟①先把 <sup>3</sup>/<sub>4</sub> 化成小數：<sup>3</sup>/<sub>4</sub> = 0.75；步驟②「%」即是「除以 100」，小數點向左移兩個位，並刪去「%」；步驟③0.75 ÷ 100 = <strong class="correct-hl">0.0075</strong>' },
    { id:'pd_a04', cat:'A', text:'0.0625 化成百分數是？', opts:['6<sup>1</sup>/<sub>4</sub>%', '625%', '62<sup>1</sup>/<sub>2</sub>%', '0.0625%'], ans:0,
      expl:'步驟①小數化百分數，小數點向右移兩個位，並加上「%」；步驟②0.0625 × 100% = 6.25%；步驟③寫成帶分數：6.25% = <strong class="correct-hl">6<sup>1</sup>/<sub>4</sub>%</strong>' },
    { id:'pd_a05', cat:'A', text:'1<sup>1</sup>/<sub>4</sub>% 化成最簡分數是？', opts:['1<sup>1</sup>/<sub>4</sub>', '<sup>1</sup>/<sub>800</sub>', '<sup>1</sup>/<sub>8</sub>', '<sup>1</sup>/<sub>80</sub>'], ans:3,
      expl:'步驟①先把帶分數化成假分數：1<sup>1</sup>/<sub>4</sub> = <sup>5</sup>/<sub>4</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>5</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>5</sup>/<sub>400</sub>；步驟③化簡（分子、分母同時除以 5）：<sup>5</sup>/<sub>400</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>80</sub></strong>' },
    { id:'pd_a06', cat:'A', text:'<sup>1</sup>/<sub>15</sub> 化成百分數是？', opts:['66<sup>2</sup>/<sub>3</sub>%', '15%', '6%', '6<sup>2</sup>/<sub>3</sub>%'], ans:3,
      expl:'步驟①分數化百分數，要乘 100%：<sup>1</sup>/<sub>15</sub> × 100% = <sup>100</sup>/<sub>15</sub>%；步驟②化簡（分子、分母同時除以 5）：<sup>100</sup>/<sub>15</sub>% = <sup>20</sup>/<sub>3</sub>%；步驟③化成帶分數：20 ÷ 3 = 6 餘 2，所以答案是 <strong class="correct-hl">6<sup>2</sup>/<sub>3</sub>%</strong>' },
    { id:'pd_a07', cat:'A', text:'5<sup>1</sup>/<sub>4</sub>% 化成小數是？', opts:['0.0525', '0.00525', '5.25', '0.525'], ans:0,
      expl:'步驟①先把 5<sup>1</sup>/<sub>4</sub> 化成小數：5<sup>1</sup>/<sub>4</sub> = 5.25；步驟②「%」即是「除以 100」，小數點向左移兩個位，並刪去「%」；步驟③5.25 ÷ 100 = <strong class="correct-hl">0.0525</strong>' },
    { id:'pd_a08', cat:'A', text:'2.07 化成百分數是？', opts:['2.07%', '207%', '20.7%', '270%'], ans:1,
      expl:'步驟①小數化百分數，小數點向右移兩個位，並加上「%」；步驟②2.07 × 100% = <strong class="correct-hl">207%</strong>' },
    { id:'pd_a09', cat:'A', text:'56<sup>1</sup>/<sub>4</sub>% 化成最簡分數是？', opts:['5<sup>5</sup>/<sub>8</sub>', '<sup>9</sup>/<sub>160</sub>', '<sup>9</sup>/<sub>16</sub>', '<sup>14</sup>/<sub>25</sub>'], ans:2,
      expl:'步驟①先把帶分數化成假分數：56<sup>1</sup>/<sub>4</sub> = <sup>225</sup>/<sub>4</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>225</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>225</sup>/<sub>400</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>225</sup>/<sub>400</sub> = <strong class="correct-hl"><sup>9</sup>/<sub>16</sub></strong>' },
    { id:'pd_a10', cat:'A', text:'<sup>9</sup>/<sub>125</sub> 化成百分數是？', opts:['7.2%', '72%', '9%', '0.72%'], ans:0,
      expl:'步驟①分數化百分數，要乘 100%：<sup>9</sup>/<sub>125</sub> × 100% = <sup>900</sup>/<sub>125</sub>%；步驟②分子除以分母：900 ÷ 125 = 7.2，所以答案是 <strong class="correct-hl">7.2%</strong>' },
    { id:'pd_a11', cat:'A', text:'130.6% 化成小數是？', opts:['13.06', '1.306', '130.6', '0.1306'], ans:1,
      expl:'步驟①「%」即是「除以 100」，小數點向左移兩個位，並刪去「%」；步驟②130.6 ÷ 100 = <strong class="correct-hl">1.306</strong>' },
    { id:'pd_a12', cat:'A', text:'0.004 化成百分數是？', opts:['0.04%', '40%', '0.4%', '4%'], ans:2,
      expl:'步驟①小數化百分數，小數點向右移兩個位，並加上「%」；步驟②0.004 × 100% = <strong class="correct-hl">0.4%</strong>' },
    { id:'pd_a13', cat:'A', text:'41<sup>2</sup>/<sub>3</sub>% 化成最簡分數是？', opts:['<sup>41</sup>/<sub>100</sub>', '4<sup>1</sup>/<sub>6</sub>', '<sup>1</sup>/<sub>24</sub>', '<sup>5</sup>/<sub>12</sub>'], ans:3,
      expl:'步驟①先把帶分數化成假分數：41<sup>2</sup>/<sub>3</sub> = <sup>125</sup>/<sub>3</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>125</sup>/<sub>3</sub> × <sup>1</sup>/<sub>100</sub> = <sup>125</sup>/<sub>300</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>125</sup>/<sub>300</sub> = <strong class="correct-hl"><sup>5</sup>/<sub>12</sub></strong>' },
    { id:'pd_a14', cat:'A', text:'2<sup>5</sup>/<sub>8</sub> 化成百分數是？', opts:['26<sup>1</sup>/<sub>4</sub>%', '262<sup>1</sup>/<sub>2</sub>%', '62<sup>1</sup>/<sub>2</sub>%', '258%'], ans:1,
      expl:'步驟①先把帶分數化成假分數：2<sup>5</sup>/<sub>8</sub> = <sup>21</sup>/<sub>8</sub>；步驟②分數化百分數，要乘 100%：<sup>21</sup>/<sub>8</sub> × 100% = <sup>2100</sup>/<sub>8</sub>%；步驟③化簡（分子、分母同時除以 4）：<sup>2100</sup>/<sub>8</sub>% = <sup>525</sup>/<sub>2</sub>%；步驟④化成帶分數：525 ÷ 2 = 262 餘 1，所以答案是 <strong class="correct-hl">262<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pd_a15', cat:'A', text:'108<sup>3</sup>/<sub>4</sub>% 化成小數是？', opts:['10.875', '1.0875', '1.875', '0.10875'], ans:1,
      expl:'步驟①先把 108<sup>3</sup>/<sub>4</sub> 化成小數：108<sup>3</sup>/<sub>4</sub> = 108.75；步驟②「%」即是「除以 100」，小數點向左移兩個位，並刪去「%」；步驟③108.75 ÷ 100 = <strong class="correct-hl">1.0875</strong>' },
    { id:'pd_a16', cat:'A', text:'1.605 化成百分數是？', opts:['16.05%', '1.605%', '165%', '160.5%'], ans:3,
      expl:'步驟①小數化百分數，小數點向右移兩個位，並加上「%」；步驟②1.605 × 100% = <strong class="correct-hl">160.5%</strong>' },
    { id:'pd_a17', cat:'A', text:'0.4% 化成最簡分數是？', opts:['<sup>4</sup>/<sub>1000</sub>', '<sup>1</sup>/<sub>25</sub>', '<sup>1</sup>/<sub>250</sub>', '<sup>2</sup>/<sub>5</sub>'], ans:2,
      expl:'步驟①「%」即是「除以 100」：0.4% = <sup>0.4</sup>/<sub>100</sub>；步驟②分子、分母同時乘 10，把分子變成整數：<sup>4</sup>/<sub>1000</sub>；步驟③化簡（分子、分母同時除以 4）：<sup>4</sup>/<sub>1000</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>250</sub></strong>' },
    { id:'pd_a18', cat:'A', text:'<sup>11</sup>/<sub>12</sub> 化成百分數是？', opts:['91<sup>2</sup>/<sub>3</sub>%', '132%', '9<sup>1</sup>/<sub>6</sub>%', '91%'], ans:0,
      expl:'步驟①分數化百分數，要乘 100%：<sup>11</sup>/<sub>12</sub> × 100% = <sup>1100</sup>/<sub>12</sub>%；步驟②化簡（分子、分母同時除以 4）：<sup>1100</sup>/<sub>12</sub>% = <sup>275</sup>/<sub>3</sub>%；步驟③化成帶分數：275 ÷ 3 = 91 餘 2，所以答案是 <strong class="correct-hl">91<sup>2</sup>/<sub>3</sub>%</strong>' },
    { id:'pd_a19', cat:'A', text:'42<sup>6</sup>/<sub>7</sub>% 化成小數是？（答案取至小數點後兩個位）', opts:['0.04', '4.29', '0.43', '0.42'], ans:2,
      expl:'步驟①先把 42<sup>6</sup>/<sub>7</sub> 化成小數：6 ÷ 7 = 0.857…，即 42<sup>6</sup>/<sub>7</sub> ≈ 42.86；步驟②「%」即是「除以 100」，小數點向左移兩個位：42.86% → 0.4286；步驟③取至小數點後兩個位：<strong class="correct-hl">0.43</strong>' },
    { id:'pd_a20', cat:'A', text:'30 化成百分數是？', opts:['30%', '0.3%', '3000%', '300%'], ans:2,
      expl:'步驟①整數化百分數，要乘 100，並加上「%」；步驟②30 × 100% = <strong class="correct-hl">3000%</strong>' },
    // B
    { id:'pd_b01', cat:'B', text:'0.45 化成最簡分數和百分數，哪一組是正確的？', opts:['4<sup>1</sup>/<sub>2</sub> 和 450%', '<sup>9</sup>/<sub>20</sub> 和 4.5%', '<sup>4</sup>/<sub>5</sub> 和 45%', '<sup>9</sup>/<sub>20</sub> 和 45%'], ans:3,
      expl:'步驟①化成分數：0.45 = <sup>45</sup>/<sub>100</sub>，化簡（分子、分母同時除以 5）= <sup>9</sup>/<sub>20</sub>；步驟②化成百分數（小數點向右移兩個位）：0.45 × 100% = 45%；步驟③所以正確的一組是 <strong class="correct-hl"><sup>9</sup>/<sub>20</sub> 和 45%</strong>' },
    { id:'pd_b02', cat:'B', text:'0.08 化成最簡分數和百分數，哪一組是正確的？', opts:['<sup>2</sup>/<sub>25</sub> 和 8%', '<sup>2</sup>/<sub>25</sub> 和 0.8%', '<sup>1</sup>/<sub>8</sub> 和 8%', '<sup>4</sup>/<sub>5</sub> 和 80%'], ans:0,
      expl:'步驟①化成分數：0.08 = <sup>8</sup>/<sub>100</sub>，化簡（分子、分母同時除以 4）= <sup>2</sup>/<sub>25</sub>；步驟②化成百分數（小數點向右移兩個位）：0.08 × 100% = 8%；步驟③所以正確的一組是 <strong class="correct-hl"><sup>2</sup>/<sub>25</sub> 和 8%</strong>' },
    { id:'pd_b03', cat:'B', text:'0.375 化成最簡分數和百分數，哪一組是正確的？', opts:['<sup>3</sup>/<sub>8</sub> 和 3.75%', '<sup>3</sup>/<sub>8</sub> 和 37.5%', '<sup>3</sup>/<sub>80</sub> 和 37.5%', '3<sup>3</sup>/<sub>4</sub> 和 375%'], ans:1,
      expl:'步驟①化成分數：0.375 = <sup>375</sup>/<sub>1000</sub>，化簡（分子、分母同時除以 125）= <sup>3</sup>/<sub>8</sub>；步驟②化成百分數（小數點向右移兩個位）：0.375 × 100% = 37.5%；步驟③所以正確的一組是 <strong class="correct-hl"><sup>3</sup>/<sub>8</sub> 和 37.5%</strong>' },
    { id:'pd_b04', cat:'B', text:'1.6 化成最簡分數和百分數，哪一組是正確的？', opts:['1<sup>3</sup>/<sub>5</sub> 和 160%', '<sup>4</sup>/<sub>25</sub> 和 16%', '1<sup>1</sup>/<sub>6</sub> 和 160%', '1<sup>3</sup>/<sub>5</sub> 和 16%'], ans:0,
      expl:'步驟①化成分數：1.6 = 1<sup>6</sup>/<sub>10</sub>，化簡分數部分（分子、分母同時除以 2）= 1<sup>3</sup>/<sub>5</sub>；步驟②化成百分數（小數點向右移兩個位）：1.6 × 100% = 160%；步驟③所以正確的一組是 <strong class="correct-hl">1<sup>3</sup>/<sub>5</sub> 和 160%</strong>' },
    { id:'pd_b05', cat:'B', text:'0.035 化成最簡分數和百分數，哪一組是正確的？', opts:['<sup>7</sup>/<sub>20</sub> 和 3.5%', '<sup>7</sup>/<sub>20</sub> 和 35%', '<sup>7</sup>/<sub>200</sub> 和 35%', '<sup>7</sup>/<sub>200</sub> 和 3.5%'], ans:3,
      expl:'步驟①化成分數：0.035 = <sup>35</sup>/<sub>1000</sub>，化簡（分子、分母同時除以 5）= <sup>7</sup>/<sub>200</sub>；步驟②化成百分數（小數點向右移兩個位）：0.035 × 100% = 3.5%；步驟③所以正確的一組是 <strong class="correct-hl"><sup>7</sup>/<sub>200</sub> 和 3.5%</strong>' },
    { id:'pd_b06', cat:'B', text:'2.25 化成最簡分數和百分數，哪一組是正確的？', opts:['2<sup>1</sup>/<sub>4</sub> 和 22.5%', '2<sup>1</sup>/<sub>25</sub> 和 225%', '2<sup>1</sup>/<sub>4</sub> 和 225%', '2<sup>2</sup>/<sub>5</sub> 和 225%'], ans:2,
      expl:'步驟①化成分數：2.25 = 2<sup>25</sup>/<sub>100</sub>，化簡分數部分（分子、分母同時除以 25）= 2<sup>1</sup>/<sub>4</sub>；步驟②化成百分數（小數點向右移兩個位）：2.25 × 100% = 225%；步驟③所以正確的一組是 <strong class="correct-hl">2<sup>1</sup>/<sub>4</sub> 和 225%</strong>' },
    { id:'pd_b07', cat:'B', text:'0.005 化成最簡分數和百分數，哪一組是正確的？', opts:['<sup>1</sup>/<sub>2</sub> 和 0.5%', '<sup>1</sup>/<sub>200</sub> 和 0.5%', '<sup>1</sup>/<sub>200</sub> 和 5%', '<sup>1</sup>/<sub>20</sub> 和 5%'], ans:1,
      expl:'步驟①化成分數：0.005 = <sup>5</sup>/<sub>1000</sub>，化簡（分子、分母同時除以 5）= <sup>1</sup>/<sub>200</sub>；步驟②化成百分數（小數點向右移兩個位）：0.005 × 100% = 0.5%；步驟③所以正確的一組是 <strong class="correct-hl"><sup>1</sup>/<sub>200</sub> 和 0.5%</strong>' },
    { id:'pd_b08', cat:'B', text:'<sup>7</sup>/<sub>25</sub> 化成小數和百分數，哪一組是正確的？', opts:['0.28 和 28%', '0.07 和 7%', '0.28 和 2.8%', '2.8 和 280%'], ans:0,
      expl:'步驟①化成小數（分子除以分母）：7 ÷ 25 = 0.28；步驟②化成百分數（小數點向右移兩個位）：0.28 × 100% = 28%；步驟③所以正確的一組是 <strong class="correct-hl">0.28 和 28%</strong>' },
    { id:'pd_b09', cat:'B', text:'<sup>3</sup>/<sub>40</sub> 化成小數和百分數，哪一組是正確的？', opts:['0.75 和 75%', '0.075 和 7.5%', '0.075 和 75%', '0.03 和 3%'], ans:1,
      expl:'步驟①化成小數（分子除以分母）：3 ÷ 40 = 0.075；步驟②化成百分數（小數點向右移兩個位）：0.075 × 100% = 7.5%；步驟③所以正確的一組是 <strong class="correct-hl">0.075 和 7.5%</strong>' },
    { id:'pd_b10', cat:'B', text:'1<sup>1</sup>/<sub>8</sub> 化成小數和百分數，哪一組是正確的？', opts:['1.18 和 118%', '1.125 和 112.5%', '0.1125 和 11.25%', '1.125 和 12.5%'], ans:1,
      expl:'步驟①化成小數（分子除以分母）：1 ÷ 8 = 0.125，加上整數部分，1<sup>1</sup>/<sub>8</sub> = 1.125；步驟②化成百分數（小數點向右移兩個位）：1.125 × 100% = 112.5%；步驟③所以正確的一組是 <strong class="correct-hl">1.125 和 112.5%</strong>' },
    { id:'pd_b11', cat:'B', text:'<sup>17</sup>/<sub>50</sub> 化成小數和百分數，哪一組是正確的？', opts:['3.4 和 34%', '0.17 和 17%', '0.34 和 3.4%', '0.34 和 34%'], ans:3,
      expl:'步驟①化成小數（分子除以分母）：17 ÷ 50 = 0.34；步驟②化成百分數（小數點向右移兩個位）：0.34 × 100% = 34%；步驟③所以正確的一組是 <strong class="correct-hl">0.34 和 34%</strong>' },
    { id:'pd_b12', cat:'B', text:'<sup>5</sup>/<sub>8</sub> 化成小數和百分數，哪一組是正確的？', opts:['0.58 和 58%', '0.625 和 62.5%', '1.6 和 160%', '0.625 和 6.25%'], ans:1,
      expl:'步驟①化成小數（分子除以分母）：5 ÷ 8 = 0.625；步驟②化成百分數（小數點向右移兩個位）：0.625 × 100% = 62.5%；步驟③所以正確的一組是 <strong class="correct-hl">0.625 和 62.5%</strong>' },
    { id:'pd_b13', cat:'B', text:'<sup>9</sup>/<sub>200</sub> 化成小數和百分數，哪一組是正確的？', opts:['0.045 和 45%', '0.09 和 9%', '0.045 和 4.5%', '0.45 和 45%'], ans:2,
      expl:'步驟①化成小數（分子除以分母）：9 ÷ 200 = 0.045；步驟②化成百分數（小數點向右移兩個位）：0.045 × 100% = 4.5%；步驟③所以正確的一組是 <strong class="correct-hl">0.045 和 4.5%</strong>' },
    { id:'pd_b14', cat:'B', text:'2<sup>3</sup>/<sub>20</sub> 化成小數和百分數，哪一組是正確的？', opts:['2.15 和 215%', '2.03 和 203%', '2.3 和 230%', '2.15 和 21.5%'], ans:0,
      expl:'步驟①化成小數（分子除以分母）：3 ÷ 20 = 0.15，加上整數部分，2<sup>3</sup>/<sub>20</sub> = 2.15；步驟②化成百分數（小數點向右移兩個位）：2.15 × 100% = 215%；步驟③所以正確的一組是 <strong class="correct-hl">2.15 和 215%</strong>' },
    { id:'pd_b15', cat:'B', text:'87<sup>1</sup>/<sub>2</sub>% 化成小數和最簡分數，哪一組是正確的？', opts:['0.0875 和 <sup>7</sup>/<sub>80</sub>', '8.75 和 8<sup>3</sup>/<sub>4</sub>', '0.875 和 <sup>7</sup>/<sub>8</sub>', '0.875 和 <sup>7</sup>/<sub>80</sub>'], ans:2,
      expl:'步驟①化成小數（小數點向左移兩個位）：87<sup>1</sup>/<sub>2</sub>% = 87.5% = 0.875；步驟②化成最簡分數：87<sup>1</sup>/<sub>2</sub>% = <sup>175</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>175</sup>/<sub>200</sub>，化簡（分子、分母同時除以 25）= <sup>7</sup>/<sub>8</sub>；步驟③所以正確的一組是 <strong class="correct-hl">0.875 和 <sup>7</sup>/<sub>8</sub></strong>' },
    { id:'pd_b16', cat:'B', text:'6<sup>1</sup>/<sub>4</sub>% 化成小數和最簡分數，哪一組是正確的？', opts:['0.625 和 <sup>5</sup>/<sub>8</sub>', '6.25 和 6<sup>1</sup>/<sub>4</sub>', '0.0625 和 <sup>1</sup>/<sub>160</sub>', '0.0625 和 <sup>1</sup>/<sub>16</sub>'], ans:3,
      expl:'步驟①化成小數（小數點向左移兩個位）：6<sup>1</sup>/<sub>4</sub>% = 6.25% = 0.0625；步驟②化成最簡分數：6<sup>1</sup>/<sub>4</sub>% = <sup>25</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>25</sup>/<sub>400</sub>，化簡（分子、分母同時除以 25）= <sup>1</sup>/<sub>16</sub>；步驟③所以正確的一組是 <strong class="correct-hl">0.0625 和 <sup>1</sup>/<sub>16</sub></strong>' },
    { id:'pd_b17', cat:'B', text:'3.2% 化成小數和最簡分數，哪一組是正確的？', opts:['0.032 和 <sup>4</sup>/<sub>25</sub>', '0.32 和 <sup>8</sup>/<sub>25</sub>', '0.032 和 <sup>4</sup>/<sub>125</sub>', '3.2 和 3<sup>1</sup>/<sub>5</sub>'], ans:2,
      expl:'步驟①化成小數（小數點向左移兩個位）：3.2% = 0.032；步驟②化成最簡分數：3.2% = <sup>3.2</sup>/<sub>100</sub> = <sup>32</sup>/<sub>1000</sub>，化簡（分子、分母同時除以 8）= <sup>4</sup>/<sub>125</sub>；步驟③所以正確的一組是 <strong class="correct-hl">0.032 和 <sup>4</sup>/<sub>125</sub></strong>' },
    { id:'pd_b18', cat:'B', text:'140% 化成小數和最簡分數，哪一組是正確的？', opts:['1.4 和 1<sup>1</sup>/<sub>4</sub>', '0.14 和 <sup>7</sup>/<sub>50</sub>', '1.04 和 1<sup>1</sup>/<sub>25</sub>', '1.4 和 1<sup>2</sup>/<sub>5</sub>'], ans:3,
      expl:'步驟①化成小數（小數點向左移兩個位）：140% = 1.4；步驟②化成最簡分數：140% = <sup>140</sup>/<sub>100</sub> = 1<sup>40</sup>/<sub>100</sub>，化簡分數部分（分子、分母同時除以 20）= 1<sup>2</sup>/<sub>5</sub>；步驟③所以正確的一組是 <strong class="correct-hl">1.4 和 1<sup>2</sup>/<sub>5</sub></strong>' },
    { id:'pd_b19', cat:'B', text:'0.8% 化成小數和最簡分數，哪一組是正確的？', opts:['0.008 和 <sup>1</sup>/<sub>125</sub>', '0.08 和 <sup>2</sup>/<sub>25</sub>', '0.8 和 <sup>4</sup>/<sub>5</sub>', '0.008 和 <sup>1</sup>/<sub>80</sub>'], ans:0,
      expl:'步驟①化成小數（小數點向左移兩個位）：0.8% = 0.008；步驟②化成最簡分數：0.8% = <sup>0.8</sup>/<sub>100</sub> = <sup>8</sup>/<sub>1000</sub>，化簡（分子、分母同時除以 8）= <sup>1</sup>/<sub>125</sub>；步驟③所以正確的一組是 <strong class="correct-hl">0.008 和 <sup>1</sup>/<sub>125</sub></strong>' },
    { id:'pd_b20', cat:'B', text:'17<sup>1</sup>/<sub>2</sub>% 化成小數和最簡分數，哪一組是正確的？', opts:['0.175 和 <sup>7</sup>/<sub>20</sub>', '1.75 和 1<sup>3</sup>/<sub>4</sub>', '0.175 和 <sup>7</sup>/<sub>40</sub>', '0.0175 和 <sup>7</sup>/<sub>400</sub>'], ans:2,
      expl:'步驟①化成小數（小數點向左移兩個位）：17<sup>1</sup>/<sub>2</sub>% = 17.5% = 0.175；步驟②化成最簡分數：17<sup>1</sup>/<sub>2</sub>% = <sup>35</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>35</sup>/<sub>200</sub>，化簡（分子、分母同時除以 5）= <sup>7</sup>/<sub>40</sub>；步驟③所以正確的一組是 <strong class="correct-hl">0.175 和 <sup>7</sup>/<sub>40</sub></strong>' },
    // C
    { id:'pd_c01', cat:'C', text:'以下哪一項是正確的？', opts:['45% ＜ <sup>1</sup>/<sub>2</sub>', '<sup>1</sup>/<sub>8</sub> ＝ 1.25%', '2.5 ＝ 25%', '0.6 ＞ <sup>5</sup>/<sub>8</sub>'], ans:0,
      expl:'步驟①45% ＜ <sup>1</sup>/<sub>2</sub>：化成百分數，45% ＜ 50%，正確；步驟②<sup>1</sup>/<sub>8</sub> ＝ 1.25%：化成百分數，12.5% ＞ 1.25%，所以是錯的；步驟③2.5 ＝ 25%：化成百分數，250% ＞ 25%，所以是錯的；步驟④0.6 ＞ <sup>5</sup>/<sub>8</sub>：化成百分數，60% ＜ 62.5%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl">45% ＜ <sup>1</sup>/<sub>2</sub></strong>' },
    { id:'pd_c02', cat:'C', text:'□% ＜ <sup>3</sup>/<sub>8</sub>，□ 最大可以是哪個整數？', opts:['38', '36', '3', '37'], ans:3,
      expl:'步驟①先把 <sup>3</sup>/<sub>8</sub> 化成百分數：<sup>3</sup>/<sub>8</sub> = 37.5%；步驟②□% 要比 37.5% 小，即 □ 要比 37.5 小；步驟③比 37.5 小的最大整數是 <strong class="correct-hl">37</strong>' },
    { id:'pd_c03', cat:'C', text:'以下哪一項是正確的？', opts:['<sup>1</sup>/<sub>3</sub> ＜ 33%', '7% ＝ 0.7', '<sup>3</sup>/<sub>5</sub> ＞ 0.58', '1.1 ＜ 101%'], ans:2,
      expl:'步驟①<sup>1</sup>/<sub>3</sub> ＜ 33%：化成百分數，33<sup>1</sup>/<sub>3</sub>% ＞ 33%，所以是錯的；步驟②7% ＝ 0.7：化成百分數，7% ＜ 70%，所以是錯的；步驟③<sup>3</sup>/<sub>5</sub> ＞ 0.58：化成百分數，60% ＞ 58%，正確；步驟④1.1 ＜ 101%：化成百分數，110% ＞ 101%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl"><sup>3</sup>/<sub>5</sub> ＞ 0.58</strong>' },
    { id:'pd_c04', cat:'C', text:'□% ＞ <sup>2</sup>/<sub>3</sub>，□ 最小可以是哪個整數？', opts:['66', '67', '7', '23'], ans:1,
      expl:'步驟①先把 <sup>2</sup>/<sub>3</sub> 化成百分數：<sup>2</sup>/<sub>3</sub> = 66<sup>2</sup>/<sub>3</sub>%；步驟②□% 要比 66<sup>2</sup>/<sub>3</sub>% 大，即 □ 要比 66<sup>2</sup>/<sub>3</sub> 大；步驟③比 66<sup>2</sup>/<sub>3</sub> 大的最小整數是 <strong class="correct-hl">67</strong>' },
    { id:'pd_c05', cat:'C', text:'以下哪一項是正確的？', opts:['<sup>1</sup>/<sub>6</sub> ＝ 16%', '0.5 ＞ 55%', '0.09 ＝ 9%', '<sup>3</sup>/<sub>4</sub> ＜ 70%'], ans:2,
      expl:'步驟①<sup>1</sup>/<sub>6</sub> ＝ 16%：化成百分數，16<sup>2</sup>/<sub>3</sub>% ＞ 16%，所以是錯的；步驟②0.5 ＞ 55%：化成百分數，50% ＜ 55%，所以是錯的；步驟③0.09 ＝ 9%：化成百分數，9% ＝ 9%，正確；步驟④<sup>3</sup>/<sub>4</sub> ＜ 70%：化成百分數，75% ＞ 70%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl">0.09 ＝ 9%</strong>' },
    { id:'pd_c06', cat:'C', text:'0.47 ＜ □% ＜ <sup>1</sup>/<sub>2</sub>，□ 可以是以下哪個整數？', opts:['50', '47', '48', '45'], ans:2,
      expl:'步驟①全部化成百分數：0.47 = 47%，<sup>1</sup>/<sub>2</sub> = 50%；步驟②即 47% ＜ □% ＜ 50%，□ 要比 47 大、比 50 小；步驟③選項中只有 <strong class="correct-hl">48</strong> 符合' },
    { id:'pd_c07', cat:'C', text:'以下哪一項是正確的？', opts:['12<sup>1</sup>/<sub>2</sub>% ＞ 0.12', '0.3 ＝ 3%', '1<sup>1</sup>/<sub>2</sub> ＜ 105%', '<sup>2</sup>/<sub>5</sub> ＞ 45%'], ans:0,
      expl:'步驟①12<sup>1</sup>/<sub>2</sub>% ＞ 0.12：化成百分數，12.5% ＞ 12%，正確；步驟②0.3 ＝ 3%：化成百分數，30% ＞ 3%，所以是錯的；步驟③1<sup>1</sup>/<sub>2</sub> ＜ 105%：化成百分數，150% ＞ 105%，所以是錯的；步驟④<sup>2</sup>/<sub>5</sub> ＞ 45%：化成百分數，40% ＜ 45%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl">12<sup>1</sup>/<sub>2</sub>% ＞ 0.12</strong>' },
    { id:'pd_c08', cat:'C', text:'<sup>□</sup>/<sub>20</sub> ＞ 62%，□ 最小可以是哪個整數？', opts:['14', '13', '62', '12'], ans:1,
      expl:'步驟①先把 62% 化成小數：62% = 0.62；步驟②<sup>□</sup>/<sub>20</sub> 即 □ ÷ 20，所以 □ 要比 0.62 × 20 = 12.4 大；步驟③比 12.4 大的最小整數是 <strong class="correct-hl">13</strong>（檢查：<sup>13</sup>/<sub>20</sub> = 65%，比 62% 大）' },
    { id:'pd_c09', cat:'C', text:'以下哪一項是正確的？', opts:['<sup>1</sup>/<sub>9</sub> ＝ 9%', '2.04 ＞ 240%', '8% ＞ 0.7', '0.805 ＜ <sup>5</sup>/<sub>6</sub>'], ans:3,
      expl:'步驟①<sup>1</sup>/<sub>9</sub> ＝ 9%：化成百分數，11<sup>1</sup>/<sub>9</sub>% ＞ 9%，所以是錯的；步驟②2.04 ＞ 240%：化成百分數，204% ＜ 240%，所以是錯的；步驟③8% ＞ 0.7：化成百分數，8% ＜ 70%，所以是錯的；步驟④0.805 ＜ <sup>5</sup>/<sub>6</sub>：化成百分數，80.5% ＜ 83<sup>1</sup>/<sub>3</sub>%，正確；步驟⑤正確的一項是 <strong class="correct-hl">0.805 ＜ <sup>5</sup>/<sub>6</sub></strong>' },
    { id:'pd_c10', cat:'C', text:'<sup>□</sup>/<sub>8</sub> ＜ 0.6，□ 最大可以是哪個整數？', opts:['3', '5', '4', '6'], ans:2,
      expl:'步驟①<sup>□</sup>/<sub>8</sub> 即 □ ÷ 8，所以 □ 要比 0.6 × 8 = 4.8 小；步驟②比 4.8 小的最大整數是 4；步驟③檢查：<sup>4</sup>/<sub>8</sub> = 50%，比 60% 小；<sup>5</sup>/<sub>8</sub> = 62.5%，比 60% 大。所以答案是 <strong class="correct-hl">4</strong>' },
    { id:'pd_c11', cat:'C', text:'以下哪一項是正確的？', opts:['0.4 ＜ 4%', '<sup>2</sup>/<sub>3</sub> ＞ 66%', '<sup>5</sup>/<sub>8</sub> ＝ 58%', '130% ＜ 1<sup>1</sup>/<sub>4</sub>'], ans:1,
      expl:'步驟①0.4 ＜ 4%：化成百分數，40% ＞ 4%，所以是錯的；步驟②<sup>2</sup>/<sub>3</sub> ＞ 66%：化成百分數，66<sup>2</sup>/<sub>3</sub>% ＞ 66%，正確；步驟③<sup>5</sup>/<sub>8</sub> ＝ 58%：化成百分數，62.5% ＞ 58%，所以是錯的；步驟④130% ＜ 1<sup>1</sup>/<sub>4</sub>：化成百分數，130% ＞ 125%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl"><sup>2</sup>/<sub>3</sub> ＞ 66%</strong>' },
    { id:'pd_c12', cat:'C', text:'1<sup>1</sup>/<sub>3</sub> ＜ □%，□ 最小可以是哪個整數？', opts:['134', '14', '133', '113'], ans:0,
      expl:'步驟①先把 1<sup>1</sup>/<sub>3</sub> 化成百分數：1<sup>1</sup>/<sub>3</sub> = 133<sup>1</sup>/<sub>3</sub>%；步驟②□ 要比 133<sup>1</sup>/<sub>3</sub> 大；步驟③比 133<sup>1</sup>/<sub>3</sub> 大的最小整數是 <strong class="correct-hl">134</strong>' },
    { id:'pd_c13', cat:'C', text:'以下哪一項是正確的？', opts:['90% ＞ <sup>19</sup>/<sub>20</sub>', '0.6% ＜ <sup>1</sup>/<sub>100</sub>', '0.01 ＝ 10%', '<sup>7</sup>/<sub>20</sub> ＞ 0.4'], ans:1,
      expl:'步驟①90% ＞ <sup>19</sup>/<sub>20</sub>：化成百分數，90% ＜ 95%，所以是錯的；步驟②0.6% ＜ <sup>1</sup>/<sub>100</sub>：化成百分數，0.6% ＜ 1%，正確；步驟③0.01 ＝ 10%：化成百分數，1% ＜ 10%，所以是錯的；步驟④<sup>7</sup>/<sub>20</sub> ＞ 0.4：化成百分數，35% ＜ 40%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl">0.6% ＜ <sup>1</sup>/<sub>100</sub></strong>' },
    { id:'pd_c14', cat:'C', text:'<sup>5</sup>/<sub>6</sub> ＞ □%，□ 最大可以是哪個整數？', opts:['84', '56', '80', '83'], ans:3,
      expl:'步驟①先把 <sup>5</sup>/<sub>6</sub> 化成百分數：<sup>5</sup>/<sub>6</sub> = 83<sup>1</sup>/<sub>3</sub>%；步驟②□ 要比 83<sup>1</sup>/<sub>3</sub> 小；步驟③比 83<sup>1</sup>/<sub>3</sub> 小的最大整數是 <strong class="correct-hl">83</strong>' },
    { id:'pd_c15', cat:'C', text:'以下哪一項是正確的？', opts:['0.12 ＞ <sup>1</sup>/<sub>5</sub>', '<sup>6</sup>/<sub>5</sub> ＜ 102%', '1<sup>1</sup>/<sub>5</sub> ＝ 120%', '1.2 ＝ 12%'], ans:2,
      expl:'步驟①0.12 ＞ <sup>1</sup>/<sub>5</sub>：化成百分數，12% ＜ 20%，所以是錯的；步驟②<sup>6</sup>/<sub>5</sub> ＜ 102%：化成百分數，120% ＞ 102%，所以是錯的；步驟③1<sup>1</sup>/<sub>5</sub> ＝ 120%：化成百分數，120% ＝ 120%，正確；步驟④1.2 ＝ 12%：化成百分數，120% ＞ 12%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl">1<sup>1</sup>/<sub>5</sub> ＝ 120%</strong>' },
    { id:'pd_c16', cat:'C', text:'<sup>□</sup>/<sub>25</sub> ＝ 0.36，□ 是多少？', opts:['9', '4', '18', '36'], ans:0,
      expl:'步驟①先把 0.36 化成分母是 100 的分數：0.36 = <sup>36</sup>/<sub>100</sub>；步驟②分母由 100 變成 25，要除以 4，分子也要除以 4：36 ÷ 4 = 9；步驟③<sup>36</sup>/<sub>100</sub> = <sup>9</sup>/<sub>25</sub>，所以 □ 是 <strong class="correct-hl">9</strong>' },
    { id:'pd_c17', cat:'C', text:'以下哪一項是正確的？', opts:['0.19 ＜ <sup>3</sup>/<sub>16</sub>', '18<sup>3</sup>/<sub>4</sub>% ＝ <sup>3</sup>/<sub>16</sub>', '1.9% ＞ 0.18', '<sup>3</sup>/<sub>16</sub> ＝ 16%'], ans:1,
      expl:'步驟①0.19 ＜ <sup>3</sup>/<sub>16</sub>：化成百分數，19% ＞ 18.75%，所以是錯的；步驟②18<sup>3</sup>/<sub>4</sub>% ＝ <sup>3</sup>/<sub>16</sub>：化成百分數，18.75% ＝ 18.75%，正確；步驟③1.9% ＞ 0.18：化成百分數，1.9% ＜ 18%，所以是錯的；步驟④<sup>3</sup>/<sub>16</sub> ＝ 16%：化成百分數，18.75% ＞ 16%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl">18<sup>3</sup>/<sub>4</sub>% ＝ <sup>3</sup>/<sub>16</sub></strong>' },
    { id:'pd_c18', cat:'C', text:'□% ＝ 2<sup>3</sup>/<sub>5</sub>，□ 是多少？', opts:['206', '235', '26', '260'], ans:3,
      expl:'步驟①整數部分：2 = 200%；步驟②分數部分：<sup>3</sup>/<sub>5</sub> = <sup>60</sup>/<sub>100</sub> = 60%；步驟③相加：200% + 60% = 260%，所以 □ 是 <strong class="correct-hl">260</strong>' },
    { id:'pd_c19', cat:'C', text:'以下哪一項是正確的？', opts:['<sup>4</sup>/<sub>7</sub> ＞ 57%', '5.7% ＝ 0.57', '0.57 ＞ <sup>4</sup>/<sub>7</sub>', '47% ＝ <sup>4</sup>/<sub>7</sub>'], ans:0,
      expl:'步驟①<sup>4</sup>/<sub>7</sub> ＞ 57%：化成百分數，57<sup>1</sup>/<sub>7</sub>% ＞ 57%，正確；步驟②5.7% ＝ 0.57：化成百分數，5.7% ＜ 57%，所以是錯的；步驟③0.57 ＞ <sup>4</sup>/<sub>7</sub>：化成百分數，57% ＜ 57<sup>1</sup>/<sub>7</sub>%，所以是錯的；步驟④47% ＝ <sup>4</sup>/<sub>7</sub>：化成百分數，47% ＜ 57<sup>1</sup>/<sub>7</sub>%，所以是錯的；步驟⑤正確的一項是 <strong class="correct-hl"><sup>4</sup>/<sub>7</sub> ＞ 57%</strong>' },
    { id:'pd_c20', cat:'C', text:'<sup>5</sup>/<sub>□</sub> ＝ 31<sup>1</sup>/<sub>4</sub>%，□ 是多少？', opts:['4', '80', '31', '16'], ans:3,
      expl:'步驟①先把 31<sup>1</sup>/<sub>4</sub> 化成假分數：31<sup>1</sup>/<sub>4</sub> = <sup>125</sup>/<sub>4</sub>；步驟②「%」即是「除以 100」，也就是乘 <sup>1</sup>/<sub>100</sub>：<sup>125</sup>/<sub>4</sub> × <sup>1</sup>/<sub>100</sub> = <sup>125</sup>/<sub>400</sub>；步驟③化簡（分子、分母同時除以 25）：<sup>125</sup>/<sub>400</sub> = <sup>5</sup>/<sub>16</sub>，所以 □ 是 <strong class="correct-hl">16</strong>' },
    // D
    { id:'pd_d01', cat:'D', text:'圖書館有 80 本新書，其中 28 本是故事書。故事書佔新書的百分之幾？', opts:['3.5%', '35%', '28%', '65%'], ans:1,
      expl:'步驟①寫成分數：<sup>28</sup>/<sub>80</sub>；步驟②化簡（分子、分母同時除以 4）：<sup>28</sup>/<sub>80</sub> = <sup>7</sup>/<sub>20</sub>；步驟③分母變成 100：<sup>7</sup>/<sub>20</sub> = <sup>35</sup>/<sub>100</sub> = <strong class="correct-hl">35%</strong>' },
    { id:'pd_d02', cat:'D', text:'一盒朱古力有 24 粒，小美吃了 9 粒，即吃了全盒的百分之幾？', opts:['62<sup>1</sup>/<sub>2</sub>%', '3<sup>3</sup>/<sub>4</sub>%', '9%', '37<sup>1</sup>/<sub>2</sub>%'], ans:3,
      expl:'步驟①寫成分數並化簡：<sup>9</sup>/<sub>24</sub> = <sup>3</sup>/<sub>8</sub>；步驟②化成百分數：<sup>3</sup>/<sub>8</sub> × 100% = <sup>300</sup>/<sub>8</sub>% = <sup>75</sup>/<sub>2</sub>%；步驟③化成帶分數：75 ÷ 2 = 37 餘 1，所以是 <strong class="correct-hl">37<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pd_d03', cat:'D', text:'子浩射球 30 次，射中 25 次。命中率是多少？', opts:['120%', '25%', '83<sup>1</sup>/<sub>3</sub>%', '75%'], ans:2,
      expl:'步驟①命中率 = 射中次數 ÷ 射球次數，寫成分數並化簡：<sup>25</sup>/<sub>30</sub> = <sup>5</sup>/<sub>6</sub>；步驟②化成百分數：<sup>5</sup>/<sub>6</sub> × 100% = <sup>500</sup>/<sub>6</sub>% = <sup>250</sup>/<sub>3</sub>%；步驟③化成帶分數：250 ÷ 3 = 83 餘 1，所以是 <strong class="correct-hl">83<sup>1</sup>/<sub>3</sub>%</strong>' },
    { id:'pd_d04', cat:'D', text:'水缸的容量是 40 公升，現在有水 27 公升。還差容量的百分之幾才注滿？', opts:['67.5%', '27%', '32.5%', '13%'], ans:2,
      expl:'步驟①還差的水：40 − 27 = 13（公升）；步驟②寫成分數：<sup>13</sup>/<sub>40</sub>；步驟③化成百分數：13 ÷ 40 = 0.325，0.325 × 100% = <strong class="correct-hl">32.5%</strong>' },
    { id:'pd_d05', cat:'D', text:'農場有雞 36 隻、鴨 12 隻和鵝 16 隻。鴨佔全部的百分之幾？', opts:['18<sup>3</sup>/<sub>4</sub>%', '33<sup>1</sup>/<sub>3</sub>%', '12%', '75%'], ans:0,
      expl:'步驟①先求總數：36 + 12 + 16 = 64（隻）；步驟②寫成分數並化簡：<sup>12</sup>/<sub>64</sub> = <sup>3</sup>/<sub>16</sub>；步驟③化成百分數：<sup>3</sup>/<sub>16</sub> × 100% = <sup>300</sup>/<sub>16</sub>% = <sup>75</sup>/<sub>4</sub>%；步驟④化成帶分數：75 ÷ 4 = 18 餘 3，所以是 <strong class="correct-hl">18<sup>3</sup>/<sub>4</sub>%</strong>' },
    { id:'pd_d06', cat:'D', text:'一本書有 240 頁，志明已看了全書的 <sup>13</sup>/<sub>20</sub>。還有百分之幾未看？', opts:['65%', '35%', '13%', '7%'], ans:1,
      expl:'步驟①已看的部分化成百分數：<sup>13</sup>/<sub>20</sub> = <sup>65</sup>/<sub>100</sub> = 65%；步驟②全書是 100%，未看的部分：100% − 65%；步驟③100% − 65% = <strong class="correct-hl">35%</strong>（題目問百分之幾，不用計頁數）' },
    { id:'pd_d07', cat:'D', text:'媽媽把一個蛋糕的 <sup>1</sup>/<sub>3</sub> 給哥哥，25% 給妹妹。餘下的佔全個蛋糕的百分之幾？', opts:['75%', '66<sup>2</sup>/<sub>3</sub>%', '41<sup>2</sup>/<sub>3</sub>%', '58<sup>1</sup>/<sub>3</sub>%'], ans:2,
      expl:'步驟①把 25% 化成分數：25% = <sup>1</sup>/<sub>4</sub>；步驟②餘下的部分：1 − <sup>1</sup>/<sub>3</sub> − <sup>1</sup>/<sub>4</sub> = <sup>12</sup>/<sub>12</sub> − <sup>4</sup>/<sub>12</sub> − <sup>3</sup>/<sub>12</sub> = <sup>5</sup>/<sub>12</sub>；步驟③化成百分數：<sup>5</sup>/<sub>12</sub> × 100% = <sup>500</sup>/<sub>12</sub>% = <sup>125</sup>/<sub>3</sub>% = <strong class="correct-hl">41<sup>2</sup>/<sub>3</sub>%</strong>' },
    { id:'pd_d08', cat:'D', text:'一瓶果汁有 1.5 公升，喝去了 40%。喝去了多少毫升？', opts:['60 毫升', '400 毫升', '900 毫升', '600 毫升'], ans:3,
      expl:'步驟①先化單位：1.5 公升 = 1500 毫升；步驟②40% = 0.4；步驟③喝去：1500 × 0.4 = <strong class="correct-hl">600 毫升</strong>' },
    { id:'pd_d09', cat:'D', text:'停車場有 250 個車位，已停泊了 86%。還有多少個空車位？', opts:['164 個', '35 個', '215 個', '14 個'], ans:1,
      expl:'步驟①空車位佔：100% − 86% = 14%；步驟②14% = 0.14；步驟③空車位：250 × 0.14 = <strong class="correct-hl">35 個</strong>' },
    { id:'pd_d10', cat:'D', text:'一條彩帶長 8 米，用去 12<sup>1</sup>/<sub>2</sub>% 來包禮物。用去了多少米？', opts:['1 米', '7 米', '0.1 米', '1.25 米'], ans:0,
      expl:'步驟①先把 12<sup>1</sup>/<sub>2</sub>% 化成分數：12<sup>1</sup>/<sub>2</sub>% = <sup>25</sup>/<sub>2</sub> × <sup>1</sup>/<sub>100</sub> = <sup>25</sup>/<sub>200</sub>；步驟②化簡（分子、分母同時除以 25）：<sup>25</sup>/<sub>200</sub> = <sup>1</sup>/<sub>8</sub>；步驟③用去：8 × <sup>1</sup>/<sub>8</sub> = <strong class="correct-hl">1 米</strong>' },
    { id:'pd_d11', cat:'D', text:'學校有 480 名學生，其中 33<sup>1</sup>/<sub>3</sub>% 參加了運動會。參加運動會的有多少人？', opts:['144 人', '16 人', '320 人', '160 人'], ans:3,
      expl:'步驟①先把 33<sup>1</sup>/<sub>3</sub>% 化成分數：33<sup>1</sup>/<sub>3</sub>% = <sup>100</sup>/<sub>3</sub> × <sup>1</sup>/<sub>100</sub> = <sup>100</sup>/<sub>300</sub>；步驟②化簡（分子、分母同時除以 100）：<sup>100</sup>/<sub>300</sub> = <sup>1</sup>/<sub>3</sub>；步驟③參加人數：480 × <sup>1</sup>/<sub>3</sub> = <strong class="correct-hl">160 人</strong>' },
    { id:'pd_d12', cat:'D', text:'一包米重 5 公斤，煮飯用去了全包的 0.35。餘下的佔全包的百分之幾？', opts:['4.65%', '6.5%', '35%', '65%'], ans:3,
      expl:'步驟①用去的部分化成百分數：0.35 × 100% = 35%；步驟②全包是 100%，餘下的部分：100% − 35%；步驟③100% − 35% = <strong class="correct-hl">65%</strong>（題目問百分之幾，不用計公斤）' },
    { id:'pd_d13', cat:'D', text:'六年級有 150 人，坐校車上學的佔 16%，步行的佔 <sup>2</sup>/<sub>5</sub>，其餘乘巴士。乘巴士的有多少人？', opts:['24 人', '60 人', '66 人', '84 人'], ans:2,
      expl:'步驟①把 <sup>2</sup>/<sub>5</sub> 化成百分數：<sup>2</sup>/<sub>5</sub> = 40%；步驟②乘巴士的佔：100% − 16% − 40% = 44%；步驟③乘巴士的人數：150 × 0.44 = <strong class="correct-hl">66 人</strong>' },
    { id:'pd_d14', cat:'D', text:'一瓶洗手液有 600 毫升，第一星期用了全瓶的 25%，第二星期用了全瓶的 <sup>3</sup>/<sub>10</sub>。兩星期共用了多少毫升？', opts:['180 毫升', '270 毫升', '150 毫升', '330 毫升'], ans:3,
      expl:'步驟①把 <sup>3</sup>/<sub>10</sub> 化成百分數：<sup>3</sup>/<sub>10</sub> = 30%；步驟②兩星期共用了：25% + 30% = 55%；步驟③600 × 0.55 = <strong class="correct-hl">330 毫升</strong>' },
    { id:'pd_d15', cat:'D', text:'數學測驗共 40 題，子浩答對 95%，詠珊答對 <sup>7</sup>/<sub>8</sub>。子浩比詠珊多答對多少題？', opts:['8 題', '3 題', '1 題', '5 題'], ans:1,
      expl:'步驟①子浩答對：40 × 95% = 40 × 0.95 = 38（題）；步驟②詠珊答對：40 × <sup>7</sup>/<sub>8</sub> = 35（題）；步驟③相差：38 − 35 = <strong class="correct-hl">3 題</strong>' },
    { id:'pd_d16', cat:'D', text:'花店有 200 枝花，玫瑰佔 45%，百合佔 <sup>1</sup>/<sub>8</sub>，其餘是康乃馨。康乃馨佔百分之幾？', opts:['42<sup>1</sup>/<sub>2</sub>%', '57<sup>1</sup>/<sub>2</sub>%', '32<sup>1</sup>/<sub>2</sub>%', '55%'], ans:0,
      expl:'步驟①把 <sup>1</sup>/<sub>8</sub> 化成百分數：<sup>1</sup>/<sub>8</sub> × 100% = <sup>100</sup>/<sub>8</sub>% = 12<sup>1</sup>/<sub>2</sub>%；步驟②玫瑰和百合共佔：45% + 12<sup>1</sup>/<sub>2</sub>% = 57<sup>1</sup>/<sub>2</sub>%；步驟③康乃馨佔：100% − 57<sup>1</sup>/<sub>2</sub>% = <strong class="correct-hl">42<sup>1</sup>/<sub>2</sub>%</strong>' },
    { id:'pd_d17', cat:'D', text:'一個書架高 1.6 米，弟弟的高度是書架的 75%。弟弟高多少米？', opts:['1.2 米', '12 米', '0.4 米', '2.35 米'], ans:0,
      expl:'步驟①先把 75% 化成小數：75% = 0.75；步驟②弟弟的高度：1.6 × 0.75；步驟③1.6 × 0.75 = <strong class="correct-hl">1.2 米</strong>' },
    { id:'pd_d18', cat:'D', text:'一條跑步徑全長 1.2 公里，家樂已跑了全程的 62.5%，還要跑多少米才到終點？', opts:['575 米', '750 米', '450 米', '45 米'], ans:2,
      expl:'步驟①先化單位：1.2 公里 = 1200 米；步驟②餘下的路程佔：100% − 62.5% = 37.5%；步驟③1200 × 0.375 = <strong class="correct-hl">450 米</strong>' },
    { id:'pd_d19', cat:'D', text:'全班 32 人投票選班長，每人投一票。海晴得到 <sup>3</sup>/<sub>8</sub> 的票，柏然得到 50%，其餘的票投給子浩。子浩得到多少票？', opts:['12 票', '4 票', '16 票', '8 票'], ans:1,
      expl:'步驟①把 50% 化成分數：50% = <sup>1</sup>/<sub>2</sub>；步驟②子浩的票佔：1 − <sup>3</sup>/<sub>8</sub> − <sup>1</sup>/<sub>2</sub> = <sup>8</sup>/<sub>8</sub> − <sup>3</sup>/<sub>8</sub> − <sup>4</sup>/<sub>8</sub> = <sup>1</sup>/<sub>8</sub>；步驟③子浩得到：32 × <sup>1</sup>/<sub>8</sub> = <strong class="correct-hl">4 票</strong>' },
    { id:'pd_d20', cat:'D', text:'一件外套原價 $360，現按原價的 <sup>5</sup>/<sub>6</sub> 出售。現價比原價減少了百分之幾？', opts:['16<sup>2</sup>/<sub>3</sub>%', '56%', '60%', '83<sup>1</sup>/<sub>3</sub>%'], ans:0,
      expl:'步驟①減少的部分佔原價：1 − <sup>5</sup>/<sub>6</sub> = <sup>1</sup>/<sub>6</sub>；步驟②化成百分數：<sup>1</sup>/<sub>6</sub> × 100% = <sup>100</sup>/<sub>6</sub>% = <sup>50</sup>/<sub>3</sub>%；步驟③化成帶分數：50 ÷ 3 = 16 餘 2，所以是 <strong class="correct-hl">16<sup>2</sup>/<sub>3</sub>%</strong>' },
  ],

/* ─── 比 ─── */
ratio: [
  { id:'rat1', text:'化簡比 36 : 48',
    opts:['2:3','3:4','4:5','6:8'], ans:1,
    expl:'第一步：求 H.C.F.(36,48) = 12<br>第二步：兩數同除 12：<br>36 ÷ 12 = 3，48 ÷ 12 = 4<br>結果：<strong class="correct-hl">3:4</strong>' },
  { id:'rat2', text:'甲 : 乙 = 4 : 7，甲 = 28，乙 = ?',
    opts:['35','42','49','56'], ans:2,
    expl:'第一步：求「每份」的值：28 ÷ 4 = 7<br>第二步：乙 = 7 份 × 7 = <strong class="correct-hl">49</strong>' },
  { id:'rat3', text:'按 2:3 的比把 90 分成兩份，較小的一份是？',
    opts:['36','38','40','45'], ans:0,
    expl:'第一步：共 2 + 3 = 5 份<br>第二步：每份 = 90 ÷ 5 = 18<br>第三步：較小的一份（2 份）= 2 × 18 = <strong class="correct-hl">36</strong>' },
  { id:'rat4', text:'3 : 5 = 12 : □',
    opts:['15','18','20','25'], ans:2,
    expl:'第一步：求左邊放大了多少倍：12 ÷ 3 = 4<br>第二步：右邊同樣放大 4 倍：<br>□ = 5 × 4 = <strong class="correct-hl">20</strong>' },
  { id:'rat5', text:'甲:乙:丙 = 2:3:4，三者之和為 72，求甲',
    opts:['12','14','16','18'], ans:2,
    expl:'第一步：共 2 + 3 + 4 = 9 份<br>第二步：每份 = 72 ÷ 9 = 8<br>第三步：甲 = 2 份 × 8 = <strong class="correct-hl">16</strong>' },
  { id:'rat6', text:'地圖比例尺 1:500，圖上 3 cm 代表實際多少米？',
    opts:['15 m','150 m','1500 m','15000 m'], ans:0,
    expl:'第一步：實際距離 = 圖上距離 × 500：<br>3 × 500 = 1500 cm<br>第二步：cm 轉做 m（÷100）：<br>1500 cm = <strong class="correct-hl">15 m</strong>' },
  { id:'rat7', text:'全班 <sup>3</sup>/<sub>5</sub> 是女生，男生:女生 = ?',
    opts:['2:3','3:2','3:5','2:5'], ans:0,
    expl:'第一步：女生佔 <sup>3</sup>/<sub>5</sub>，男生佔全班的餘下部分：<br>1 − <sup>3</sup>/<sub>5</sub> = <sup>2</sup>/<sub>5</sub><br>第二步：男:女 = <sup>2</sup>/<sub>5</sub> : <sup>3</sup>/<sub>5</sub> = <strong class="correct-hl">2:3</strong>' },
  { id:'rat8', text:'紅珠:藍珠 = 5:3，共有 120 粒珠，藍珠有多少粒？',
    opts:['40','45','48','50'], ans:1,
    expl:'第一步：共 5 + 3 = 8 份<br>第二步：每份 = 120 ÷ 8 = 15<br>第三步：藍珠 = 3 份 × 15 = <strong class="correct-hl">45</strong>' },
  { id:'rat9', text:'化簡比 <sup>3</sup>/<sub>4</sub> : <sup>2</sup>/<sub>3</sub>',
    opts:['9:8','8:9','3:2','2:3'], ans:0,
    expl:'第一步：求兩個分母 4 和 3 的公分母：12<br>第二步：兩邊同乘 12，化走分數：<br><sup>3</sup>/<sub>4</sub> × 12 = 9，<sup>2</sup>/<sub>3</sub> × 12 = 8<br>結果：<strong class="correct-hl">9:8</strong>' },
  { id:'rat10', text:'甲:乙:丙 = 3:4:5，三者之和 360，求丙',
    opts:['90','100','120','150'], ans:3,
    expl:'第一步：共 3 + 4 + 5 = 12 份<br>第二步：每份 = 360 ÷ 12 = 30<br>第三步：丙 = 5 份 × 30 = <strong class="correct-hl">150</strong>' },
  { id:'rat11', text:'地圖比例 1:25000，實地 5 km 在地圖上是多少 cm？',
    opts:['10 cm','15 cm','20 cm','25 cm'], ans:2,
    expl:'第一步：統一單位，把 5 km 轉做 cm：<br>5 km = 500000 cm<br>第二步：圖上距離 = 實際距離 ÷ 25000：<br>500000 ÷ 25000 = <strong class="correct-hl">20 cm</strong>' },
  { id:'rat12', text:'8 個工人 5 天完成工程，12 個工人需幾天？',
    opts:['3 天','3<sup>1</sup>/<sub>3</sub> 天','4 天','4<sup>1</sup>/<sub>3</sub> 天'], ans:1,
    expl:'第一步：求總工作量（人 × 天）：<br>8 × 5 = 40 人天<br>第二步：12 人所需天數 = 總工作量 ÷ 人數：<br>40 ÷ 12 = <strong class="correct-hl">3<sup>1</sup>/<sub>3</sub></strong> 天' },
  { id:'rat13', text:'三角形三個角之比是 1:2:3，最大角是多少度？',
    opts:['60°','70°','80°','90°'], ans:3,
    expl:'第一步：三角形內角和是 180°，共 1+2+3 = 6 份<br>第二步：每份 = 180° ÷ 6 = 30°<br>第三步：最大角 = 3 份 × 30° = <strong class="correct-hl">90°</strong>' },
  { id:'rat14', text:'紅藍球比 3:7，共 200 個，藍球有多少？',
    opts:['50','60','120','140'], ans:3,
    expl:'第一步：共 3 + 7 = 10 份<br>第二步：每份 = 200 ÷ 10 = 20<br>第三步：藍球 = 7 份 × 20 = <strong class="correct-hl">140</strong> 個' },
  { id:'rat15', text:'甲:乙 = 2:5，乙:丙 = 3:4，甲:乙:丙 = ?',
    opts:['6:15:20','2:5:4','6:10:20','2:3:4'], ans:0,
    expl:'第一步：要令兩個比中「乙」的數值相同，求 5 和 3 的公倍數：15<br>第二步：甲:乙 = 2:5，兩邊乘 3 → 6:15；乙:丙 = 3:4，兩邊乘 5 → 15:20<br>第三步：合併（乙都是 15）：甲:乙:丙 = <strong class="correct-hl">6:15:20</strong>' },
  { id:'rat16', text:'甲的儲蓄是乙的 <sup>5</sup>/<sub>3</sub> 倍，甲:乙 = ?',
    opts:['3:5','5:3','1:5','5:1'], ans:1,
    expl:'第一步：「甲是乙的 <sup>5</sup>/<sub>3</sub> 倍」寫成算式：<br>甲 = <sup>5</sup>/<sub>3</sub> × 乙<br>第二步：即甲:乙 = 5:3，寫成比就是 <strong class="correct-hl">5:3</strong>' },
],

/* ─── 代數 ─── */
algebra: [
  { id:'alg1', text:'解方程：3x + 5 = 23',
    opts:['x = 5','x = 6','x = 7','x = 8'], ans:1,
    expl:'第一步：將 5 移到右邊（兩邊減 5）：<br>3x = 23 − 5 = 18<br>第二步：兩邊除以 3：<br>x = 18 ÷ 3 = <strong class="correct-hl">6</strong>' },
  { id:'alg2', text:'解方程：4y − 7 = 13',
    opts:['y = 4','y = 5','y = 6','y = 7'], ans:1,
    expl:'第一步：將 −7 移到右邊（兩邊加 7）：<br>4y = 13 + 7 = 20<br>第二步：兩邊除以 4：<br>y = 20 ÷ 4 = <strong class="correct-hl">5</strong>' },
  { id:'alg3', text:'解方程：2(3a − 1) = 16',
    opts:['a = 2','a = 3','a = 4','a = 5'], ans:1,
    expl:'第一步：兩邊先除以 2，脫去括號：<br>3a − 1 = 16 ÷ 2 = 8<br>第二步：將 −1 移到右邊（兩邊加 1）：<br>3a = 8 + 1 = 9<br>第三步：兩邊除以 3：<br>a = 9 ÷ 3 = <strong class="correct-hl">3</strong>' },
  { id:'alg4', text:'解方程：x ÷ 5 + 3 = 7',
    opts:['x = 15','x = 20','x = 25','x = 40'], ans:1,
    expl:'第一步：將 3 移到右邊（兩邊減 3）：<br>x ÷ 5 = 7 − 3 = 4<br>第二步：兩邊乘 5：<br>x = 4 × 5 = <strong class="correct-hl">20</strong>' },
  { id:'alg5', text:'解方程：5m − 3 = 2m + 9',
    opts:['m = 3','m = 4','m = 5','m = 6'], ans:1,
    expl:'第一步：將 m 項移到左邊，數字移到右邊：<br>5m − 2m = 9 + 3<br>第二步：合併同類項：<br>3m = 12<br>第三步：兩邊除以 3：<br>m = 12 ÷ 3 = <strong class="correct-hl">4</strong>' },
  { id:'alg6', text:'a = 4，b = 2，求 3a − 2b²',
    opts:['2','4','6','8'], ans:1,
    expl:'第一步：代入 a = 4：3a = 3 × 4 = 12<br>第二步：代入 b = 2：b² = 2² = 4，所以 2b² = 2 × 4 = 8<br>第三步：相減：<br>3a − 2b² = 12 − 8 = <strong class="correct-hl">4</strong>' },
  { id:'alg7', text:'化簡：5x − 3y + 2x + 7y',
    opts:['7x + 4y','7x − 4y','3x + 10y','7x + 10y'], ans:0,
    expl:'第一步：將含 x 的項合併：<br>5x + 2x = 7x<br>第二步：將含 y 的項合併：<br>−3y + 7y = 4y<br>結果：<strong class="correct-hl">7x + 4y</strong>' },
  { id:'alg8', text:'解方程：4(x + 2) = 3x + 11',
    opts:['x = 2','x = 3','x = 4','x = 5'], ans:1,
    expl:'第一步：展開左邊括號：<br>4x + 8 = 3x + 11<br>第二步：將 x 項移到左邊，數字移到右邊：<br>4x − 3x = 11 − 8<br>結果：x = <strong class="correct-hl">3</strong>' },
  { id:'alg9', text:'解方程：2n + 7 = n + 15',
    opts:['n = 6','n = 7','n = 8','n = 9'], ans:2,
    expl:'第一步：將 n 項移到左邊，數字移到右邊：<br>2n − n = 15 − 7<br>結果：n = <strong class="correct-hl">8</strong>' },
  { id:'alg10', text:'某數 n 滿足 3n − 5 = 2n + 4，n = ?',
    opts:['7','8','9','10'], ans:2,
    expl:'第一步：將 n 項移到左邊，數字移到右邊：<br>3n − 2n = 4 + 5<br>第二步：左邊 3n − 2n 合併為 n，右邊 4 + 5 = 9：<br>n = <strong class="correct-hl">9</strong>' },
  { id:'alg11', text:'如果 2x + y = 10，x = 3，求 y',
    opts:['3','4','5','6'], ans:1,
    expl:'第一步：代入 x = 3：<br>2 × 3 + y = 10<br>即 6 + y = 10<br>第二步：將 6 移到右邊（兩邊減 6）：<br>y = 10 − 6 = <strong class="correct-hl">4</strong>' },
  { id:'alg12', text:'解方程：<sup>x</sup>/<sub>3</sub> + 4 = 7',
    opts:['x = 6','x = 9','x = 11','x = 15'], ans:1,
    expl:'第一步：將 4 移到右邊（兩邊減 4）：<br><sup>x</sup>/<sub>3</sub> = 7 − 4 = 3<br>第二步：兩邊乘 3：<br>x = 3 × 3 = <strong class="correct-hl">9</strong>' },
  { id:'alg13', text:'化簡：4(2x − 3) − 2(x + 5)',
    opts:['6x − 22','6x − 2','8x − 22','8x − 2'], ans:0,
    expl:'第一步：展開兩個括號：<br>4(2x − 3) = 8x − 12<br>2(x + 5) = 2x + 10<br>第二步：相減：<br>8x − 12 − 2x − 10<br>第三步：合併同類項：<br>(8x − 2x) + (−12 − 10) = <strong class="correct-hl">6x − 22</strong>' },
  { id:'alg14', text:'解方程：3(x + 4) = 2(x + 9)',
    opts:['x = 4','x = 6','x = 8','x = 10'], ans:1,
    expl:'第一步：展開兩邊括號：<br>3x + 12 = 2x + 18<br>第二步：將 x 項移到左邊，數字移到右邊：<br>3x − 2x = 18 − 12<br>結果：x = <strong class="correct-hl">6</strong>' },
  { id:'alg15', text:'設 y = 3x − 5，x = 4，y = ?',
    opts:['5','6','7','8'], ans:2,
    expl:'第一步：代入 x = 4：<br>y = 3 × 4 − 5<br>第二步：先乘後減：<br>y = 12 − 5 = <strong class="correct-hl">7</strong>' },
  { id:'alg16', text:'解方程：11 − 2x = 5',
    opts:['x = 3','x = 4','x = 6','x = 8'], ans:0,
    expl:'第一步：兩邊加 2x：<br>11 = 5 + 2x<br>第二步：兩邊減 5：<br>2x = 11 − 5 = 6<br>第三步：兩邊除以 2：<br>x = 6 ÷ 2 = <strong class="correct-hl">3</strong>' },
  { id:'alg17', text:'a = 5，b = 2，a² − 3b = ?',
    opts:['19','22','25','31'], ans:0,
    expl:'第一步：代入 a = 5：a² = 5 × 5 = 25<br>第二步：代入 b = 2：3b = 3 × 2 = 6<br>第三步：相減：<br>a² − 3b = 25 − 6 = <strong class="correct-hl">19</strong>' },
  { id:'alg18', text:'一個數比它的 3 倍少 10，這個數是？',
    opts:['4','5','6','7'], ans:1,
    expl:'第一步：設這個數為 x，「它的 3 倍」是 3x，「比 3x 少 10」即 3x − 10：<br>方程：x = 3x − 10<br>第二步：將 x 項移到右邊（兩邊減 x）：<br>0 = 3x − x − 10 = 2x − 10<br>即 2x = 10<br>第三步：兩邊除以 2：<br>x = <strong class="correct-hl">5</strong>' },
  { id:'alg19', text:'解方程：<sup>2x</sup>/<sub>3</sub> = 8',
    opts:['x = 10','x = 12','x = 14','x = 16'], ans:1,
    expl:'第一步：兩邊乘 3：<br>2x = 8 × 3 = 24<br>第二步：兩邊除以 2：<br>x = 24 ÷ 2 = <strong class="correct-hl">12</strong>' },
],

/* ─── 圖形 ─── */
shape: [
  { id:'shp1', text:'圓形面積，半徑 = 5 cm（π ≈ 3.14）',
    opts:['31.4 cm²','62.8 cm²','78.5 cm²','157 cm²'], ans:2,
    expl:'第一步：套用公式 面積 = π × r²<br>第二步：r² = 5² = 25<br>第三步：3.14 × 25 = <strong class="correct-hl">78.5 cm²</strong>' },
  { id:'shp2', text:'三角形面積：底 12 cm，高 8 cm',
    opts:['24 cm²','40 cm²','48 cm²','96 cm²'], ans:2,
    expl:'第一步：套用公式 面積 = <sup>1</sup>/<sub>2</sub> × 底 × 高<br>第二步：<sup>1</sup>/<sub>2</sub> × 12 × 8 = <strong class="correct-hl">48 cm²</strong>' },
  { id:'shp3', text:'正立方體邊長 6 cm，體積是？',
    opts:['36 cm³','108 cm³','216 cm³','432 cm³'], ans:2,
    expl:'第一步：套用公式 體積 = 邊長³<br>第二步：6 × 6 × 6 = <strong class="correct-hl">216 cm³</strong>' },
  { id:'shp4', text:'圓形周長，直徑 = 14 cm（π ≈ <sup>22</sup>/<sub>7</sub>）',
    opts:['22 cm','44 cm','154 cm','616 cm'], ans:1,
    expl:'第一步：套用公式 周長 = π × 直徑<br>第二步：<sup>22</sup>/<sub>7</sub> × 14 = <strong class="correct-hl">44 cm</strong>' },
  { id:'shp5', text:'梯形面積：兩平行邊 8 cm 和 12 cm，高 5 cm',
    opts:['40 cm²','50 cm²','60 cm²','100 cm²'], ans:1,
    expl:'第一步：套用公式 面積 = <sup>1</sup>/<sub>2</sub> × (上底+下底) × 高<br>第二步：<sup>1</sup>/<sub>2</sub> × (8+12) × 5 = <sup>1</sup>/<sub>2</sub> × 20 × 5 = <strong class="correct-hl">50 cm²</strong>' },
  { id:'shp6', text:'長方體：長 8 cm，寬 5 cm，高 4 cm，體積是？',
    opts:['120 cm³','140 cm³','160 cm³','200 cm³'], ans:2,
    expl:'第一步：套用公式 體積 = 長 × 寬 × 高<br>第二步：8 × 5 × 4 = <strong class="correct-hl">160 cm³</strong>' },
  { id:'shp7', text:'正方形周長 = 36 cm，面積是？',
    opts:['64 cm²','81 cm²','100 cm²','144 cm²'], ans:1,
    expl:'第一步：求邊長：36 ÷ 4 = 9 cm<br>第二步：面積 = 邊長² = 9² = <strong class="correct-hl">81 cm²</strong>' },
  { id:'shp8', text:'圓柱體：底面半徑 3 cm，高 10 cm，體積（π ≈ 3.14）？',
    opts:['94.2 cm³','188.4 cm³','282.6 cm³','314 cm³'], ans:2,
    expl:'第一步：套用公式 體積 = π × r² × h<br>第二步：r² = 3² = 9<br>第三步：3.14 × 9 × 10 = <strong class="correct-hl">282.6 cm³</strong>' },
  { id:'shp9', text:'一個三角形面積為 60 cm²，底為 12 cm，高是？',
    opts:['5 cm','8 cm','10 cm','12 cm'], ans:2,
    expl:'第一步：代入公式 面積 = <sup>1</sup>/<sub>2</sub> × 底 × 高：<br><sup>1</sup>/<sub>2</sub> × 12 × h = 60，即 6h = 60<br>第二步：兩邊除以 6：<br>h = <strong class="correct-hl">10 cm</strong>' },
  { id:'shp10', text:'圓形面積 ≈ 78.5 cm²（π ≈ 3.14），直徑是？',
    opts:['5 cm','8 cm','10 cm','12 cm'], ans:2,
    expl:'第一步：由面積公式反推 r²：<br>r² = 78.5 ÷ 3.14 = 25<br>第二步：開方求 r：r = 5 cm<br>第三步：直徑 = 2 × r = <strong class="correct-hl">10 cm</strong>' },
  { id:'shp11', text:'環形面積：外圓半徑 5 cm，內圓半徑 3 cm（π ≈ 3.14）',
    opts:['25.12 cm²','37.68 cm²','50.24 cm²','62.8 cm²'], ans:2,
    expl:'第一步：環形面積 = 外圓面積 − 內圓面積 = π × (R² − r²)<br>第二步：R² − r² = 5² − 3² = 25 − 9 = 16<br>第三步：3.14 × 16 = <strong class="correct-hl">50.24 cm²</strong>' },
  { id:'shp12', text:'平行四邊形：底 15 cm，高 8 cm，面積是？',
    opts:['90 cm²','100 cm²','110 cm²','120 cm²'], ans:3,
    expl:'第一步：套用公式 面積 = 底 × 高<br>第二步：15 × 8 = <strong class="correct-hl">120 cm²</strong>' },
  { id:'shp13', text:'長方體：長 10 cm，寬 6 cm，高 4 cm，表面積是？',
    opts:['188 cm²','228 cm²','248 cm²','308 cm²'], ans:2,
    expl:'第一步：套用公式 表面積 = 2(長×寬 + 長×高 + 寬×高)<br>第二步：長×寬=60，長×高=40，寬×高=24，相加=124<br>第三步：2 × 124 = <strong class="correct-hl">248 cm²</strong>' },
  { id:'shp14', text:'圓形周長 44 cm（π ≈ <sup>22</sup>/<sub>7</sub>），面積是？',
    opts:['100 cm²','121 cm²','144 cm²','154 cm²'], ans:3,
    expl:'第一步：由周長公式反推半徑：<br>44 = 2 × <sup>22</sup>/<sub>7</sub> × r，r = 44 ÷ (2 × <sup>22</sup>/<sub>7</sub>) = 7 cm<br>第二步：面積 = <sup>22</sup>/<sub>7</sub> × r² = <sup>22</sup>/<sub>7</sub> × 49 = <strong class="correct-hl">154 cm²</strong>' },
  { id:'shp15', text:'L 形：大長方形 10×8 cm，缺去右下角 3×4 cm，面積是？',
    opts:['56 cm²','68 cm²','72 cm²','80 cm²'], ans:1,
    expl:'第一步：先計算大長方形面積：<br>10 × 8 = 80 cm²<br>第二步：減去缺角的面積：<br>3 × 4 = 12 cm²<br>第三步：80 − 12 = <strong class="correct-hl">68 cm²</strong>' },
  { id:'shp16', text:'菱形兩條對角線 12 cm 和 8 cm，面積是？',
    opts:['40 cm²','48 cm²','56 cm²','96 cm²'], ans:1,
    expl:'第一步：套用公式 面積 = <sup>1</sup>/<sub>2</sub> × 對角線₁ × 對角線₂<br>第二步：<sup>1</sup>/<sub>2</sub> × 12 × 8 = <strong class="correct-hl">48 cm²</strong>' },
  { id:'shp17', text:'等腰三角形周長 32 cm，兩腰各長 10 cm，底邊上的高是 8 cm，面積是？',
    opts:['36 cm²','48 cm²','54 cm²','72 cm²'], ans:1,
    expl:'第一步：求底邊（等腰三角形兩腰相等）：<br>32 − 10 × 2 = 12 cm<br>第二步：面積 = <sup>1</sup>/<sub>2</sub> × 底 × 高：<br><sup>1</sup>/<sub>2</sub> × 12 × 8 = <strong class="correct-hl">48 cm²</strong>' },
  { id:'shp18', text:'圓柱底面直徑 6 cm，高 10 cm，體積（π ≈ 3.14）是？',
    opts:['188.4 cm³','282.6 cm³','314 cm³','565.2 cm³'], ans:1,
    expl:'第一步：求半徑：6 ÷ 2 = 3 cm<br>第二步：套用公式 體積 = π × r² × h：<br>3.14 × 9 × 10 = <strong class="correct-hl">282.6 cm³</strong>' },
],

/* ─── 速率 ─── */
speed: [
  { id:'spd1', text:'速率 = 80 km/h，時間 = 2.5 小時，路程 = ?',
    opts:['160 km','180 km','200 km','240 km'], ans:2,
    expl:'第一步：套用公式 路程 = 速率 × 時間<br>第二步：80 × 2.5 = <strong class="correct-hl">200 km</strong>' },
  { id:'spd2', text:'路程 = 300 km，時間 = 4 小時，平均速率 = ?',
    opts:['65 km/h','70 km/h','75 km/h','80 km/h'], ans:2,
    expl:'第一步：套用公式 速率 = 路程 ÷ 時間<br>第二步：300 ÷ 4 = <strong class="correct-hl">75 km/h</strong>' },
  { id:'spd3', text:'路程 = 150 km，速率 = 60 km/h，時間 = ?',
    opts:['2 小時','2.5 小時','3 小時','3.5 小時'], ans:1,
    expl:'第一步：套用公式 時間 = 路程 ÷ 速率<br>第二步：150 ÷ 60 = <strong class="correct-hl">2.5 小時</strong>' },
  { id:'spd4', text:'火車 240 km，用 1.5 小時，平均速率 = ?',
    opts:['120 km/h','140 km/h','160 km/h','180 km/h'], ans:2,
    expl:'第一步：套用公式 速率 = 路程 ÷ 時間<br>第二步：240 ÷ 1.5 = <strong class="correct-hl">160 km/h</strong>' },
  { id:'spd5', text:'Peter 以 4.5 km/h 步行，行了 45 分鐘，共行了幾公里？',
    opts:['2.75 km','3 km','3.375 km','3.5 km'], ans:2,
    expl:'第一步：統一單位，將 45 分鐘轉做小時：<br>45 ÷ 60 = 0.75 小時<br>第二步：路程 = 速率 × 時間：<br>4.5 × 0.75 = <strong class="correct-hl">3.375 km</strong>' },
  { id:'spd6', text:'某人 90 分鐘走了 6 km，他的速率是？',
    opts:['3 km/h','4 km/h','5 km/h','6 km/h'], ans:1,
    expl:'第一步：將 90 分鐘轉做小時：<br>90 ÷ 60 = 1.5 小時<br>第二步：速率 = 路程 ÷ 時間：<br>6 ÷ 1.5 = <strong class="correct-hl">4 km/h</strong>' },
  { id:'spd7', text:'汽車以 90 km/h 行駛，到達目的地需要 3 小時，路程是？',
    opts:['240 km','270 km','300 km','360 km'], ans:1,
    expl:'第一步：套用公式 路程 = 速率 × 時間<br>第二步：90 × 3 = <strong class="correct-hl">270 km</strong>' },
  { id:'spd8', text:'小明和小華同時從同一地點出發，方向相反，速率分別為 50 km/h 和 70 km/h，2 小時後相距多遠？',
    opts:['120 km','200 km','240 km','280 km'], ans:2,
    expl:'第一步：兩人方向相反，相距的增加速率 = 兩速相加：<br>50 + 70 = 120 km/h<br>第二步：相距 = 合速 × 時間：<br>120 × 2 = <strong class="correct-hl">240 km</strong>' },
  { id:'spd9', text:'小明步行 10 km 用 2 小時，再跑步 5 km 用 0.5 小時，全程平均速率是？',
    opts:['5 km/h','6 km/h','7 km/h','8 km/h'], ans:1,
    expl:'第一步：求總路程：<br>10 + 5 = 15 km<br>第二步：求總時間：<br>2 + 0.5 = 2.5 小時<br>第三步：平均速率 = 總路程 ÷ 總時間：<br>15 ÷ 2.5 = <strong class="correct-hl">6 km/h</strong>' },
  { id:'spd10', text:'兩地相距 300 km，兩車同時相向出發，速率 70 和 80 km/h，幾小時後相遇？',
    opts:['2 小時','2.5 小時','3 小時','3.5 小時'], ans:0,
    expl:'第一步：相向而行，合速 = 兩速相加：<br>70 + 80 = 150 km/h<br>第二步：相遇時間 = 總距離 ÷ 合速：<br>300 ÷ 150 = <strong class="correct-hl">2 小時</strong>' },
  { id:'spd11', text:'汽車以 60 km/h 行 2 小時，再以 90 km/h 行 1 小時，全程平均速率是？',
    opts:['70 km/h','72 km/h','75 km/h','80 km/h'], ans:0,
    expl:'第一步：求各段路程：<br>60 × 2 = 120 km，90 × 1 = 90 km，總路程 = 120 + 90 = 210 km<br>第二步：總時間 = 2 + 1 = 3 小時<br>第三步：平均速率 = 總路程 ÷ 總時間：<br>210 ÷ 3 = <strong class="correct-hl">70 km/h</strong>' },
  { id:'spd12', text:'往返各 60 km，去程 40 km/h，回程 60 km/h，全程平均速率是？',
    opts:['48 km/h','50 km/h','52 km/h','54 km/h'], ans:0,
    expl:'第一步：求各段時間：<br>去程 = 60 ÷ 40 = 1.5 h，回程 = 60 ÷ 60 = 1 h<br>第二步：總路程 = 60 + 60 = 120 km，總時間 = 1.5 + 1 = 2.5 h<br>第三步：平均速率 = 120 ÷ 2.5 = <strong class="correct-hl">48 km/h</strong>' },
  { id:'spd13', text:'火車長 200 m，以 72 km/h 通過 1.3 km 隧道，需多少秒？',
    opts:['60 秒','75 秒','80 秒','90 秒'], ans:1,
    expl:'第一步：將速率轉做 m/s：<br>72 km/h = 72×1000÷3600 = 20 m/s<br>第二步：火車完全穿過隧道要走的總距離 = 隧道長 + 車身長：<br>1300 + 200 = 1500 m<br>第三步：時間 = 距離 ÷ 速率：<br>1500 ÷ 20 = <strong class="correct-hl">75 秒</strong>' },
  { id:'spd14', text:'甲速 50 km/h 先走，2 小時後乙以 70 km/h 追趕，乙需幾小時追上？',
    opts:['4 小時','5 小時','6 小時','7 小時'], ans:1,
    expl:'第一步：甲已先走的距離：<br>50 × 2 = 100 km<br>第二步：追及速度差：<br>70 − 50 = 20 km/h<br>第三步：追上時間 = 距離差 ÷ 速度差：<br>100 ÷ 20 = <strong class="correct-hl">5 小時</strong>' },
  { id:'spd15', text:'AB 相距 280 km，甲速 80 由 A 出發，乙速 60 由 B 出發，同時相向，幾小時後相距只剩 70 km？',
    opts:['1.5 小時','2 小時','2.5 小時','3 小時'], ans:0,
    expl:'第一步：需要縮短的距離 = 總距離 − 剩餘距離：<br>280 − 70 = 210 km<br>第二步：合速 = 80 + 60 = 140 km/h<br>第三步：時間 = 210 ÷ 140 = <strong class="correct-hl">1.5 小時</strong>' },
  { id:'spd16', text:'某人 30 分鐘走了 4 km，速率是多少 km/h？',
    opts:['6','7','8','9'], ans:2,
    expl:'第一步：將 30 分鐘轉做小時：<br>30 ÷ 60 = 0.5 h<br>第二步：速率 = 路程 ÷ 時間：<br>4 ÷ 0.5 = <strong class="correct-hl">8</strong> km/h' },
],

/* ─── 文字題 ─── */
word: [
  { id:'wrd1',
    context: '小明有 360 粒糖，他送出了 <sup>1</sup>/<sub>4</sub>，然後又用掉了 30 粒。',
    text: '小明最後剩下多少粒糖？',
    opts:['220','230','240','250'], ans:2,
    expl:'第一步：求送出的數量：<br>360 × <sup>1</sup>/<sub>4</sub> = 90 粒<br>第二步：剩下 = 總數 − 送出 − 用掉：<br>360 − 90 − 30 = <strong class="correct-hl">240</strong> 粒' },
  { id:'wrd2',
    context: '一個盒子裏有 48 粒紅色和藍色珠，紅:藍 = 5:3。',
    text: '紅色珠有多少粒？',
    opts:['18','24','30','36'], ans:2,
    expl:'第一步：共 5 + 3 = 8 份<br>第二步：每份 = 48 ÷ 8 = 6<br>第三步：紅色 = 5 份 × 6 = <strong class="correct-hl">30</strong> 粒' },
  { id:'wrd3',
    context: '一個水箱 <sup>3</sup>/<sub>4</sub> 滿時裝有 540 公升水。',
    text: '要把水箱裝滿，還需加多少公升水？',
    opts:['135 公升','180 公升','270 公升','360 公升'], ans:1,
    expl:'第一步：求水箱全滿的容量：<br>540 ÷ <sup>3</sup>/<sub>4</sub> = 540 × <sup>4</sup>/<sub>3</sub> = 720 公升<br>第二步：還需 = 全滿 − 現有：<br>720 − 540 = <strong class="correct-hl">180 公升</strong>' },
  { id:'wrd4',
    context: '一本書原價 $y，打八折後售 $48。',
    text: '原價 y 是多少？',
    opts:['$54','$56','$60','$64'], ans:2,
    expl:'第一步：八折即原價的 80%：<br>0.8y = 48<br>第二步：兩邊除以 0.8：<br>y = 48 ÷ 0.8 = <strong class="correct-hl">$60</strong>' },
  { id:'wrd5',
    context: '長方形農田，長 80 m，寬 60 m，要用圍欄圍住四邊。',
    text: '圍欄每米 $5，共需多少費用？',
    opts:['$1200','$1400','$1600','$1800'], ans:1,
    expl:'第一步：求周界：<br>(80 + 60) × 2 = 280 m<br>第二步：費用 = 周界 × 每米價錢：<br>280 × 5 = <strong class="correct-hl">$1400</strong>' },
  { id:'wrd6',
    context: '全班 108 人，男:女 = 5:4。',
    text: '男生比女生多多少人？',
    opts:['10','12','14','16'], ans:1,
    expl:'第一步：共 5 + 4 = 9 份，每份 = 108 ÷ 9 = 12<br>第二步：男生 = 5 × 12 = 60，女生 = 4 × 12 = 48<br>第三步：相差 = 60 − 48 = <strong class="correct-hl">12</strong> 人' },
  { id:'wrd7',
    context: 'HINSON 用 <sup>2</sup>/<sub>5</sub> 的零用錢買書，<sup>1</sup>/<sub>4</sub> 買食物，其餘買玩具。零用錢共 $200。',
    text: '買玩具用了多少錢？',
    opts:['$60','$70','$75','$80'], ans:1,
    expl:'第一步：求買書同買食物共佔的分數（通分為 20）：<br><sup>2</sup>/<sub>5</sub> = <sup>8</sup>/<sub>20</sub>，<sup>1</sup>/<sub>4</sub> = <sup>5</sup>/<sub>20</sub>，相加 = <sup>13</sup>/<sub>20</sub><br>第二步：買玩具佔的分數 = 1 − <sup>13</sup>/<sub>20</sub> = <sup>7</sup>/<sub>20</sub><br>第三步：買玩具金額 = $200 × <sup>7</sup>/<sub>20</sub> = <strong class="correct-hl">$70</strong>' },
  { id:'wrd8',
    context: '一節課有 66 名學生，其中男生人數是女生的 <sup>2</sup>/<sub>3</sub> 多 6 人。',
    text: '女生有多少人？',
    opts:['30','32','34','36'], ans:3,
    expl:'第一步：設女生為 x，男生 = <sup>2</sup>/<sub>3</sub>x + 6<br>第二步：全班方程：x + <sup>2</sup>/<sub>3</sub>x + 6 = 66<br>即 <sup>5</sup>/<sub>3</sub>x = 60<br>第三步：x = 60 ÷ <sup>5</sup>/<sub>3</sub> = 60 × <sup>3</sup>/<sub>5</sub> = <strong class="correct-hl">36</strong>' },
  { id:'wrd9',
    context: 'Hinson 以 $240 買了一款玩具，加價25%後出售。',
    text: '售價是多少？',
    opts:['$260','$280','$290','$300'], ans:3,
    expl:'第一步：加價 25% 後是成本的 125%：<br>售價 = $240 × 1.25<br>第二步：計算：= <strong class="correct-hl">$300</strong>' },
  { id:'wrd10',
    context: '學校共領取 108 張貼紙，按 3:4:5 分給三個年級。',
    text: '最多的一個年級得多少張？',
    opts:['27','36','45','54'], ans:2,
    expl:'第一步：共 3 + 4 + 5 = 12 份<br>第二步：每份 = 108 ÷ 12 = 9<br>第三步：最多的一份 = 5 份 × 9 = <strong class="correct-hl">45</strong> 張' },
  { id:'wrd11',
    context: '書店把一本書定價提高 25%，售 $75。',
    text: '原定價是多少？',
    opts:['$55','$60','$65','$70'], ans:1,
    expl:'第一步：設原定價為 x，提高 25% 後是 125%：<br>x × 1.25 = 75<br>第二步：兩邊除以 1.25：<br>x = 75 ÷ 1.25 = <strong class="correct-hl">$60</strong>' },
  { id:'wrd12',
    context: '學校遊覽共 180 名學生，男:女 = 7:5。',
    text: '男生比女生多多少人？',
    opts:['20','25','30','35'], ans:2,
    expl:'第一步：共 7 + 5 = 12 份，每份 = 180 ÷ 12 = 15<br>第二步：相差的份數 = 7 − 5 = 2 份<br>第三步：相差人數 = 2 × 15 = <strong class="correct-hl">30</strong> 人' },
  { id:'wrd13',
    context: '長方形魚缸，長 50 cm，寬 30 cm，水深 20 cm。',
    text: '再加入 3 升水（1升=1000 cm³），水深增加多少 cm？',
    opts:['1 cm','2 cm','3 cm','4 cm'], ans:1,
    expl:'第一步：求魚缸底面積：<br>50 × 30 = 1500 cm²<br>第二步：3 升水轉做 cm³：<br>3 × 1000 = 3000 cm³<br>第三步：水深增加 = 水的體積 ÷ 底面積：<br>3000 ÷ 1500 = <strong class="correct-hl">2 cm</strong>' },
  { id:'wrd14',
    context: '一項工程，甲獨做需 10 天，乙獨做需 15 天。',
    text: '兩人合做幾天完成？',
    opts:['5 天','6 天','7 天','8 天'], ans:1,
    expl:'第一步：求甲、乙每日各完成的工作量（效率）：<br>甲 = <sup>1</sup>/<sub>10</sub>，乙 = <sup>1</sup>/<sub>15</sub><br>第二步：合做效率（通分為 30）：<br><sup>3</sup>/<sub>30</sub> + <sup>2</sup>/<sub>30</sub> = <sup>5</sup>/<sub>30</sub> = <sup>1</sup>/<sub>6</sub><br>第三步：合做所需天數 = 1 ÷ <sup>1</sup>/<sub>6</sub> = <strong class="correct-hl">6 天</strong>' },
  { id:'wrd15',
    context: 'HINSON 用零用錢的 <sup>2</sup>/<sub>5</sub> 買文具後，剩下 $36。',
    text: 'HINSON 原有多少零用錢？',
    opts:['$54','$60','$72','$90'], ans:1,
    expl:'第一步：買文具後剩下的分數：<br>1 − <sup>2</sup>/<sub>5</sub> = <sup>3</sup>/<sub>5</sub><br>第二步：<sup>3</sup>/<sub>5</sub> 對應 $36，求全數：<br>36 ÷ <sup>3</sup>/<sub>5</sub> = 36 × <sup>5</sup>/<sub>3</sub> = <strong class="correct-hl">$60</strong>' },
  { id:'wrd16',
    context: '正方形和長方形面積相等，長方形長 18 cm，寬 8 cm。',
    text: '正方形的周長是多少？',
    opts:['36 cm','42 cm','48 cm','54 cm'], ans:2,
    expl:'第一步：求長方形面積：<br>18 × 8 = 144 cm²<br>第二步：正方形面積同樣是 144 cm²，求邊長（開方）：<br>邊長 = 12 cm<br>第三步：周長 = 4 × 12 = <strong class="correct-hl">48 cm</strong>' },
  { id:'wrd17',
    context: '水果店以 $12/kg 買入芒果，以 $15/kg 賣出。',
    text: '利潤率是多少？',
    opts:['20%','25%','30%','40%'], ans:1,
    expl:'第一步：求每公斤利潤：<br>15 − 12 = $3<br>第二步：利潤率 = 利潤 ÷ 成本 × 100%：<br>3 ÷ 12 × 100% = <strong class="correct-hl">25%</strong>' },
  { id:'wrd18',
    context: '甲乙兩地相距 240 km，小明從甲出發速率 60 km/h，小華從乙出發速率 40 km/h，同時相向而行。',
    text: '相遇時小明走了多少 km？',
    opts:['120 km','130 km','140 km','144 km'], ans:3,
    expl:'第一步：合速 = 兩速相加：<br>60 + 40 = 100 km/h<br>第二步：相遇時間 = 總距離 ÷ 合速：<br>240 ÷ 100 = 2.4 小時<br>第三步：小明的路程 = 速率 × 時間：<br>60 × 2.4 = <strong class="correct-hl">144 km</strong>' },
],

/* ─── 數據處理 ─── */
data: [
  { id:'dat1', text:'求以下數據的平均數：8, 12, 15, 9, 11',
    opts:['10','11','12','13'], ans:1,
    expl:'第一步：求總和：<br>8+12+15+9+11 = 55<br>第二步：平均數 = 總和 ÷ 個數：<br>55 ÷ 5 = <strong class="correct-hl">11</strong>' },
  { id:'dat2', text:'求以下數據的中位數：3, 7, 5, 9, 1',
    opts:['5','7','3','6'], ans:0,
    expl:'第一步：由小到大排序：<br>1, 3, 5, 7, 9<br>第二步：共 5 個數，中間（第 3 個）就是中位數：<strong class="correct-hl">5</strong>' },
  { id:'dat3', text:'求以下數據的眾數：4, 7, 4, 9, 4, 7, 4',
    opts:['4','7','9','14'], ans:0,
    expl:'第一步：數清楚每個數出現的次數：<br>4 出現 4 次，7 出現 2 次，9 出現 1 次<br>第二步：出現次數最多的就是眾數：<strong class="correct-hl">4</strong>' },
  { id:'dat4', text:'求以下數據的全距：23, 45, 12, 67, 8',
    opts:['55','59','63','67'], ans:1,
    expl:'第一步：找出最大值和最小值：<br>最大值 = 67，最小值 = 8<br>第二步：全距 = 最大值 − 最小值：<br>67 − 8 = <strong class="correct-hl">59</strong>' },
  { id:'dat5', text:'5 次測驗總分 420，平均分是？',
    opts:['82','83','84','85'], ans:2,
    expl:'第一步：套用公式 平均分 = 總分 ÷ 次數<br>第二步：420 ÷ 5 = <strong class="correct-hl">84</strong>' },
  { id:'dat6', text:'已知 5, 8, a, 6 的平均數是 7，求 a',
    opts:['7','8','9','10'], ans:2,
    expl:'第一步：代入平均數公式：<br>(5+8+a+6) ÷ 4 = 7<br>第二步：兩邊乘 4：<br>19 + a = 28<br>第三步：a = 28 − 19 = <strong class="correct-hl">9</strong>' },
  { id:'dat7', text:'求以下數據的中位數：4, 8, 12, 16',
    opts:['8','9','10','12'], ans:2,
    expl:'第一步：數據已由小到大排好：4, 8, 12, 16<br>第二步：共 4 個數（偶數個），中位數 = 中間兩個數的平均：<br>(8+12) ÷ 2 = <strong class="correct-hl">10</strong>' },
  { id:'dat8', text:'某組成績：60, 70, 80, 90, 100，平均分是？',
    opts:['78','80','82','84'], ans:1,
    expl:'第一步：求總和：<br>60+70+80+90+100 = 400<br>第二步：平均 = 400 ÷ 5 = <strong class="correct-hl">80</strong>' },
  { id:'dat9', text:'10名學生成績：70, 80, 60, 90, 75, 70, 65, 95, 70, 80，眾數是？',
    opts:['65','70','75','80'], ans:1,
    expl:'第一步：數清楚每個分數出現的次數：<br>70 出現 3 次，80 出現 2 次，其餘各出現 1 次<br>第二步：出現次數最多的是眾數：<strong class="correct-hl">70</strong>' },
  { id:'dat10', text:'5名學生平均分 78，加入第 6 名後平均變 80，第 6 名得多少分？',
    opts:['86','88','90','92'], ans:2,
    expl:'第一步：求原本 5 人的總分：<br>78 × 5 = 390<br>第二步：求加入後 6 人的總分：<br>80 × 6 = 480<br>第三步：第 6 名的分數 = 6 人總分 − 5 人總分：<br>480 − 390 = <strong class="correct-hl">90</strong>' },
  { id:'dat11', text:'求數據 15, 8, 23, 11, 19, 7 的中位數',
    opts:['11','13','15','19'], ans:1,
    expl:'第一步：由小到大排序：<br>7, 8, 11, 15, 19, 23<br>第二步：共 6 個數（偶數個），中位數 = 中間兩個數的平均：<br>(11+15) ÷ 2 = <strong class="correct-hl">13</strong>' },
  { id:'dat12', text:'男生 20 人平均 76 分，女生 10 人平均 82 分，全班平均是？',
    opts:['78','78.5','79','79.5'], ans:0,
    expl:'第一步：求男生總分：76 × 20 = 1520<br>第二步：求女生總分：82 × 10 = 820<br>第三步：全班平均 = 全班總分 ÷ 全班人數：<br>(1520+820) ÷ 30 = 2340 ÷ 30 = <strong class="correct-hl">78</strong>' },
  { id:'dat13', text:'圓形圖中，某份佔 72°，代表多少百分比？',
    opts:['15%','18%','20%','25%'], ans:2,
    expl:'第一步：整個圓形代表 360°，求該份佔的分數：<br>72 ÷ 360<br>第二步：化為百分比（乘 100%）：<br>72 ÷ 360 × 100% = <strong class="correct-hl">20%</strong>' },
  { id:'dat14', text:'以下哪組數據的平均數等於中位數？',
    opts:['1, 2, 3, 4, 5','1, 1, 2, 3, 8','2, 2, 3, 5, 8','1, 3, 3, 5, 8'], ans:0,
    expl:'第一步：計算選項 A 的平均數：<br>(1+2+3+4+5) ÷ 5 = 15 ÷ 5 = 3<br>第二步：計算選項 A 的中位數（已排好序，取中間）：3<br>第三步：兩者相等（3 = 3），所以答案是 <strong class="correct-hl">A</strong>' },
  { id:'dat15', text:'甲組資料全距 20，乙組全距 35，哪組資料較分散？',
    opts:['甲組','乙組','兩組一樣','無法比較'], ans:1,
    expl:'第一步：全距代表數據的分散程度，全距越大即越分散<br>第二步：比較兩組全距：35 > 20<br>所以 <strong class="correct-hl">乙組</strong>較分散' },
  { id:'dat16', text:'加入一個新數後，平均數不變，新數必須等於？',
    opts:['最大值','最小值','原來的平均數','中位數'], ans:2,
    expl:'第一步：如果新數等於原來的平均數，加入後總和同個數按比例一齊增加<br>第二步：平均數自然唔會改變，所以新數必須等於 <strong class="correct-hl">原來的平均數</strong>' },
],

/* ─── 呈分試挑戰（TSA 混合難題）─── */
tsa: [
  { id:'tsa1',
    context: '一個長方體水箱，長 50 cm，寬 30 cm，高 40 cm，現裝有 30 cm 深的水。',
    text: '水箱裏有多少升水？（1000 cm³ = 1 升）',
    opts:['40 升','45 升','50 升','60 升'], ans:1,
    expl:'第一步：求水的體積（用水深做「高」，而唔係水箱的高）：<br>50 × 30 × 30 = 45000 cm³<br>第二步：cm³ 轉做升（÷1000）：<br>45000 ÷ 1000 = <strong class="correct-hl">45 升</strong>' },
  { id:'tsa2',
    context: '某商店售出商品 A 和 B，A 每件 $24，B 每件 $36。某天共售出兩款各若干件，總收入 $288。若賣出 B 是 A 的 2 倍。',
    text: '賣出 A 多少件？',
    opts:['3','4','5','6'], ans:0,
    expl:'第一步：設 A 賣出 x 件，B 賣出 2x 件<br>第二步：列出總收入方程：<br>24x + 36(2x) = 288<br>第三步：化簡：24x + 72x = 96x = 288<br>第四步：兩邊除以 96：<br>x = 288 ÷ 96 = <strong class="correct-hl">3</strong>' },
  { id:'tsa3',
    context: '三角形 ABC，∠A = 50°，∠B = 70°。',
    text: '∠C 等於多少度？',
    opts:['50°','60°','70°','80°'], ans:1,
    expl:'第一步：套用三角形內角和 = 180°<br>第二步：∠C = 180° − ∠A − ∠B：<br>180° − 50° − 70° = <strong class="correct-hl">60°</strong>' },
  { id:'tsa4',
    text: '計算：1 + 2 + 3 + … + 50 = ?',
    opts:['1225','1250','1275','1300'], ans:2,
    expl:'第一步：呢個是連續整數 1 到 50 的等差級數<br>第二步：套用公式 總和 = (首項 + 末項) × 項數 ÷ 2：<br>(1 + 50) × 50 ÷ 2<br>第三步：計算：51 × 50 ÷ 2 = 2550 ÷ 2 = <strong class="correct-hl">1275</strong>' },
  { id:'tsa5',
    context: '一張長方形紙，長 20 cm，寬 15 cm，從四角各剪去一個 3 cm 的正方形後折成無蓋箱子。',
    text: '箱子的容積是多少 cm³？',
    opts:['294 cm³','378 cm³','504 cm³','756 cm³'], ans:1,
    expl:'第一步：剪走四角後摺起，箱底的長 = 20 − 2×3 = 14 cm，闊 = 15 − 2×3 = 9 cm<br>第二步：箱的高就是剪走的正方形邊長：3 cm<br>第三步：容積 = 底面積 × 高：<br>14 × 9 × 3 = <strong class="correct-hl">378 cm³</strong>' },
  { id:'tsa6',
    text: '若 3x − 2(x + 5) = 7，求 x',
    opts:['10','15','17','20'], ans:2,
    expl:'第一步：展開括號：<br>3x − 2x − 10 = 7<br>第二步：合併同類項：<br>x − 10 = 7<br>第三步：兩邊加 10：<br>x = 7 + 10 = <strong class="correct-hl">17</strong>' },
  { id:'tsa7',
    context: '甲乙同時從 A 城出發前往 B 城，甲速率 60 km/h，乙速率 45 km/h，AB 兩城相距 180 km。',
    text: '甲到達 B 城後，乙還需多少時間才能到達？',
    opts:['0.5 小時','1 小時','1.5 小時','2 小時'], ans:1,
    expl:'第一步：求甲到達 B 城所需時間：<br>180 ÷ 60 = 3 小時<br>第二步：呢 3 小時內乙行咗多遠：<br>45 × 3 = 135 km<br>第三步：乙仲欠的距離：<br>180 − 135 = 45 km<br>第四步：乙仲需的時間 = 45 ÷ 45 = <strong class="correct-hl">1 小時</strong>' },
  { id:'tsa8',
    context: '一個圓形草坪，直徑 14 m，外圍有 1 m 闊的小路。（π ≈ <sup>22</sup>/<sub>7</sub>）',
    text: '小路的面積是多少 m²？（取至十分位）',
    opts:['44.0 m²','47.1 m²','50.3 m²','52.4 m²'], ans:1,
    expl:'第一步：草坪半徑 = 14 ÷ 2 = 7 m，連小路的外圓半徑 = 7 + 1 = 8 m<br>第二步：外圓面積 = <sup>22</sup>/<sub>7</sub> × 8² = <sup>22</sup>/<sub>7</sub> × 64 ≈ 201.1 m²<br>第三步：草坪（內圓）面積 = <sup>22</sup>/<sub>7</sub> × 7² = 154 m²<br>第四步：小路面積 = 外圓 − 內圓 ≈ 201.1 − 154 = <strong class="correct-hl">47.1 m²</strong>' },
  { id:'tsa9',
    text: '一個數的 30% 加上 60 等於這個數的 <sup>3</sup>/<sub>5</sub>，求這個數',
    opts:['150','180','200','240'], ans:2,
    expl:'第一步：設該數為 x，列出方程：<br>0.3x + 60 = 0.6x<br>第二步：將 x 項移到一邊：<br>60 = 0.6x − 0.3x = 0.3x<br>第三步：兩邊除以 0.3：<br>x = 60 ÷ 0.3 = <strong class="correct-hl">200</strong>' },
  { id:'tsa10',
    context: '5 名學生測驗成績：72, 85, 68, 90, x，平均分為 80。',
    text: '求 x',
    opts:['83','85','87','89'], ans:1,
    expl:'第一步：代入平均數公式：<br>(72+85+68+90+x) ÷ 5 = 80<br>第二步：兩邊乘 5：<br>315 + x = 400<br>第三步：x = 400 − 315 = <strong class="correct-hl">85</strong>' },
],

/* ─── 混合速算特訓 ─── */
mental: [
  // ── 1. 11-19 平方 ──
  { id:'mn_sq11', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：11 × 11 = ?',
    ans:'121',
    expl:'技巧：(11+1)×10 + 1² = 12×10 + 1 = <strong class="correct-hl">121</strong>' },
  { id:'mn_sq12', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：12 × 12 = ?',
    ans:'144',
    expl:'技巧：(12+2)×10 + 2² = 14×10 + 4 = <strong class="correct-hl">144</strong>' },
  { id:'mn_sq13', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：13 × 13 = ?',
    ans:'169',
    expl:'技巧：(13+3)×10 + 3² = 16×10 + 9 = <strong class="correct-hl">169</strong>' },
  { id:'mn_sq14', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：14 × 14 = ?',
    ans:'196',
    expl:'技巧：(14+4)×10 + 4² = 18×10 + 16 = <strong class="correct-hl">196</strong>' },
  { id:'mn_sq15', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：15 × 15 = ?',
    ans:'225',
    expl:'技巧：(15+5)×10 + 5² = 20×10 + 25 = <strong class="correct-hl">225</strong>' },
  { id:'mn_sq16', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：16 × 16 = ?',
    ans:'256',
    expl:'技巧：(16+6)×10 + 6² = 22×10 + 36 = <strong class="correct-hl">256</strong>' },
  { id:'mn_sq17', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：17 × 17 = ?',
    ans:'289',
    expl:'技巧：(17+7)×10 + 7² = 24×10 + 49 = <strong class="correct-hl">289</strong>' },
  { id:'mn_sq18', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：18 × 18 = ?',
    ans:'324',
    expl:'技巧：(18+8)×10 + 8² = 26×10 + 64 = <strong class="correct-hl">324</strong>' },
  { id:'mn_sq19', sub:'sq', tag:'🔢 11-19 平方', type:'input',
    text:'速算：19 × 19 = ?',
    ans:'361',
    expl:'技巧：(19+9)×10 + 9² = 28×10 + 81 = <strong class="correct-hl">361</strong>' },

  // ── 2. 2位數進位加減 ──
  { id:'mn_add1', sub:'add', tag:'➕ 進位加法', type:'input',
    text:'速算：47 + 58 = ?', ans:'105',
    expl:'7+8=15（進位），4+5+1=10（再進位），= <strong class="correct-hl">105</strong>' },
  { id:'mn_add2', sub:'add', tag:'➕ 進位加法', type:'input',
    text:'速算：63 + 49 = ?', ans:'112',
    expl:'3+9=12（進位），6+4+1=11，= <strong class="correct-hl">112</strong>' },
  { id:'mn_add3', sub:'add', tag:'➕ 進位加法', type:'input',
    text:'速算：76 + 35 = ?', ans:'111',
    expl:'6+5=11（進位），7+3+1=11，= <strong class="correct-hl">111</strong>' },
  { id:'mn_add4', sub:'add', tag:'➕ 進位加法', type:'input',
    text:'速算：55 + 68 = ?', ans:'123',
    expl:'5+8=13（進位），5+6+1=12，= <strong class="correct-hl">123</strong>' },
  { id:'mn_add5', sub:'add', tag:'➕ 進位加法', type:'input',
    text:'速算：38 + 76 = ?', ans:'114',
    expl:'8+6=14（進位），3+7+1=11，= <strong class="correct-hl">114</strong>' },
  { id:'mn_add6', sub:'add', tag:'➕ 進位加法', type:'input',
    text:'速算：28 + 97 = ?', ans:'125',
    expl:'8+7=15（進位），2+9+1=12，= <strong class="correct-hl">125</strong>' },
  { id:'mn_sub1', sub:'add', tag:'➖ 借位減法', type:'input',
    text:'速算：82 − 47 = ?', ans:'35',
    expl:'2-7需借位，12-7=5；8-1-4=3，= <strong class="correct-hl">35</strong>' },
  { id:'mn_sub2', sub:'add', tag:'➖ 借位減法', type:'input',
    text:'速算：73 − 28 = ?', ans:'45',
    expl:'3-8借位，13-8=5；7-1-2=4，= <strong class="correct-hl">45</strong>' },
  { id:'mn_sub3', sub:'add', tag:'➖ 借位減法', type:'input',
    text:'速算：100 − 63 = ?', ans:'37',
    expl:'100-63：補數法，63需加 <strong class="correct-hl">37</strong> 才到100' },
  { id:'mn_sub4', sub:'add', tag:'➖ 借位減法', type:'input',
    text:'速算：125 − 78 = ?', ans:'47',
    expl:'125-78：5-8借位→15-8=7；2-1-7借位→12-1-7=4；= <strong class="correct-hl">47</strong>' },
  { id:'mn_sub5', sub:'add', tag:'➖ 借位減法', type:'input',
    text:'速算：150 − 93 = ?', ans:'57',
    expl:'150-93=57。技巧：150-100=50，再加 7（因為多減了 7），= <strong class="correct-hl">57</strong>' },

  // ── 3. 2位數 × 1位數 ──
  { id:'mn_mul1', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：47 × 8 = ?', ans:'376',
    expl:'40×8=320，7×8=56，320+56 = <strong class="correct-hl">376</strong>' },
  { id:'mn_mul2', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：63 × 7 = ?', ans:'441',
    expl:'60×7=420，3×7=21，420+21 = <strong class="correct-hl">441</strong>' },
  { id:'mn_mul3', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：85 × 6 = ?', ans:'510',
    expl:'80×6=480，5×6=30，480+30 = <strong class="correct-hl">510</strong>' },
  { id:'mn_mul4', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：24 × 9 = ?', ans:'216',
    expl:'25×9=225，再減9，225-9 = <strong class="correct-hl">216</strong>（湊整法）' },
  { id:'mn_mul5', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：78 × 4 = ?', ans:'312',
    expl:'80×4=320，再減 2×4=8，320-8 = <strong class="correct-hl">312</strong>' },
  { id:'mn_mul6', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：56 × 8 = ?', ans:'448',
    expl:'50×8=400，6×8=48，400+48 = <strong class="correct-hl">448</strong>' },
  { id:'mn_mul7', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：93 × 7 = ?', ans:'651',
    expl:'90×7=630，3×7=21，630+21 = <strong class="correct-hl">651</strong>' },
  { id:'mn_mul8', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：37 × 6 = ?', ans:'222',
    expl:'40×6=240，再減 3×6=18，240-18 = <strong class="correct-hl">222</strong>' },
  { id:'mn_mul9', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：64 × 9 = ?', ans:'576',
    expl:'64×10=640，再減 64，640-64 = <strong class="correct-hl">576</strong>' },
  { id:'mn_mul10', sub:'mul', tag:'✖️ 2位×1位', type:'input',
    text:'速算：48 × 7 = ?', ans:'336',
    expl:'50×7=350，再減 2×7=14，350-14 = <strong class="correct-hl">336</strong>' },

  // ── 4. 小數點移位 ──
  { id:'mn_dec1', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：3.6 × 10 = ?', ans:'36',
    expl:'乘10：小數點右移一位，3.6 → <strong class="correct-hl">36</strong>' },
  { id:'mn_dec2', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：4.7 ÷ 10 = ?', ans:'0.47',
    expl:'除10：小數點左移一位，4.7 → <strong class="correct-hl">0.47</strong>' },
  { id:'mn_dec3', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：0.48 × 100 = ?', ans:'48',
    expl:'乘100：小數點右移兩位，0.48 → <strong class="correct-hl">48</strong>' },
  { id:'mn_dec4', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：0.036 × 1000 = ?', ans:'36',
    expl:'乘1000：小數點右移三位，0.036 → <strong class="correct-hl">36</strong>' },
  { id:'mn_dec5', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：12.5 × 100 = ?', ans:'1250',
    expl:'乘100：小數點右移兩位，12.5 → <strong class="correct-hl">1250</strong>' },
  { id:'mn_dec6', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：7.8 ÷ 1000 = ?', ans:'0.0078',
    expl:'除1000：小數點左移三位，7.8 → <strong class="correct-hl">0.0078</strong>' },
  { id:'mn_dec7', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：250 ÷ 1000 = ?', ans:'0.25',
    expl:'除1000：小數點左移三位，250 → <strong class="correct-hl">0.25</strong>' },
  { id:'mn_dec8', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：3.14 × 100 = ?', ans:'314',
    expl:'乘100：小數點右移兩位，3.14 → <strong class="correct-hl">314</strong>' },
  { id:'mn_dec9', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：6.5 ÷ 100 = ?', ans:'0.065',
    expl:'除100：小數點左移兩位，6.5 → <strong class="correct-hl">0.065</strong>' },
  { id:'mn_dec10', sub:'dec', tag:'🔢 小數移位', type:'input',
    text:'速算：5.23 ÷ 100 = ?', ans:'0.0523',
    expl:'除100：小數點左移兩位，5.23 → <strong class="correct-hl">0.0523</strong>' },

  // ── 5. 強配對 ──
  { id:'mn_pair1', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：25 × 4 = ?', ans:'100',
    expl:'牢記：<strong class="correct-hl">25 × 4 = 100</strong>（黃金配對！）' },
  { id:'mn_pair2', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：125 × 8 = ?', ans:'1000',
    expl:'牢記：<strong class="correct-hl">125 × 8 = 1000</strong>（黃金配對！）' },
  { id:'mn_pair3', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：25 × 4 × 9 = ?', ans:'900',
    expl:'先配對：25 × 4 = 100，再 × 9 = <strong class="correct-hl">900</strong>' },
  { id:'mn_pair4', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：125 × 8 × 3 = ?', ans:'3000',
    expl:'先配對：125 × 8 = 1000，再 × 3 = <strong class="correct-hl">3000</strong>' },
  { id:'mn_pair5', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：25 × 16 = ?', ans:'400',
    expl:'25 × 16 = 25 × 4 × 4 = 100 × 4 = <strong class="correct-hl">400</strong>' },
  { id:'mn_pair6', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：125 × 24 = ?', ans:'3000',
    expl:'125 × 24 = 125 × 8 × 3 = 1000 × 3 = <strong class="correct-hl">3000</strong>' },
  { id:'mn_pair7', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：125 × 32 = ?', ans:'4000',
    expl:'125 × 32 = 125 × 8 × 4 = 1000 × 4 = <strong class="correct-hl">4000</strong>' },
  { id:'mn_pair8', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：25 × 4 × 125 × 8 = ?', ans:'100000',
    expl:'分組：(25×4) × (125×8) = 100 × 1000 = <strong class="correct-hl">100000</strong>' },
  { id:'mn_pair9', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：25 × 40 = ?', ans:'1000',
    expl:'25 × 40 = 25 × 4 × 10 = 100 × 10 = <strong class="correct-hl">1000</strong>' },
  { id:'mn_pair10', sub:'pair', tag:'🔗 強配對', type:'input',
    text:'配對速算：125 × 8 × 5 × 4 = ?', ans:'20000',
    expl:'(125×8) × (5×4) = 1000 × 20 = <strong class="correct-hl">20000</strong>' },

  // ── 6. 快拆轉換 ──
  { id:'mn_cv1', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：<sup>1</sup>/<sub>4</sub> 化成小數 = ?', ans:'0.25',
    expl:'1 ÷ 4 = <strong class="correct-hl">0.25</strong>（記住：<sup>1</sup>/<sub>4</sub> = 0.25）' },
  { id:'mn_cv2', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：<sup>3</sup>/<sub>4</sub> 化成小數 = ?', ans:'0.75',
    expl:'3 ÷ 4 = <strong class="correct-hl">0.75</strong>（記住：<sup>3</sup>/<sub>4</sub> = 0.75）' },
  { id:'mn_cv3', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：<sup>1</sup>/<sub>8</sub> 化成小數 = ?', ans:'0.125',
    expl:'1 ÷ 8 = <strong class="correct-hl">0.125</strong>（記住：<sup>1</sup>/<sub>8</sub> = 0.125）' },
  { id:'mn_cv4', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：<sup>3</sup>/<sub>8</sub> 化成小數 = ?', ans:'0.375',
    expl:'3 ÷ 8 = 0.125 × 3 = <strong class="correct-hl">0.375</strong>' },
  { id:'mn_cv5', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：0.25 化成百分率 = ?%（只填數字）', ans:'25',
    expl:'0.25 × 100% = <strong class="correct-hl">25</strong>%' },
  { id:'mn_cv6', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：0.375 化成百分率 = ?%（只填數字）', ans:'37.5',
    expl:'0.375 × 100% = <strong class="correct-hl">37.5</strong>%' },
  { id:'mn_cv7', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：25% 化成最簡分數（用 a/b 格式）', ans:'1/4',
    expl:'25% = <sup>25</sup>/<sub>100</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>4</sub></strong>' },
  { id:'mn_cv8', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：75% 化成最簡分數（用 a/b 格式）', ans:'3/4',
    expl:'75% = <sup>75</sup>/<sub>100</sub> = <strong class="correct-hl"><sup>3</sup>/<sub>4</sub></strong>' },
  { id:'mn_cv9', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：0.6 化成最簡分數（用 a/b 格式）', ans:'3/5',
    expl:'0.6 = <sup>6</sup>/<sub>10</sub> = <strong class="correct-hl"><sup>3</sup>/<sub>5</sub></strong>' },
  { id:'mn_cv10', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：0.2 化成最簡分數（用 a/b 格式）', ans:'1/5',
    expl:'0.2 = <sup>2</sup>/<sub>10</sub> = <strong class="correct-hl"><sup>1</sup>/<sub>5</sub></strong>' },
  { id:'mn_cv11', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：<sup>5</sup>/<sub>8</sub> 化成小數 = ?', ans:'0.625',
    expl:'<sup>5</sup>/<sub>8</sub> = 0.125 × 5 = <strong class="correct-hl">0.625</strong>' },
  { id:'mn_cv12', sub:'conv', tag:'🔄 快拆轉換', type:'input',
    text:'快拆：0.8 化成百分率 = ?%（只填數字）', ans:'80',
    expl:'0.8 × 100% = <strong class="correct-hl">80</strong>%' },

  // ── 7. 份數思維 ──
  { id:'mn_rt1', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'份數速算：甲:乙 = 3:5，甲 = 60，乙 = ?',
    ans:'100',
    expl:'1份 = 60÷3 = 20，乙 = 5×20 = <strong class="correct-hl">100</strong>' },
  { id:'mn_rt2', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'份數速算：甲:乙 = 2:7，乙 = 56，甲 = ?',
    ans:'16',
    expl:'1份 = 56÷7 = 8，甲 = 2×8 = <strong class="correct-hl">16</strong>' },
  { id:'mn_rt3', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'份數速算：甲:乙 = 5:3，甲比乙多 80，甲 = ?',
    ans:'200',
    expl:'差 = (5-3)份 = 2份 = 80，1份 = 40，甲 = 5×40 = <strong class="correct-hl">200</strong>' },
  { id:'mn_rt4', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'份數速算：三量比 1:2:3，總量 = 120，最大一份 = ?',
    ans:'60',
    expl:'共(1+2+3)=6份，1份=20，最大=3×20 = <strong class="correct-hl">60</strong>' },
  { id:'mn_rt5', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'工程問題：A獨做 4 天，B獨做 12 天，合做需多少天？',
    ans:'3',
    expl:'合做效率：<sup>1</sup>/<sub>4</sub>+<sup>1</sup>/<sub>12</sub> = <sup>3</sup>/<sub>12</sub>+<sup>1</sup>/<sub>12</sub> = <sup>4</sup>/<sub>12</sub> = <sup>1</sup>/<sub>3</sub>，合做 = <strong class="correct-hl">3</strong> 天' },
  { id:'mn_rt6', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'工程問題：A獨做 6 天，B獨做 3 天，合做需多少天？',
    ans:'2',
    expl:'合做效率：<sup>1</sup>/<sub>6</sub>+<sup>1</sup>/<sub>3</sub> = <sup>1</sup>/<sub>6</sub>+<sup>2</sup>/<sub>6</sub> = <sup>3</sup>/<sub>6</sub> = <sup>1</sup>/<sub>2</sub>，合做 = <strong class="correct-hl">2</strong> 天' },
  { id:'mn_rt7', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'工程問題：A獨做 8 天，B獨做 12 天，合做需多少天？',
    ans:'4.8',
    expl:'合效率：<sup>1</sup>/<sub>8</sub>+<sup>1</sup>/<sub>12</sub> = <sup>3</sup>/<sub>24</sub>+<sup>2</sup>/<sub>24</sub> = <sup>5</sup>/<sub>24</sub>，合做 = 24÷5 = <strong class="correct-hl">4.8</strong> 天' },
  { id:'mn_rt8', sub:'ratio', tag:'🧠 份數思維', type:'input',
    text:'行程問題：甲速 60 km/h，乙速 90 km/h，甲先出發 1 小時，乙需幾小時追上？',
    ans:'2',
    expl:'甲先走 60 km，追及速率差 = 90-60 = 30 km/h，追上時間 = 60÷30 = <strong class="correct-hl">2</strong> 小時' },
],

/* ─── 混合速算特訓 ─── */
mental: [
  /* ── 1. 11-19 平方 (sub:'sq') ── */
  { id:'m-sq-1',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'11 × 11 = ?',  ans:'121', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 1<br>第二步：100 + 20×1 + 1² = 100 + 20 + 1 = <strong class="correct-hl">121</strong>' },
  { id:'m-sq-2',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'12 × 12 = ?',  ans:'144', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 2<br>第二步：100 + 20×2 + 2² = 100 + 40 + 4 = <strong class="correct-hl">144</strong>' },
  { id:'m-sq-3',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'13 × 13 = ?',  ans:'169', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 3<br>第二步：100 + 20×3 + 3² = 100 + 60 + 9 = <strong class="correct-hl">169</strong>' },
  { id:'m-sq-4',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'14 × 14 = ?',  ans:'196', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 4<br>第二步：100 + 20×4 + 4² = 100 + 80 + 16 = <strong class="correct-hl">196</strong>' },
  { id:'m-sq-5',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'15 × 15 = ?',  ans:'225', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 5<br>第二步：100 + 20×5 + 5² = 100 + 100 + 25 = <strong class="correct-hl">225</strong>' },
  { id:'m-sq-6',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'16 × 16 = ?',  ans:'256', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 6<br>第二步：100 + 20×6 + 6² = 100 + 120 + 36 = <strong class="correct-hl">256</strong>' },
  { id:'m-sq-7',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'17 × 17 = ?',  ans:'289', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 7<br>第二步：100 + 20×7 + 7² = 100 + 140 + 49 = <strong class="correct-hl">289</strong>' },
  { id:'m-sq-8',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'18 × 18 = ?',  ans:'324', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 8<br>第二步：100 + 20×8 + 8² = 100 + 160 + 64 = <strong class="correct-hl">324</strong>' },
  { id:'m-sq-9',  mod:'mental', sub:'sq',   type:'input', tag:'⚡ 11–19平方', text:'19 × 19 = ?',  ans:'361', expl:'第一步：套用公式 (10+a)² = 100 + 20a + a²，呢度 a = 9<br>第二步：100 + 20×9 + 9² = 100 + 180 + 81 = <strong class="correct-hl">361</strong>' },

  /* ── 2. 2位數進位加減 (sub:'add') ── */
  { id:'m-add-1',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'47 + 36 = ?',   ans:'83',  expl:'第一步：先加整十：47 + 30 = 77<br>第二步：再加返個位：77 + 6 = <strong class="correct-hl">83</strong>' },
  { id:'m-add-2',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'65 + 48 = ?',   ans:'113', expl:'第一步：先加整十：65 + 40 = 105<br>第二步：再加個位：105 + 8 = <strong class="correct-hl">113</strong>' },
  { id:'m-add-3',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'83 - 37 = ?',   ans:'46',  expl:'第一步：先減整十：83 − 40 = 43<br>第二步：37 減多咗 3，要加返：43 + 3 = <strong class="correct-hl">46</strong>' },
  { id:'m-add-4',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'74 + 59 = ?',   ans:'133', expl:'第一步：湊整法，將 59 睇成 60：74 + 60 = 134<br>第二步：59 比 60 少 1，要減返：134 − 1 = <strong class="correct-hl">133</strong>' },
  { id:'m-add-5',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'92 - 45 = ?',   ans:'47',  expl:'第一步：先減整十：92 − 50 = 42<br>第二步：45 減多咗 5，要加返：42 + 5 = <strong class="correct-hl">47</strong>' },
  { id:'m-add-6',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'56 + 78 = ?',   ans:'134', expl:'第一步：湊整法，將 78 睇成 80：56 + 80 = 136<br>第二步：78 比 80 少 2，要減返：136 − 2 = <strong class="correct-hl">134</strong>' },
  { id:'m-add-7',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'100 - 63 = ?',  ans:'37',  expl:'第一步：用補數法求 63 的補數：個位 10 − 3 = 7<br>第二步：十位 9 − 6 = 3<br>結果：<strong class="correct-hl">37</strong>' },
  { id:'m-add-8',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'125 + 87 = ?',  ans:'212', expl:'第一步：先加整十：125 + 80 = 205<br>第二步：再加個位：205 + 7 = <strong class="correct-hl">212</strong>' },
  { id:'m-add-9',  mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'200 - 76 = ?',  ans:'124', expl:'第一步：先減整十：200 − 80 = 120<br>第二步：76 減多咗 4，要加返：120 + 4 = <strong class="correct-hl">124</strong>' },
  { id:'m-add-10', mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'67 + 94 = ?',   ans:'161', expl:'第一步：湊整法，將 94 睇成 100：67 + 100 = 167<br>第二步：94 比 100 少 6，要減返：167 − 6 = <strong class="correct-hl">161</strong>' },
  { id:'m-add-11', mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'143 - 58 = ?',  ans:'85',  expl:'第一步：先減整十：143 − 60 = 83<br>第二步：58 減多咗 2，要加返：83 + 2 = <strong class="correct-hl">85</strong>' },
  { id:'m-add-12', mod:'mental', sub:'add', type:'input', tag:'⚡ 進位加減', text:'88 + 76 = ?',   ans:'164', expl:'第一步：湊整法，將 88 睇成 90：90 + 76 = 166<br>第二步：88 比 90 少 2，要減返：166 − 2 = <strong class="correct-hl">164</strong>' },

  /* ── 3. 2位數×1位數 (sub:'mul') ── */
  { id:'m-mul-1',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'37 × 4 = ?',    ans:'148', expl:'第一步：拆開 37 = 30 + 7<br>第二步：30×4 = 120，7×4 = 28<br>相加：120 + 28 = <strong class="correct-hl">148</strong>' },
  { id:'m-mul-2',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'46 × 7 = ?',    ans:'322', expl:'第一步：拆開 46 = 40 + 6<br>第二步：40×7 = 280，6×7 = 42<br>相加：280 + 42 = <strong class="correct-hl">322</strong>' },
  { id:'m-mul-3',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'58 × 6 = ?',    ans:'348', expl:'第一步：58 接近 60，先算 60×6 = 360<br>第二步：58 比 60 少 2，多計咗 2×6 = 12，要減返：360 − 12 = <strong class="correct-hl">348</strong>' },
  { id:'m-mul-4',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'29 × 8 = ?',    ans:'232', expl:'第一步：29 = 30 − 1<br>第二步：30×8 = 240，1×8 = 8<br>240 − 8 = <strong class="correct-hl">232</strong>' },
  { id:'m-mul-5',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'73 × 5 = ?',    ans:'365', expl:'第一步：乘 5 等於「除 2 再乘 10」：73 ÷ 2 = 36.5<br>第二步：36.5 × 10 = <strong class="correct-hl">365</strong>' },
  { id:'m-mul-6',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'84 × 9 = ?',    ans:'756', expl:'第一步：乘 9 等於「乘 10 再減本身」：84 × 10 = 840<br>第二步：840 − 84 = <strong class="correct-hl">756</strong>' },
  { id:'m-mul-7',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'65 × 3 = ?',    ans:'195', expl:'第一步：拆開 65 = 60 + 5<br>第二步：60×3 = 180，5×3 = 15<br>相加：180 + 15 = <strong class="correct-hl">195</strong>' },
  { id:'m-mul-8',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'47 × 6 = ?',    ans:'282', expl:'第一步：47 接近 50，先算 50×6 = 300<br>第二步：47 比 50 少 3，多計咗 3×6 = 18，要減返：300 − 18 = <strong class="correct-hl">282</strong>' },
  { id:'m-mul-9',  mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'96 × 4 = ?',    ans:'384', expl:'第一步：96 接近 100，先算 100×4 = 400<br>第二步：96 比 100 少 4，多計咗 4×4 = 16，要減返：400 − 16 = <strong class="correct-hl">384</strong>' },
  { id:'m-mul-10', mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'78 × 5 = ?',    ans:'390', expl:'第一步：乘 5 等於「除 2 再乘 10」：78 ÷ 2 = 39<br>第二步：39 × 10 = <strong class="correct-hl">390</strong>' },
  { id:'m-mul-11', mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'53 × 7 = ?',    ans:'371', expl:'第一步：拆開 53 = 50 + 3<br>第二步：50×7 = 350，3×7 = 21<br>相加：350 + 21 = <strong class="correct-hl">371</strong>' },
  { id:'m-mul-12', mod:'mental', sub:'mul', type:'input', tag:'⚡ 乘法速算', text:'69 × 8 = ?',    ans:'552', expl:'第一步：69 接近 70，先算 70×8 = 560<br>第二步：69 比 70 少 1，多計咗 1×8 = 8，要減返：560 − 8 = <strong class="correct-hl">552</strong>' },

  /* ── 4. 小數點移位 (sub:'dec') ── */
  { id:'m-dec-1',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'3.6 × 10 = ?',   ans:'36',   expl:'乘 10：小數點向右移 1 位<br>3.6 → <strong class="correct-hl">36</strong>' },
  { id:'m-dec-2',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'0.48 × 100 = ?', ans:'48',   expl:'乘 100：小數點向右移 2 位<br>0.48 → <strong class="correct-hl">48</strong>' },
  { id:'m-dec-3',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'720 ÷ 1000 = ?', ans:'0.72', expl:'除 1000：小數點向左移 3 位<br>720 → 0.720 = <strong class="correct-hl">0.72</strong>' },
  { id:'m-dec-4',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'5.04 × 1000 = ?', ans:'5040', expl:'乘 1000：小數點向右移 3 位<br>5.04 → <strong class="correct-hl">5040</strong>' },
  { id:'m-dec-5',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'0.07 × 100 = ?',  ans:'7',    expl:'乘 100：小數點向右移 2 位<br>0.07 → <strong class="correct-hl">7</strong>' },
  { id:'m-dec-6',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'4.5 ÷ 10 = ?',    ans:'0.45', expl:'除 10：小數點向左移 1 位<br>4.5 → <strong class="correct-hl">0.45</strong>' },
  { id:'m-dec-7',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'0.009 × 1000 = ?', ans:'9',   expl:'乘 1000：小數點向右移 3 位<br>0.009 → <strong class="correct-hl">9</strong>' },
  { id:'m-dec-8',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'63 ÷ 100 = ?',    ans:'0.63', expl:'除 100：小數點向左移 2 位<br>63 → <strong class="correct-hl">0.63</strong>' },
  { id:'m-dec-9',  mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'0.085 × 10 = ?',  ans:'0.85', expl:'乘 10：小數點向右移 1 位<br>0.085 → <strong class="correct-hl">0.85</strong>' },
  { id:'m-dec-10', mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'2500 ÷ 1000 = ?', ans:'2.5',  expl:'除 1000：小數點向左移 3 位<br>2500 → <strong class="correct-hl">2.5</strong>' },
  { id:'m-dec-11', mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'1.23 × 100 = ?',  ans:'123',  expl:'乘 100：小數點向右移 2 位<br>1.23 → <strong class="correct-hl">123</strong>' },
  { id:'m-dec-12', mod:'mental', sub:'dec', type:'input', tag:'⚡ 移位計算', text:'0.6 ÷ 100 = ?',   ans:'0.006',expl:'除 100：小數點向左移 2 位<br>0.6 → <strong class="correct-hl">0.006</strong>' },

  /* ── 5. 強配對 (sub:'pair') ── */
  { id:'m-pair-1',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'25 × 4 = ?',          ans:'100',  expl:'25 × 4 = <strong class="correct-hl">100</strong>，呢個係常用嘅「百配對」，好應該背熟！' },
  { id:'m-pair-2',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'125 × 8 = ?',         ans:'1000', expl:'125 × 8 = <strong class="correct-hl">1000</strong>，呢個係常用嘅「千配對」，好應該背熟！' },
  { id:'m-pair-3',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'25 × 4 × 7 = ?',      ans:'700',  expl:'第一步：先用配對 25×4 = 100<br>第二步：100 × 7 = <strong class="correct-hl">700</strong>' },
  { id:'m-pair-4',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'125 × 8 × 4 = ?',     ans:'4000', expl:'第一步：先用配對 125×8 = 1000<br>第二步：1000 × 4 = <strong class="correct-hl">4000</strong>' },
  { id:'m-pair-5',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'5 × 37 × 2 = ?',      ans:'370',  expl:'第一步：交換次序，抽走 5 同 2 先乘：5×2 = 10<br>第二步：10 × 37 = <strong class="correct-hl">370</strong>' },
  { id:'m-pair-6',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'4 × 9 × 25 = ?',      ans:'900',  expl:'第一步：交換次序，抽走 4 同 25 先乘：4×25 = 100<br>第二步：100 × 9 = <strong class="correct-hl">900</strong>' },
  { id:'m-pair-7',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'8 × 125 × 3 = ?',     ans:'3000', expl:'第一步：先用配對 8×125 = 1000<br>第二步：1000 × 3 = <strong class="correct-hl">3000</strong>' },
  { id:'m-pair-8',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'50 × 7 × 2 = ?',      ans:'700',  expl:'第一步：交換次序，抽走 50 同 2 先乘：50×2 = 100<br>第二步：100 × 7 = <strong class="correct-hl">700</strong>' },
  { id:'m-pair-9',  mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'25 × 12 = ?',          ans:'300',  expl:'第一步：將 12 拆做 4 × 3<br>第二步：25×4 = 100，再 100 × 3 = <strong class="correct-hl">300</strong>' },
  { id:'m-pair-10', mod:'mental', sub:'pair', type:'input', tag:'⚡ 強配對', text:'125 × 16 = ?',         ans:'2000', expl:'第一步：將 16 拆做 8 × 2<br>第二步：125×8 = 1000，再 1000 × 2 = <strong class="correct-hl">2000</strong>' },

  /* ── 6. 快拆轉換 (sub:'conv') ── */
  { id:'m-conv-1',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'50% 等於分數？（化最簡分數，格式：a/b）',         ans:'1/2',   expl:'第一步：50% 即係 <sup>50</sup>/<sub>100</sub><br>第二步：分子分母同除 50，化簡得 <strong class="correct-hl"><sup>1</sup>/<sub>2</sub></strong>' },
  { id:'m-conv-2',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'25% 等於小數？',                                   ans:'0.25',  expl:'第一步：25% 即係 <sup>25</sup>/<sub>100</sub><br>第二步：化為小數 = <strong class="correct-hl">0.25</strong>' },
  { id:'m-conv-3',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'<sup>3</sup>/<sub>4</sub> 等於百分比？（填數字，如 75 代表 75%）', ans:'75', expl:'第一步：先化為小數：3 ÷ 4 = 0.75<br>第二步：化為百分比（乘 100）：<strong class="correct-hl">75</strong>%' },
  { id:'m-conv-4',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'0.6 等於分數？（化最簡，格式：a/b）',              ans:'3/5',   expl:'第一步：0.6 = <sup>6</sup>/<sub>10</sub><br>第二步：分子分母同除 2，化簡得 <strong class="correct-hl"><sup>3</sup>/<sub>5</sub></strong>' },
  { id:'m-conv-5',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'20% 等於分數？（化最簡，格式：a/b）',              ans:'1/5',   expl:'第一步：20% 即係 <sup>20</sup>/<sub>100</sub><br>第二步：分子分母同除 20，化簡得 <strong class="correct-hl"><sup>1</sup>/<sub>5</sub></strong>' },
  { id:'m-conv-6',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'<sup>1</sup>/<sub>8</sub> 等於小數？',             ans:'0.125', expl:'第一步：分子分母同乘 125，變做 <sup>125</sup>/<sub>1000</sub><br>第二步：即係 <strong class="correct-hl">0.125</strong>' },
  { id:'m-conv-7',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'75% 等於分數？（化最簡，格式：a/b）',              ans:'3/4',   expl:'第一步：75% 即係 <sup>75</sup>/<sub>100</sub><br>第二步：分子分母同除 25，化簡得 <strong class="correct-hl"><sup>3</sup>/<sub>4</sub></strong>' },
  { id:'m-conv-8',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'0.375 等於分數？（格式：a/b）',                    ans:'3/8',   expl:'第一步：0.375 = <sup>375</sup>/<sub>1000</sub><br>第二步：分子分母同除 125，化簡得 <strong class="correct-hl"><sup>3</sup>/<sub>8</sub></strong>' },
  { id:'m-conv-9',  mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'<sup>2</sup>/<sub>5</sub> 等於百分比？（填數字）', ans:'40',    expl:'第一步：<sup>2</sup>/<sub>5</sub> = <sup>4</sup>/<sub>10</sub> = 0.4<br>第二步：化為百分比：<strong class="correct-hl">40</strong>%' },
  { id:'m-conv-10', mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'0.125 等於百分比？（填數字）',                     ans:'12.5',  expl:'小數轉百分比，乘 100%：<br>0.125 × 100% = <strong class="correct-hl">12.5</strong>%' },
  { id:'m-conv-11', mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'<sup>1</sup>/<sub>3</sub> 大約等於百分比？（保留整數）', ans:'33', expl:'第一步：<sup>1</sup>/<sub>3</sub> 化為小數 ≈ 0.333…<br>第二步：化為百分比並取整數：<strong class="correct-hl">33</strong>%' },
  { id:'m-conv-12', mod:'mental', sub:'conv', type:'input', tag:'⚡ 快拆轉換', text:'12.5% 等於分數？（化最簡，格式：a/b）',            ans:'1/8',   expl:'第一步：12.5% = <sup>12.5</sup>/<sub>100</sub><br>第二步：分子分母同乘 2，化走小數：<sup>25</sup>/<sub>200</sub><br>第三步：化簡（同除25）得 <strong class="correct-hl"><sup>1</sup>/<sub>8</sub></strong>' },

  /* ── 7. 份數思維 / Ratio Units (sub:'ratio') ── */
  { id:'m-ratio-1', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'甲乙速度比 = 3:2，甲走完全程需 2 小時，乙需要多少小時？',
    ans:'3', expl:'第一步：路程相同時，速度和時間成反比：速度比 3:2 → 時間比 2:3<br>第二步：甲的 2 小時對應「2」，求乙對應的「3」：<br>2 ÷ 2 × 3 = <strong class="correct-hl">3</strong> 小時' },
  { id:'m-ratio-2', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'一項工程，甲單獨做需 6 天，乙單獨做需 12 天。兩人合做需幾天？',
    ans:'4', expl:'第一步：甲效率 = <sup>1</sup>/<sub>6</sub>，乙效率 = <sup>1</sup>/<sub>12</sub><br>第二步：合力效率（通分為 12）= <sup>2</sup>/<sub>12</sub> + <sup>1</sup>/<sub>12</sub> = <sup>3</sup>/<sub>12</sub> = <sup>1</sup>/<sub>4</sub><br>第三步：合做所需天數 = 1 ÷ <sup>1</sup>/<sub>4</sub> = <strong class="correct-hl">4</strong> 天' },
  { id:'m-ratio-3', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'甲：乙 = 5：3，甲比乙多 40，甲是多少？',
    ans:'100', expl:'第一步：份數差 = 5 − 3 = 2 份，對應 40<br>第二步：每份 = 40 ÷ 2 = 20<br>第三步：甲 = 5 份 × 20 = <strong class="correct-hl">100</strong>' },
  { id:'m-ratio-4', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'工程問題：甲 4 天完成，乙 6 天完成，合做幾天完成？',
    ans:'2.4', expl:'第一步：合力效率（通分為 12）= <sup>3</sup>/<sub>12</sub> + <sup>2</sup>/<sub>12</sub> = <sup>5</sup>/<sub>12</sub><br>第二步：合做所需天數 = 1 ÷ <sup>5</sup>/<sub>12</sub> = <sup>12</sup>/<sub>5</sub> = <strong class="correct-hl">2.4</strong> 天' },
  { id:'m-ratio-5', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'A 和 B 的比例是 2:5，合共 140，A 是多少？',
    ans:'40', expl:'第一步：共 2 + 5 = 7 份<br>第二步：每份 = 140 ÷ 7 = 20<br>第三步：A = 2 份 × 20 = <strong class="correct-hl">40</strong>' },
  { id:'m-ratio-6', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'行程問題：甲步行速度 4 km/h，乙速度 6 km/h，同一時間出發，1.5 小時後相差多少 km？',
    ans:'3', expl:'第一步：速度差 = 6 − 4 = 2 km/h<br>第二步：1.5 小時後的距離差 = 2 × 1.5 = <strong class="correct-hl">3</strong> km' },
  { id:'m-ratio-7', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'水缸問題：開一條進水管需 8 小時，開一條出水管需 12 小時，同時開需幾小時注滿？',
    ans:'24', expl:'第一步：進水效率 = <sup>1</sup>/<sub>8</sub>，出水效率 = <sup>1</sup>/<sub>12</sub><br>第二步：淨效率（通分為 24）= <sup>3</sup>/<sub>24</sub> − <sup>2</sup>/<sub>24</sub> = <sup>1</sup>/<sub>24</sub><br>第三步：注滿所需時間 = 1 ÷ <sup>1</sup>/<sub>24</sub> = <strong class="correct-hl">24</strong> 小時' },
  { id:'m-ratio-8', mod:'mental', sub:'ratio', type:'input', tag:'⚡ 份數思維',
    text:'甲乙合做 3 天完成全部工作的一半，照此速度合做全程需幾天？',
    ans:'6', expl:'第一步：3 天完成 <sup>1</sup>/<sub>2</sub>，即每 3 天完成一半工作<br>第二步：全程需時間 = 3 天 × 2 = <strong class="correct-hl">6</strong> 天' },
],

/* ── 小學數學新思維 6上A：小數除法‧小數和分數‧平均數‧折線圖 ── */
book6ua1: [
  // 題型①：移動小數點（例1–6）
  { id:'6u1e01', text:'645 ÷ □ = 0.645，□ 是多少？',
    opts:['10','100','1000','10000'], ans:2,
    expl:'步驟①觀察：645 → 0.645，小數點向左移了 3 位；步驟②向左移 3 位 = ÷1000；步驟③所以 □ = <strong class="correct-hl">1000</strong>' },
  { id:'6u1e02', text:'□ ÷ 0.01 = 370，□ 是多少？',
    opts:['3.7','37','370','3700'], ans:0,
    expl:'步驟①÷0.01 等同 ×100（除以更小的數，結果更大）；步驟②由 □÷0.01=370 → □=370÷100；步驟③= <strong class="correct-hl">3.7</strong>' },
  { id:'6u1e03', text:'4.03 ÷ □ = 0.403，□ 是多少？',
    opts:['0.1','10','100','1000'], ans:1,
    expl:'步驟①觀察：4.03→0.403，小數點向左移了 1 位；步驟②向左移 1 位 = ÷10；步驟③所以 □ = <strong class="correct-hl">10</strong>' },
  { id:'6u1e04', text:'2.8 × □ = 280，□ 是多少？',
    opts:['10','100','1000','10000'], ans:1,
    expl:'步驟①觀察：2.8→280，小數點向右移了 2 位；步驟②向右移 2 位 = ×100；步驟③所以 □ = <strong class="correct-hl">100</strong>' },
  { id:'6u1e05', text:'□ ÷ 0.001 = 560，□ 是多少？',
    opts:['0.056','0.56','5.6','56'], ans:1,
    expl:'步驟①÷0.001 等同 ×1000（口訣：除以分之一 = 乘以整數）；步驟②由 □÷0.001=560 → □=560÷1000；步驟③= <strong class="correct-hl">0.56</strong>' },
  { id:'6ua05', text:'比較 0.6 ÷ 0.001 和 60 ÷ 0.1，哪個較大？',
    opts:['0.6 ÷ 0.001 較大','60 ÷ 0.1 較大','兩者相等','無法比較'], ans:2,
    expl:'步驟①計算左邊：0.6÷0.001=0.6×1000=600；步驟②計算右邊：60÷0.1=60×10=600；步驟③兩邊均=600 → <strong class="correct-hl">兩者相等</strong>' },
  // 題型②：餘數應用（例1–5）
  { id:'6ua06', text:'余先生有 $30，每卷膠紙 $4.7，最多可買幾卷？',
    opts:['5卷','6卷','7卷','8卷'], ans:1,
    expl:'步驟①計算：30÷4.7=6 餘 1.8；步驟②余數解讀：「最多可買」→ 餘數捨去（買不了零散的卷）；步驟③答 = <strong class="correct-hl">6 卷</strong>' },
  { id:'6u1e06', text:'于班想用 0.65 米的正方形紙鋪滿 2.1 米長的告示板，最少需要多少張？',
    opts:['3張','4張','5張','6張'], ans:1,
    expl:'步驟①計算：2.1÷0.65=3 餘 0.15；步驟②余數解讀：「最少需要多少張」→ 有餘須進一（剩 0.15 米也需一張紙才鋪滿）；步驟③答 = <strong class="correct-hl">4 張</strong>' },
  { id:'6u1e07', text:'一條繩子長 7.4 米，剪成每段 1.8 米，最多可剪幾段？',
    opts:['3段','4段','5段','6段'], ans:1,
    expl:'步驟①計算：7.4÷1.8=4 餘 0.2；步驟②余數解讀：「最多可剪」→ 餘數捨去（剩 0.2 米不夠 1.8 米，剪不成整段）；步驟③答 = <strong class="correct-hl">4 段</strong>，剩 0.2 米' },
  { id:'6ua07', text:'用 4.5 公升油漆，每桶裝 0.7 公升，最少要買多少桶？',
    opts:['6桶','7桶','8桶','9桶'], ans:1,
    expl:'步驟①計算：4.5÷0.7=6 餘 0.3；步驟②余數解讀：「最少要買」→ 有餘須進一（最後 0.3 公升也需要整桶才裝得下）；步驟③答 = <strong class="correct-hl">7 桶</strong>' },
  { id:'6u1e08', text:'班主任有 22.5 元，每張貼紙 0.8 元，最多買幾張貼紙？',
    opts:['26張','27張','28張','29張'], ans:2,
    expl:'步驟①計算：22.5÷0.8=28 餘 0.1；步驟②余數解讀：「最多買」→ 餘數捨去（剩 0.1 元不夠再買一張）；步驟③答 = <strong class="correct-hl">28 張</strong>，找回 0.1 元' },
  // 題型③：四則混合估算（例1–5）
  { id:'6u1e09', text:'家欣原有 96 元，買了菊花茶 3 排（每排 19.8 元），以下哪個估算算式最適合？',
    opts:['100 − 20 × 3','96 − 20 × 3','100 − 19.8 × 3','96 − 19.8 × 3'], ans:0,
    expl:'步驟①估算原則：將數字捨入至最接近的整十；步驟②96 ≈ 100，19.8 ≈ 20（兩者均向上取整）；步驟③最簡便算式 = <strong class="correct-hl">100 − 20 × 3</strong>（注意：先乘後減）' },
  { id:'6u1e10', text:'以下哪道算式的答案與 2.7 × 0.08 + 0.7 × 0.08 相同？',
    opts:['3.4 × 0.08','3.4 × 0.16','2.7 × 0.16','2 × 0.08'], ans:0,
    expl:'步驟①識別：兩項都有公因數 0.08；步驟②套用分配律（提取公因數）：2.7×0.08+0.7×0.08=(2.7+0.7)×0.08；步驟③= <strong class="correct-hl">3.4 × 0.08</strong>' },
  { id:'6u1e11', text:'不計算，35.7 ÷ 8.9 最接近哪個整數？',
    opts:['3','4','5','6'], ans:1,
    expl:'步驟①估算技巧：分別調整被除數和除數至近似整數；步驟②35.7≈36，8.9≈9；步驟③估算：36÷9 = <strong class="correct-hl">4</strong>（兩數微調方向相同，誤差互相抵消）' },
  { id:'6u1e12', text:'計算 0.125 × 3.2 × 8 = ?',
    opts:['0.32','3.2','32','320'], ans:1,
    expl:'步驟①識別：0.125 和 8 是互補因數（0.125×8=1）；步驟②利用交換律，先算：0.125×8=1；步驟③再算：1×3.2 = <strong class="correct-hl">3.2</strong>' },
  { id:'6ua10', text:'估算 6.84 × 4.97 最接近哪個答案？',
    opts:['28','30','35','42'], ans:2,
    expl:'步驟①估算策略：捨入至整數；步驟②6.84≈7，4.97≈5；步驟③估算：7×5 = <strong class="correct-hl">35</strong>' },
  // 題型④：多步驟應用（例1–4）
  { id:'6u1e13', text:'一個蛋糕重 0.94 kg，一打西餅（12件）共重 0.84 kg，一件西餅比一個蛋糕輕多少 kg？',
    opts:['0.77 kg','0.87 kg','0.97 kg','1.07 kg'], ans:1,
    expl:'步驟①求每件西餅重量：0.84÷12=0.07 kg；步驟②求差距：蛋糕−西餅=0.94−0.07 = <strong class="correct-hl">0.87 kg</strong>' },
  { id:'6u1e14', text:'麵包師傅每天用 12.5 kg 麵粉，每袋 2.5 kg，3 天共需多少袋麵粉？',
    opts:['10袋','12袋','15袋','18袋'], ans:2,
    expl:'步驟①求每天需要袋數：12.5÷2.5=5 袋；步驟②3 天所需：5×3 = <strong class="correct-hl">15 袋</strong>' },
  { id:'6ua09', text:'王太太買 4 個橙共 $12.8，劉先生買 7 個橙需付多少元？',
    opts:['$19.6','$22.4','$25.6','$28.0'], ans:1,
    expl:'步驟①求每個橙單價：12.8÷4=$3.2；步驟②7個橙費用：3.2×7 = <strong class="correct-hl">$22.4</strong>' },
  { id:'6u1e15', text:'手機售價 1560 元，分 10 期付清，每期付多少元？',
    opts:['106元','126元','156元','196元'], ans:2,
    expl:'步驟①分期付款公式：每期=售價÷期數；步驟②代入：1560÷10 = <strong class="correct-hl">156 元</strong>' },
  // 練習題 Q1、Q2、Q6
  { id:'6ua01', text:'6.2 ÷ 0.1 = ?',
    opts:['0.062','6.2','62','620'], ans:2,
    expl:'步驟①÷0.1 等同 ×10（口訣：除以 0.1 即乘以 10）；步驟②小數點右移 1 位：6.2→62；步驟③= <strong class="correct-hl">62</strong>' },
  { id:'6ua02', text:'3.2 ÷ 1000 = ?',
    opts:['0.032','0.0032','3.2','32000'], ans:1,
    expl:'步驟①÷1000，小數點左移 3 位；步驟②3.2=3.200→移 3 位→0.0032；步驟③= <strong class="correct-hl">0.0032</strong>' },
  { id:'6ua03', text:'0.48 ÷ 0.001 = ?',
    opts:['4.8','48','480','4800'], ans:2,
    expl:'步驟①÷0.001 等同 ×1000（除以更小的數，結果更大）；步驟②小數點右移 3 位：0.48→480；步驟③= <strong class="correct-hl">480</strong>' },
  { id:'6ua04', text:'以下哪道算式的答案最大？',
    opts:['A：18 ÷ 0.01','B：1.8 ÷ 0.1','C：18 ÷ 10','D：180 ÷ 1000'], ans:0,
    expl:'步驟①逐個計算：A=18÷0.01=1800；B=1.8÷0.1=18；C=18÷10=1.8；D=180÷1000=0.18；步驟②比較；步驟③最大 = <strong class="correct-hl">A（1800）</strong>' },
  { id:'6ua08', text:'計算：95 ÷ 1.9 × 5.2 − 260 = ?',
    opts:['0','26','260','520'], ans:0,
    expl:'步驟①按四則運算從左至右：95÷1.9（分子分母同×10）=950÷19=50；步驟②50×5.2=260；步驟③260−260 = <strong class="correct-hl">0</strong>' },
],

book6ua2: [
  // 題型①：小數化最簡分數（例1–6）
  { id:'6u2e01', text:'0.55 化為最簡分數',
    opts:['<sup>1</sup>/<sub>2</sub>','<sup>11</sup>/<sub>20</sub>','<sup>55</sup>/<sub>100</sub>','<sup>11</sup>/<sub>25</sub>'], ans:1,
    expl:'步驟①小數轉分數：0.55=<sup>55</sup>/<sub>100</sub>；步驟②求最大公因數：55和100的GCF=5；步驟③÷5化最簡：= <strong class="correct-hl"><sup>11</sup>/<sub>20</sub></strong>' },
  { id:'6ua12', text:'4.875 化為最簡帶分數',
    opts:['4<sup>3</sup>/<sub>4</sub>','4<sup>7</sup>/<sub>8</sub>','4<sup>7</sup>/<sub>10</sub>','4<sup>9</sup>/<sub>10</sub>'], ans:1,
    expl:'步驟①分整數和小數：整數=4，小數=0.875；步驟②0.875=<sup>875</sup>/<sub>1000</sub>；步驟③化最簡（÷125）=<sup>7</sup>/<sub>8</sub>；步驟④答 = <strong class="correct-hl">4<sup>7</sup>/<sub>8</sub></strong>' },
  { id:'6u2e02', text:'1.42 化為最簡帶分數',
    opts:['1<sup>21</sup>/<sub>50</sub>','1<sup>42</sup>/<sub>100</sub>','1<sup>2</sup>/<sub>5</sub>','1<sup>4</sup>/<sub>10</sub>'], ans:0,
    expl:'步驟①分整數和小數：整數=1，小數=0.42；步驟②0.42=<sup>42</sup>/<sub>100</sub>；步驟③化最簡（÷2）=<sup>21</sup>/<sub>50</sub>；步驟④答 = <strong class="correct-hl">1<sup>21</sup>/<sub>50</sub></strong>' },
  { id:'6u2e03', text:'0.36 化為最簡分數',
    opts:['<sup>9</sup>/<sub>25</sub>','<sup>36</sup>/<sub>100</sub>','<sup>18</sup>/<sub>50</sub>','<sup>3</sup>/<sub>10</sub>'], ans:0,
    expl:'步驟①小數轉分數：0.36=<sup>36</sup>/<sub>100</sub>；步驟②求GCF：36和100的最大公因數=4；步驟③÷4化最簡：= <strong class="correct-hl"><sup>9</sup>/<sub>25</sub></strong>' },
  { id:'6u2e04', text:'3.075 化為最簡帶分數',
    opts:['3<sup>3</sup>/<sub>40</sub>','3<sup>7</sup>/<sub>100</sub>','3<sup>75</sup>/<sub>1000</sub>','3<sup>3</sup>/<sub>20</sub>'], ans:0,
    expl:'步驟①分整數和小數：整數=3，小數=0.075；步驟②0.075=<sup>75</sup>/<sub>1000</sub>；步驟③化最簡（÷25）=<sup>3</sup>/<sub>40</sub>；步驟④答 = <strong class="correct-hl">3<sup>3</sup>/<sub>40</sub></strong>' },
  { id:'6u2e05', text:'0.6 化為最簡分數（注意必須化至最簡！）',
    opts:['<sup>6</sup>/<sub>10</sub>','<sup>3</sup>/<sub>4</sub>','<sup>3</sup>/<sub>5</sub>','<sup>2</sup>/<sub>3</sub>'], ans:2,
    expl:'步驟①小數轉分數：0.6=<sup>6</sup>/<sub>10</sub>；步驟②化最簡（÷2）=<strong class="correct-hl"><sup>3</sup>/<sub>5</sub></strong>；步驟③陷阱：<sup>6</sup>/<sub>10</sub> 未化至最簡，考試會扣分！' },
  // 題型②：分數化小數近似值（例1–5）
  { id:'6ua13', text:'<sup>2</sup>/<sub>7</sub> 取至百分位的近似值是？',
    opts:['0.27','0.28','0.29','0.30'], ans:2,
    expl:'步驟①做除法：2÷7=0.2857...；步驟②「取至百分位」=保留小數 2 位，看千分位（第 3 位）；步驟③千分位=5 → 進一，百分位 8 變 9；步驟④= <strong class="correct-hl">0.29</strong>' },
  { id:'6u2e06', text:'11<sup>4</sup>/<sub>19</sub> 取至十分位的近似值是？',
    opts:['11.1','11.2','11.3','11.4'], ans:1,
    expl:'步驟①做除法：4÷19=0.210...，帶入：11.210...；步驟②「取至十分位」看百分位（第 2 位）；步驟③百分位=1<5 → 捨去；步驟④= <strong class="correct-hl">11.2</strong>' },
  { id:'6u2e07', text:'<sup>5</sup>/<sub>6</sub> 取至百分位的近似值是？',
    opts:['0.82','0.83','0.84','0.85'], ans:1,
    expl:'步驟①做除法：5÷6=0.8333...；步驟②「取至百分位」看千分位（第 3 位）；步驟③千分位=3<5 → 捨去；步驟④= <strong class="correct-hl">0.83</strong>' },
  { id:'6u2e08', text:'<sup>7</sup>/<sub>9</sub> 取至十分位的近似值是？',
    opts:['0.7','0.8','0.9','0.77'], ans:1,
    expl:'步驟①做除法：7÷9=0.777...；步驟②「取至十分位」看百分位（第 2 位）；步驟③百分位=7≥5 → 進一，十分位 7 變 8；步驟④= <strong class="correct-hl">0.8</strong>' },
  { id:'6u2e09', text:'3<sup>5</sup>/<sub>7</sub> 取至百分位的近似值是？',
    opts:['3.70','3.71','3.72','3.73'], ans:1,
    expl:'步驟①做除法：5÷7=0.7142...，帶入：3.7142...；步驟②「取至百分位」看千分位（第 3 位）；步驟③千分位=4<5 → 捨去；步驟④= <strong class="correct-hl">3.71</strong>' },
  // 題型③：比較大小排列（例1–4）
  { id:'6ua15', text:'由小至大排列：0.75、<sup>1</sup>/<sub>2</sub>、<sup>13</sup>/<sub>20</sub>',
    opts:['0.75 &lt; <sup>13</sup>/<sub>20</sub> &lt; <sup>1</sup>/<sub>2</sub>',
          '<sup>1</sup>/<sub>2</sub> &lt; 0.75 &lt; <sup>13</sup>/<sub>20</sub>',
          '<sup>1</sup>/<sub>2</sub> &lt; <sup>13</sup>/<sub>20</sub> &lt; 0.75',
          '<sup>13</sup>/<sub>20</sub> &lt; <sup>1</sup>/<sub>2</sub> &lt; 0.75'], ans:2,
    expl:'步驟①統一化小數：<sup>1</sup>/<sub>2</sub>=0.5；<sup>13</sup>/<sub>20</sub>=0.65；0.75；步驟②由小至大：0.5<0.65<0.75；步驟③答：<strong class="correct-hl"><sup>1</sup>/<sub>2</sub> &lt; <sup>13</sup>/<sub>20</sub> &lt; 0.75</strong>' },
  { id:'6ua16', text:'以下哪個數最接近 1？',
    opts:['<sup>8</sup>/<sub>11</sub>','<sup>4</sup>/<sub>5</sub>','<sup>6</sup>/<sub>7</sub>','0.1'], ans:2,
    expl:'步驟①化小數：A=<sup>8</sup>/<sub>11</sub>≈0.73；B=<sup>4</sup>/<sub>5</sub>=0.8；C=<sup>6</sup>/<sub>7</sub>≈0.857；D=0.1；步驟②與 1 的差距：A≈0.27；B=0.2；C≈0.143；D=0.9；步驟③差距最小 = <strong class="correct-hl"><sup>6</sup>/<sub>7</sub></strong>' },
  { id:'6u2e10', text:'由大至小排列：1.6、1<sup>3</sup>/<sub>5</sub>、1<sup>5</sup>/<sub>8</sub>、1.62',
    opts:['1<sup>5</sup>/<sub>8</sub> &gt; 1.62 &gt; 1.6 = 1<sup>3</sup>/<sub>5</sub>',
          '1.62 &gt; 1<sup>5</sup>/<sub>8</sub> &gt; 1.6 &gt; 1<sup>3</sup>/<sub>5</sub>',
          '1.6 &gt; 1<sup>5</sup>/<sub>8</sub> &gt; 1.62 &gt; 1<sup>3</sup>/<sub>5</sub>',
          '1<sup>3</sup>/<sub>5</sub> &gt; 1<sup>5</sup>/<sub>8</sub> &gt; 1.62 &gt; 1.6'], ans:0,
    expl:'步驟①統一化小數：1<sup>3</sup>/<sub>5</sub>=1.6；1<sup>5</sup>/<sub>8</sub>=1.625；1.62；步驟②由大至小：1.625>1.62>1.6=1.6；步驟③答：<strong class="correct-hl">1<sup>5</sup>/<sub>8</sub> &gt; 1.62 &gt; 1.6 = 1<sup>3</sup>/<sub>5</sub></strong>' },
  { id:'6u2e11', text:'在 2.4 和 2<sup>1</sup>/<sub>2</sub> 之間，有沒有整數？',
    opts:['有，是 2','有，是 3','沒有整數','無法判斷'], ans:2,
    expl:'步驟①化小數：2<sup>1</sup>/<sub>2</sub>=2.5；步驟②範圍：2.4 至 2.5；步驟③2（在 2.4 左邊）和 3（在 2.5 右邊）都不在範圍內；步驟④ → <strong class="correct-hl">沒有整數</strong>' },
  // 題型④：填整數（例1–4）
  { id:'6ua17', text:'□ ÷ 3 &lt; 0.5，□ 是整數，□ 的最大可能值是？',
    opts:['0','1','2','3'], ans:1,
    expl:'步驟①解不等式：□÷3<0.5；步驟②兩邊×3：□<1.5；步驟③□是整數，1.5 以下最大整數 = <strong class="correct-hl">1</strong>（注意：2>1.5，不符合！）' },
  { id:'6ua18', text:'3 ÷ □ &gt; 0.4，□ 是整數，□ 的最大可能值是？',
    opts:['6','7','8','9'], ans:1,
    expl:'步驟①解不等式：3÷□>0.4；步驟②移項：□<3÷0.4=7.5；步驟③□是整數，7.5 以下最大整數 = <strong class="correct-hl">7</strong>（注意：8>7.5，不符合！）' },
  { id:'6u2e12', text:'□ ÷ 12 = 0.25，□ 是多少？',
    opts:['2','3','4','5'], ans:1,
    expl:'步驟①由□÷12=0.25 → □=0.25×12；步驟②或用分數：0.25=<sup>1</sup>/<sub>4</sub>=<sup>3</sup>/<sub>12</sub>（分子分母同×3）；步驟③□ = <strong class="correct-hl">3</strong>' },
  { id:'6u2e13', text:'在 0.6 和 0.7 之間，分母為 10 的分數有哪個？',
    opts:['<sup>6</sup>/<sub>10</sub>','<sup>7</sup>/<sub>10</sub>','沒有這樣的分數','<sup>65</sup>/<sub>100</sub>'], ans:2,
    expl:'步驟①範圍：0.6 至 0.7 之間（不含端點）；步驟②分母為10的分數：<sup>6</sup>/<sub>10</sub>=0.6（等於下界，不算「之間」）、<sup>7</sup>/<sub>10</sub>=0.7（等於上界，不算「之間」）；步驟③ → <strong class="correct-hl">沒有這樣的分數</strong>' },
  // 練習題 Q8、Q10、Q14
  { id:'6ua11', text:'0.15 化為最簡分數',
    opts:['<sup>1</sup>/<sub>5</sub>','<sup>3</sup>/<sub>20</sub>','<sup>15</sup>/<sub>100</sub>','<sup>3</sup>/<sub>15</sub>'], ans:1,
    expl:'步驟①小數轉分數：0.15=<sup>15</sup>/<sub>100</sub>；步驟②求GCF：15和100的最大公因數=5；步驟③÷5化最簡：= <strong class="correct-hl"><sup>3</sup>/<sub>20</sub></strong>' },
  { id:'6ua14', text:'比較：<sup>9</sup>/<sub>10</sub> 和 <sup>14</sup>/<sub>17</sub> 哪個較大？',
    opts:['<sup>9</sup>/<sub>10</sub> 較大','<sup>14</sup>/<sub>17</sub> 較大','兩者相等','無法比較'], ans:0,
    expl:'步驟①統一化小數：<sup>9</sup>/<sub>10</sub>=0.9；<sup>14</sup>/<sub>17</sub>=14÷17≈0.82；步驟②比較：0.9>0.82；步驟③ → <strong class="correct-hl"><sup>9</sup>/<sub>10</sub> 較大</strong>' },
  { id:'6ua19', text:'大眾基金 0.08，青苗會 0.15，綠地球 <sup>7</sup>/<sub>50</sub>，哪個獲捐款最多？',
    opts:['大眾基金','青苗會','綠地球','三者相等'], ans:1,
    expl:'步驟①統一化小數：大眾基金=0.08；青苗會=0.15；<sup>7</sup>/<sub>50</sub>=7÷50=0.14；步驟②比較：0.15>0.14>0.08；步驟③最多 = <strong class="correct-hl">青苗會（0.15）</strong>' },
  { id:'6ua20', text:'三間機構合共捐款（0.08 + 0.15 + <sup>7</sup>/<sub>50</sub>）化最簡分數是？',
    opts:['<sup>3</sup>/<sub>10</sub>','<sup>37</sup>/<sub>100</sub>','<sup>9</sup>/<sub>25</sub>','<sup>2</sup>/<sub>5</sub>'], ans:1,
    expl:'步驟①統一化小數：0.08+0.15+<sup>7</sup>/<sub>50</sub>=0.08+0.15+0.14=0.37；步驟②0.37=<sup>37</sup>/<sub>100</sub>；步驟③37和100的GCF=1，已是最簡 → <strong class="correct-hl"><sup>37</sup>/<sub>100</sub></strong>' },
],

book6ua3: [
  // 題型①：直接求平均數（例1–5）
  { id:'6u3e01', text:'9、4、17 三個數的平均數是多少？',
    opts:['8','9','10','11'], ans:2,
    expl:'步驟①公式：平均數=總和÷個數；步驟②求總和：9+4+17=30；步驟③÷個數：30÷3 = <strong class="correct-hl">10</strong>' },
  { id:'6ua22', text:'30、0、13、25 的平均數是多少？（注意 0 也計入個數）',
    opts:['14','15','16','17'], ans:3,
    expl:'步驟①注意：0 也算一個數，共有 4 個數；步驟②求總和：30+0+13+25=68；步驟③平均=68÷4 = <strong class="correct-hl">17</strong>' },
  { id:'6u3e02', text:'7、7.5、8、0、9<sup>1</sup>/<sub>2</sub> 的平均數是多少？（取至十分位）',
    opts:['6.2','6.3','6.4','6.5'], ans:2,
    expl:'步驟①化帶分數：9<sup>1</sup>/<sub>2</sub>=9.5；步驟②注意：0 也計入個數，共 5 個；步驟③總和：7+7.5+8+0+9.5=32；步驟④平均=32÷5 = <strong class="correct-hl">6.4</strong>' },
  { id:'6u3e03', text:'34、72.6、34、34、72.6、72.6 的平均數是多少？',
    opts:['52.3','53.3','54.3','55.3'], ans:1,
    expl:'步驟①識別規律：34 出現 3 次，72.6 出現 3 次；步驟②計算：34×3=102，72.6×3=217.8；步驟③總和=319.8；步驟④平均=319.8÷6 = <strong class="correct-hl">53.3</strong>' },
  { id:'6u3e04', text:'86、74、90、68、92 分，平均分是多少？',
    opts:['80分','81分','82分','83分'], ans:2,
    expl:'步驟①求總和：86+74+90+68+92=410；步驟②個數=5；步驟③平均=410÷5 = <strong class="correct-hl">82 分</strong>' },
  // 題型②：求缺失的數（例1–5）
  { id:'6ua23', text:'3 個數平均 4.8，其中兩個是 2.9 和 0，第三個是多少？',
    opts:['10.5','11.0','11.5','12.0'], ans:2,
    expl:'步驟①求總和：平均×個數=4.8×3=14.4；步驟②減去已知兩數：14.4−2.9−0=11.5；步驟③第三個數 = <strong class="correct-hl">11.5</strong>' },
  { id:'6ua24', text:'4 個數平均 9，已知 7.16、8.8、15.75，被塗污的數是多少？',
    opts:['3.19','4.29','5.19','6.29'], ans:1,
    expl:'步驟①求總和：9×4=36；步驟②減去三個已知數：36−7.16−8.8−15.75；步驟③=36−31.71 = <strong class="correct-hl">4.29</strong>' },
  { id:'6ua27', text:'4 次英文小測平均 46.5 分，已知兩次是 46 分和 44 分，第三四次分數相同，各是多少分？',
    opts:['46分','47分','48分','49分'], ans:2,
    expl:'步驟①求總和：46.5×4=186；步驟②已知兩次：46+44=90；步驟③第三四次之和：186−90=96；步驟④各一次：96÷2 = <strong class="correct-hl">48 分</strong>' },
  { id:'6ua25', text:'小提琴班 5 人平均 8.2 歲，其中兩人 8 歲、兩人 9 歲，餘下一人幾歲？',
    opts:['6歲','7歲','8歲','9歲'], ans:1,
    expl:'步驟①求總和：8.2×5=41；步驟②減去四位已知：8×2+9×2=16+18=34；步驟③餘下一人：41−34 = <strong class="correct-hl">7 歲</strong>' },
  { id:'6u3e05', text:'5 個數的平均數是 7，其中四個數之和是 26，第五個數是多少？',
    opts:['7','8','9','10'], ans:2,
    expl:'步驟①求總和：平均×個數=7×5=35；步驟②四個數之和已知=26；步驟③第五個數=35−26 = <strong class="correct-hl">9</strong>' },
  // 題型③：加入／移走後求平均（例1–3）
  { id:'6ua26', text:'5 隻狗平均 2.5 kg，加入 1 隻 3 kg 後，新平均是多少 kg？（取至十分位）',
    opts:['2.4 kg','2.5 kg','2.6 kg','2.7 kg'], ans:2,
    expl:'步驟①原 5 隻總重：2.5×5=12.5 kg；步驟②加入後總重：12.5+3=15.5 kg；步驟③新平均：15.5÷6=2.583...≈ <strong class="correct-hl">2.6 kg</strong>（取至十分位）' },
  { id:'6u3e06', text:'班上原有 10 名學生，平均身高 142 cm，加入 2 名各 150 cm 的新生後，新平均身高約是多少？（取至十分位）',
    opts:['142.3 cm','143.0 cm','143.3 cm','144.0 cm'], ans:2,
    expl:'步驟①原來總和：142×10=1420 cm；步驟②新加 2 人：150×2=300 cm；步驟③新總和：1420+300=1720 cm；步驟④新平均：1720÷12≈ <strong class="correct-hl">143.3 cm</strong>' },
  { id:'6u3e07', text:'6 個數的平均數是 8，移去其中一個數 9 後，剩下 5 個數的平均是多少？',
    opts:['7.2','7.4','7.6','7.8'], ans:3,
    expl:'步驟①原 6 個數總和：8×6=48；步驟②移走 9 後新總和：48−9=39；步驟③5 個數的新平均：39÷5 = <strong class="correct-hl">7.8</strong>' },
  // 題型④：從平均數判斷條件（例1–3）
  { id:'6ua28', text:'數學科第二次 36 分、第三次 40 分，其餘兩次均滿分 50 分，平均最高可達多少分？',
    opts:['42分','43分','44分','45分'], ans:2,
    expl:'步驟①「最高可達」→ 其餘兩次取最高分 50；步驟②四次總和：50+50+36+40=176；步驟③平均：176÷4 = <strong class="correct-hl">44 分</strong>' },
  { id:'6u3e08', text:'3 次測驗的平均分要達 60 分，前兩次分別得 55 分和 48 分，第三次至少要得多少分？',
    opts:['67分','72分','77分','82分'], ans:2,
    expl:'步驟①需要的總分：60×3=180 分；步驟②前兩次之和：55+48=103 分；步驟③第三次最少：180−103 = <strong class="correct-hl">77 分</strong>' },
  { id:'6u3e09', text:'4 個數的平均數是 12，其中一個數是 18，其餘三個數的平均數是多少？',
    opts:['7.5','10','12','30'], ans:1,
    expl:'步驟①四個數的總和：12×4=48；步驟②其餘三個數的總和：48−18=30；步驟③其餘三個數的平均數：30÷3 = <strong class="correct-hl">10</strong>' },
  // 練習題 Q16
  { id:'6ua21', text:'5 個數的平均數是 7，這 5 個數的總和是多少？',
    opts:['25','30','35','40'], ans:2,
    expl:'步驟①公式：總和=平均×個數；步驟②代入：7×5 = <strong class="correct-hl">35</strong>（此題求總和，不是求平均！）' },
],

/* ── 小學數學新思維 6上B：百分數‧對稱‧容量和體積 ── */
book6ub5: [
  // ── 基礎題（詳細講解版）──
  { id:'6ub01', text:'計算：6.3 × 2.5 = ?',
    opts:['13.5','14.25','15.75','16.8'], ans:2,
    expl:'步驟①先化整數乘：63 × 25 = 1575；步驟②計算小數位數：6.3（1位）+2.5（1位）= 共2位；步驟③1575 ÷ 100 = <strong class="correct-hl">15.75</strong>' },
  { id:'6ub02', text:'計算：9.6 ÷ 0.08 = ?',
    opts:['12','1.2','120','1200'], ans:2,
    expl:'步驟①除數有小數→分子分母同乘100消去小數點；步驟②9.6÷0.08=960÷8 = <strong class="correct-hl">120</strong>' },
  { id:'6ub03', text:'一件衫打七五折，售 $270，原價是多少？',
    opts:['$320','$340','$360','$380'], ans:2,
    expl:'步驟①打七五折=售價是原價的75%；步驟②設原價=x：x×75%=270；步驟③x=270÷0.75 = <strong class="correct-hl">$360</strong>' },
  { id:'6ub04', text:'成本 $200，售出 $260，利潤率是多少？',
    opts:['25%','28%','30%','32%'], ans:2,
    expl:'步驟①利潤=售價−成本=260−200=$60；步驟②利潤率=利潤÷成本×100%；步驟③=60÷200×100% = <strong class="correct-hl">30%</strong>' },
  { id:'6ub05', text:'$4000 存款，年利率 2.5%，存 2 年利息是多少？',
    opts:['$160','$180','$200','$220'], ans:2,
    expl:'步驟①公式：利息=本金×年利率×年數；步驟②代入：4000×2.5%×2=4000×0.025×2；步驟③= <strong class="correct-hl">$200</strong>' },
  { id:'6ub06', text:'化簡比 0.6 : 0.8',
    opts:['2:3','3:4','4:5','6:8'], ans:1,
    expl:'步驟①兩邊同乘10消去小數：0.6:0.8=6:8；步驟②同除最大公因數（÷2）化至最簡：= <strong class="correct-hl">3:4</strong>' },
  { id:'6ub07', text:'甲:乙 = 2:7，合共 $270，乙有多少？',
    opts:['$140','$180','$210','$240'], ans:2,
    expl:'步驟①總份數=2+7=9份；步驟②每份=270÷9=$30；步驟③乙佔7份=7×30 = <strong class="correct-hl">$210</strong>' },
  { id:'6ub08', text:'某數的 35% 是 63，這個數是多少？',
    opts:['160','170','180','200'], ans:2,
    expl:'步驟①設該數為x：x×35%=63；步驟②x=63÷0.35=6300÷35 = <strong class="correct-hl">180</strong>' },
  { id:'6ub09', text:'$720 按 3:2:1 分給三人，最少的一份是多少？',
    opts:['$100','$120','$140','$160'], ans:1,
    expl:'步驟①總份數=3+2+1=6份；步驟②每份=720÷6=$120；步驟③最少的一份（1份）=1×$120 = <strong class="correct-hl">$120</strong>' },
  { id:'6ub10', text:'某班 45 人，60% 是女生，男生有多少人？',
    opts:['15','17','18','20'], ans:2,
    expl:'步驟①女生=45×60%=45×0.6=27人；步驟②男生=總人數−女生=45−27 = <strong class="correct-hl">18人</strong>' },
  { id:'6ub11', text:'貨品先減價 20%，再加價 20%，最終售價是原價的多少？',
    opts:['96%','98%','100%','102%'], ans:0,
    expl:'步驟①減20%→乘0.8；步驟②再加20%→乘1.2；步驟③最終倍數=0.8×1.2=0.96→原價的 <strong class="correct-hl">96%</strong>（陷阱：先減後加並非100%，實際虧損4%！）' },
  { id:'6ub12', text:'地圖上 3 cm 代表實際 6 km，地圖比例尺是？',
    opts:['1:20000','1:200000','1:2000000','1:20000000'], ans:1,
    expl:'步驟①統一單位：6 km=6×100000 cm=600000 cm；步驟②比例尺=圖上:實際=3:600000；步驟③化最簡 = <strong class="correct-hl">1:200000</strong>' },

  // ── 單元五：百分數 模擬練習題 ──
  { id:'6ubp01', text:'8% 化為最簡分數',
    opts:['<sup>2</sup>/<sub>25</sub>','<sup>4</sup>/<sub>50</sub>','<sup>1</sup>/<sub>12</sub>','<sup>8</sup>/<sub>100</sub>'], ans:0,
    expl:'步驟①去%，寫成分數：8% = <sup>8</sup>/<sub>100</sub>；步驟②化最簡（÷4）：<sup>8</sup>/<sub>100</sub> → <strong class="correct-hl"><sup>2</sup>/<sub>25</sub></strong>（<sup>4</sup>/<sub>50</sub> 只化一半，不是最簡！）' },
  { id:'6ubp02', text:'16.5% 化為最簡分數',
    opts:['<sup>33</sup>/<sub>100</sub>','<sup>33</sup>/<sub>200</sub>','<sup>165</sup>/<sub>1000</sub>','<sup>17</sup>/<sub>100</sub>'], ans:1,
    expl:'步驟①分子含小數，同乘 10 使分子成整數：16.5% → <sup>165</sup>/<sub>1000</sub>；步驟②化最簡（÷5）：= <strong class="correct-hl"><sup>33</sup>/<sub>200</sub></strong>' },
  { id:'6ubp03', text:'706% 化為最簡帶分數',
    opts:['7<sup>3</sup>/<sub>100</sub>','7<sup>6</sup>/<sub>100</sub>','7<sup>3</sup>/<sub>50</sub>','70<sup>3</sup>/<sub>50</sub>'], ans:2,
    expl:'步驟①：706% = <sup>706</sup>/<sub>100</sub> = 7<sup>6</sup>/<sub>100</sub>；步驟②化簡分數部分（÷2）：<sup>6</sup>/<sub>100</sub> = <sup>3</sup>/<sub>50</sub>；答 = <strong class="correct-hl">7<sup>3</sup>/<sub>50</sub></strong>' },
  { id:'6ubp04', text:'0.2% 化為最簡分數',
    opts:['<sup>1</sup>/<sub>50</sub>','<sup>1</sup>/<sub>500</sub>','<sup>2</sup>/<sub>100</sub>','<sup>1</sup>/<sub>5</sub>'], ans:1,
    expl:'步驟①分子有小數，同乘 10：0.2% → <sup>2</sup>/<sub>1000</sub>；步驟②化最簡（÷2）：= <strong class="correct-hl"><sup>1</sup>/<sub>500</sub></strong>（陷阱：<sup>1</sup>/<sub>50</sub> 是 2% 的答案！）' },
  { id:'6ubp05', text:'<sup>9</sup>/<sub>20</sub> 化為百分數',
    opts:['40%','42%','45%','48%'], ans:2,
    expl:'步驟①方法：分子÷分母×100%；步驟②9÷20=0.45；步驟③0.45×100% = <strong class="correct-hl">45%</strong>' },
  { id:'6ubp06', text:'<sup>3</sup>/<sub>125</sub> 化為百分數',
    opts:['2%','2.4%','2.5%','3%'], ans:1,
    expl:'步驟①分子÷分母：3÷125=0.024；步驟②化百分數：0.024×100% = <strong class="correct-hl">2.4%</strong>（即2<sup>2</sup>/<sub>5</sub>%）' },
  { id:'6ubp07', text:'1<sup>3</sup>/<sub>25</sub> 化為百分數',
    opts:['103%','104%','112%','113%'], ans:2,
    expl:'步驟①整數部分1=100%；步驟②分數部分：3÷25×100%=12%；步驟③合計=100%+12% = <strong class="correct-hl">112%</strong>（陷阱：103%是誤以為<sup>3</sup>/<sub>25</sub>=3%！）' },
  { id:'6ubp08', text:'124% 化為小數',
    opts:['12.4','1.24','0.124','0.0124'], ans:1,
    expl:'步驟①方法：去%再÷100（小數點左移2位）；步驟②124÷100 = <strong class="correct-hl">1.24</strong>' },
  { id:'6ubp09', text:'0.68% 化為小數',
    opts:['0.68','0.068','0.0068','0.00068'], ans:2,
    expl:'步驟①方法：去%再÷100（小數點左移2位）；步驟②在0.68基礎上再左移2位→0.0068；步驟③答 <strong class="correct-hl">0.0068</strong>（陷阱：0.068只移了一位！）' },
  { id:'6ubp10', text:'7<sup>4</sup>/<sub>5</sub>% 化為小數',
    opts:['0.78','0.078','7.8','0.0078'], ans:1,
    expl:'步驟①化成純小數%：7<sup>4</sup>/<sub>5</sub>% = 7.8%；步驟②÷ 100（左移 2 位）：7.8 → 0.078；答 <strong class="correct-hl">0.078</strong>' },
  { id:'6ubp11', text:'0.096 化為百分數',
    opts:['0.96%','9.6%','96%','9.06%'], ans:1,
    expl:'步驟①方法：小數×100加%（小數點右移2位）；步驟②0.096×100=9.6；步驟③答 <strong class="correct-hl">9.6%</strong>' },
  { id:'6ubp12', text:'7.008 化為百分數',
    opts:['70.08%','700.8%','7.008%','70.8%'], ans:1,
    expl:'步驟①方法：小數×100加%（小數點右移2位）；步驟②7.008×100=700.8；步驟③答 <strong class="correct-hl">700.8%</strong>' },
  { id:'6ubp13', text:'以下哪項數值最小？A：5.2%　B：15.2%　C：52%　D：15.2÷100',
    opts:['A（5.2%）','B（15.2%）','C（52%）','D（15.2÷100）'], ans:0,
    expl:'步驟①統一化小數：A=5.2%=0.052，B=15.2%=0.152，C=52%=0.52，D=15.2÷100=0.152；步驟②比較：0.052最小 → <strong class="correct-hl">A（0.052）</strong>' },
  { id:'6ubp14', text:'由大至小排列：6.9，609%，6<sup>8</sup>/<sub>9</sub>',
    opts:['6.9 &gt; 6<sup>8</sup>/<sub>9</sub> &gt; 609%','609% &gt; 6.9 &gt; 6<sup>8</sup>/<sub>9</sub>','6<sup>8</sup>/<sub>9</sub> &gt; 6.9 &gt; 609%','6.9 &gt; 609% &gt; 6<sup>8</sup>/<sub>9</sub>'], ans:0,
    expl:'步驟①統一化小數：609%=6.09，6<sup>8</sup>/<sub>9</sub>≈6.889，6.9=6.9；步驟②由大至小：6.9&gt;6.889&gt;6.09 → <strong class="correct-hl">6.9 &gt; 6<sup>8</sup>/<sub>9</sub> &gt; 609%</strong>' },
  { id:'6ubp15', text:'吉祥物得票：熊貓隊長33%，小熊貓妹妹<sup>6</sup>/<sub>25</sub>，刺蝟博士0.43。由少至多排列？',
    opts:['熊貓＜小熊貓＜刺蝟','小熊貓＜熊貓＜刺蝟','刺蝟＜熊貓＜小熊貓','小熊貓＜刺蝟＜熊貓'], ans:1,
    expl:'步驟①統一化小數：<sup>6</sup>/<sub>25</sub>=0.24，33%=0.33，0.43；步驟②由少至多：0.24&lt;0.33&lt;0.43 → <strong class="correct-hl">小熊貓妹妹＜熊貓隊長＜刺蝟博士</strong>' },
  { id:'6ubp16', text:'吉祥物得票：熊貓隊長33%，小熊貓妹妹<sup>6</sup>/<sub>25</sub>，刺蝟博士0.43。哪款最有可能當選（得票最多）？',
    opts:['熊貓隊長（33%）','小熊貓妹妹（<sup>6</sup>/<sub>25</sub>）','刺蝟博士（0.43）','無法判斷'], ans:2,
    expl:'步驟①三者化小數：刺蝟博士0.43，熊貓隊長0.33，小熊貓妹妹0.24；步驟②0.43最大 → <strong class="correct-hl">刺蝟博士</strong>最多票，最有可能當選' },
  { id:'6ubp17', text:'書法展：楷書佔44%。44% 化為最簡分數是？',
    opts:['<sup>11</sup>/<sub>25</sub>','<sup>22</sup>/<sub>50</sub>','<sup>44</sup>/<sub>100</sub>','<sup>11</sup>/<sub>50</sub>'], ans:0,
    expl:'步驟①44%=<sup>44</sup>/<sub>100</sub>；步驟②求44和100的最大公因數=4；步驟③÷4化最簡 = <strong class="correct-hl"><sup>11</sup>/<sub>25</sub></strong>（<sup>22</sup>/<sub>50</sub>未完全化簡！）' },
  { id:'6ubp18', text:'行書和草書各佔<sup>7</sup>/<sub>25</sub>，合共佔幾%？',
    opts:['28%','48%','56%','64%'], ans:2,
    expl:'步驟①<sup>7</sup>/<sub>25</sub>化%：7÷25×100%=28%；步驟②行書+草書=28%+28% = <strong class="correct-hl">56%</strong>' },
  { id:'6ubp19', text:'以下哪個數在 1.4 和 103% 之間？',
    opts:['A（10.2）','B（125%）','C（13.5%）','D（150%）'], ans:1,
    expl:'步驟①確定範圍：103%=1.03，範圍是1.03至1.4；步驟②逐項判斷：A=10.2（太大），B=125%=1.25（✓），C=13.5%=0.135（太小），D=150%=1.5（太大）；步驟③ → <strong class="correct-hl">B（125%）</strong>' },
  { id:'6ubp20', text:'★÷7 化百分數比50%大但比70%小，★是哪個整數？',
    opts:['3','4','5','3和4均可'], ans:1,
    expl:'步驟①建不等式：50%&lt;★÷7&lt;70%；步驟②兩邊×7：3.5&lt;★&lt;4.9；步驟③整數只有 <strong class="correct-hl">4</strong>（驗算：4÷7≈57.1%，在50%至70%之間 ✓）' },

  // ── 單元五：百分數 加大題庫 ──
  { id:'6ubp21', text:'<sup>56</sup>/<sub>200</sub> 化為百分數',
    opts:['2.8%','28%','56%','280%'], ans:1,
    expl:'步驟①方法：分子÷分母×100%；步驟②56÷200×100%=5600÷200 = <strong class="correct-hl">28%</strong>（技巧：分母200時，分子÷2即得%）' },
  { id:'6ubp22', text:'<sup>5</sup>/<sub>16</sub> 化為百分數',
    opts:['31%','31.25%','32%','31.5%'], ans:1,
    expl:'步驟①分子÷分母：5÷16=0.3125；步驟②×100% = <strong class="correct-hl">31.25%</strong>（即31<sup>1</sup>/<sub>4</sub>%）' },
  { id:'6ubp23', text:'已知 <sup>17</sup>/<sub>80</sub> = 21.25%，則 <sup>17</sup>/<sub>800</sub> = ？',
    opts:['0.2125%','2.125%','21.25%','212.5%'], ans:1,
    expl:'步驟①觀察：分母80→800，即分母×10；步驟②分母×10→百分數÷10；步驟③21.25%÷10 = <strong class="correct-hl">2.125%</strong>' },
  { id:'6ubp24', text:'7<sup>3</sup>/<sub>5</sub>% 化為小數',
    opts:['0.76','0.076','7.6','0.0076'], ans:1,
    expl:'步驟①化純小數%：7<sup>3</sup>/<sub>5</sub>% = 7.6%；步驟②÷100（左移 2 位）：7.6 → <strong class="correct-hl">0.076</strong>' },
  { id:'6ubp25', text:'4人答對率：子浩85%，詠珊80%，海晴<sup>4</sup>/<sub>5</sub>，柏然<sup>7</sup>/<sub>8</sub>。哪兩人答對率相同？',
    opts:['子浩=詠珊','詠珊=海晴','子浩=海晴','詠珊=柏然'], ans:1,
    expl:'步驟①統一化小數：子浩=85%=0.85，詠珊=80%=0.8，海晴=<sup>4</sup>/<sub>5</sub>=0.8，柏然=<sup>7</sup>/<sub>8</sub>=0.875；步驟②詠珊=海晴=0.8 → <strong class="correct-hl">詠珊=海晴</strong>相同' },
  { id:'6ubp26', text:'車廂100人，普通車卡59人，餐車卡12人，頭等車卡乘客佔幾%？',
    opts:['19%','23%','29%','31%'], ans:2,
    expl:'步驟①頭等人數=100−59−12=29人；步驟②佔百分率=29÷100×100% = <strong class="correct-hl">29%</strong>' },
  { id:'6ubp27', text:'1 米絲帶用了 42%，用了多少厘米？',
    opts:['0.42 cm','4.2 cm','42 cm','420 cm'], ans:2,
    expl:'步驟①統一單位：1米=100厘米；步驟②用了=100×42%=100×0.42 = <strong class="correct-hl">42厘米</strong>' },
  { id:'6ubp28', text:'手工紙 100 張，用了 18 張，餘下佔全部的幾%？',
    opts:['18%','28%','72%','82%'], ans:3,
    expl:'步驟①餘下=100−18=82張；步驟②佔百分率=82÷100×100% = <strong class="correct-hl">82%</strong>' },
  { id:'6ubp29', text:'100 格方格紙已塗 28 格，再塗多少格使着色達 61%？',
    opts:['27格','28格','33格','39格'], ans:2,
    expl:'步驟①目標着色格數=100×61%=61格；步驟②現有28格；步驟③需再塗=61−28 = <strong class="correct-hl">33格</strong>' },
  { id:'6ubp30', text:'432% 等於全體的多少倍？',
    opts:['0.432倍','4.32倍','43.2倍','432倍'], ans:1,
    expl:'步驟①432%化小數：432÷100=4.32；步驟②即全體的 <strong class="correct-hl">4.32倍</strong>（百分數可大於100%，代表超過1個全體）' },

],

/* ── 6上B 單元六：對稱 ── */
book6ub6: [
  { id:'6ubs01', text:'正三角形（等邊三角形）有多少條對稱軸？',
    opts:['1條','2條','3條','4條'], ans:2,
    expl:'步驟①規律：正n邊形有n條對稱軸；步驟②正三角形n=3；步驟③每頂點至對邊中點各一條，共 <strong class="correct-hl">3條</strong>' },
  { id:'6ubs02', text:'長方形有多少條對稱軸？',
    opts:['1條','2條','3條','4條'], ans:1,
    expl:'步驟①找長方形對稱軸：橫向中線1條，縱向中線1條；步驟②共 <strong class="correct-hl">2條</strong>（陷阱：對角線不是對稱軸！）' },
  { id:'6ubs03', text:'正六邊形有多少條對稱軸？',
    opts:['4條','5條','6條','8條'], ans:2,
    expl:'步驟①規律：正 n 邊形有 n 條對稱軸；步驟②正六邊形 n=6，共 6 條；步驟③細分：3條連對頂點＋3條連對邊中點 = <strong class="correct-hl">6條</strong>' },
  { id:'6ubs04', text:'平行四邊形有多少條對稱軸？',
    opts:['0條','1條','2條','4條'], ans:0,
    expl:'步驟①嘗試沿各方向對摺平行四邊形；步驟②任何方向都不能完全重合；步驟③所以 <strong class="correct-hl">0條</strong>（陷阱：常誤答2條！）' },
  { id:'6ubs05', text:'圓形有多少條對稱軸？',
    opts:['4條','8條','12條','無限條'], ans:3,
    expl:'步驟①圓形的對稱軸是直徑；步驟②直徑可沿任意方向畫，有無限多條；步驟③所以對稱軸有 <strong class="correct-hl">無限條</strong>' },
  { id:'6ubs06', text:'以下哪種多邊形有最多對稱軸？',
    opts:['直角梯形','正方形','等腰直角三角形','不等邊三角形'], ans:1,
    expl:'步驟①列出各圖形對稱軸：直角梯形=0條，正方形=4條，等腰直角三角形=1條，不等邊三角形=0條；步驟②最多的是 <strong class="correct-hl">正方形（4條）</strong>' },
  { id:'6ubs07', text:'P=4條、Q=0條、R=3條、S=1條、T=無限條。子聰選3個軸對稱圖形，對稱軸分別1、3、4條，他選了哪3個？',
    opts:['P、Q、S','P、R、S','Q、R、T','R、S、T'], ans:1,
    expl:'步驟①需要對稱軸各1條、3條、4條；步驟②對照已知：S=1條，R=3條，P=4條；步驟③三者均是軸對稱圖形 → <strong class="correct-hl">P、R、S</strong>' },
  { id:'6ubs08', text:'圖形頂點距垂直對稱軸 3 格，另一側對應點距對稱軸幾格？',
    opts:['1格','2格','3格','6格'], ans:2,
    expl:'步驟①對稱性質：對應點與對稱軸的距離相等；步驟②原點距軸3格 → 對應點也距軸 <strong class="correct-hl">3格</strong>（在軸的另一側）' },
  { id:'6ubs09', text:'正方形紙對摺 2 次成小正方形，在原來四個角疊在一起的那一角剪去一個小正方形，展開後會怎樣？',
    opts:['中央1個缺口','每個角各有1個方形缺口','只有對角2個缺口','只有1個缺口'], ans:1,
    expl:'步驟①對摺2次=紙變成4層，原來的四個角疊在一起；步驟②剪一次=四個角同時各剪去一個小正方形；步驟③展開後每個角都有缺口 → <strong class="correct-hl">每個角各有1個方形缺口</strong>' },
  { id:'6ubs10', text:'5個設計對稱軸條數：A=1，B=2，C=？，D=0，E=4，平均=2條。C有多少條？',
    opts:['1條','2條','3條','5條'], ans:2,
    expl:'步驟①總和=平均×個數=2×5=10；步驟②已知A+B+D+E=1+2+0+4=7；步驟③C=10−7 = <strong class="correct-hl">3條</strong>' },
  { id:'6ubs11', text:'菱形有多少條對稱軸？',
    opts:['0條','1條','2條','4條'], ans:2,
    expl:'步驟①菱形四邊等長；步驟②沿兩條對角線方向對摺均能完全重合；步驟③共 <strong class="correct-hl">2條</strong>對稱軸（陷阱：易誤答4條！）' },
  { id:'6ubs12', text:'正五邊形有多少條對稱軸？',
    opts:['3條','4條','5條','6條'], ans:2,
    expl:'步驟①規律：正n邊形有n條對稱軸；步驟②正五邊形n=5；步驟③每頂點至對邊中點各一條，共 <strong class="correct-hl">5條</strong>' },

],

/* ── 6上B 單元七：容量和體積 ── */
book6ub7: [
  { id:'6ubv01', text:'3 L = ? cm³',
    opts:['300','3000','30000','300000'], ans:1,
    expl:'步驟①換算關係：1 L = 1000 cm³（L換cm³要×1000）；步驟②計算：3 × 1000 = <strong class="correct-hl">3000 cm³</strong>' },
  { id:'6ubv02', text:'2746 cm³ = ? L',
    opts:['0.2746','2.746','27.46','274.6'], ans:1,
    expl:'步驟①換算方向：cm³ → L，要÷1000（單位變大，數字變小）；步驟②計算：2746÷1000 = <strong class="correct-hl">2.746 L</strong>' },
  { id:'6ubv03', text:'43 m³ = ? L',
    opts:['430','4300','43000','430000'], ans:2,
    expl:'步驟①換算關係：1 m³ = 1000 L（m³換L要×1000）；步驟②計算：43 × 1000 = <strong class="correct-hl">43000 L</strong>' },
  { id:'6ubv04', text:'長方體盒長20cm、闊10cm、高15cm，容量是多少mL？',
    opts:['2500 mL','3000 mL','3200 mL','4000 mL'], ans:1,
    expl:'步驟①公式：容量 = 長 × 闊 × 高；步驟②代入：20 × 10 × 15 = 3000 cm³；步驟③換算：1 cm³ = 1 mL → <strong class="correct-hl">3000 mL</strong>' },
  { id:'6ubv05', text:'長方體盒長20cm、闊10cm、高15cm，注入1800mL水，水深多少cm？',
    opts:['7 cm','8 cm','9 cm','10 cm'], ans:2,
    expl:'步驟①公式：水深 = 水量 ÷ 底面積；步驟②底面積 = 20 × 10 = 200 cm²；步驟③水深 = 1800 ÷ 200 = <strong class="correct-hl">9 cm</strong>' },
  { id:'6ubv06', text:'哪個容器容量最大？A：12×6×8　B：6×9×12　C：正方體邊長8　D：7×10×8',
    opts:['A（576 cm³）','B（648 cm³）','C（512 cm³）','D（560 cm³）'], ans:1,
    expl:'步驟①分別計算各容量：A=12×6×8=576，B=6×9×12=648，C=8³=512，D=7×10×8=560；步驟②比較大小：648最大 → <strong class="correct-hl">B（648 cm³）</strong>' },
  { id:'6ubv07', text:'膠盒外部20×16×16cm，四邊和底各厚2cm，容量是多少mL？',
    opts:['2304 mL','2560 mL','2688 mL','3072 mL'], ans:2,
    expl:'步驟①求內部尺寸（四邊各厚2cm，兩邊各減）：長=20−2−2=16，闊=16−2−2=12，高=16−2=14（底板只減一次）；步驟②容量 = 16 × 12 × 14 = <strong class="correct-hl">2688 mL</strong>' },
  { id:'6ubv08', text:'膠盒容量2688mL，注入5120mL水，水會否溢出？',
    opts:['不會（5120&lt;2688）','會（5120&gt;2688）','不會（5120&lt;3000）','無法判斷'], ans:1,
    expl:'步驟①比較注水量與容量：注水量 5120 mL，容量 2688 mL；步驟②5120 &gt; 2688，超出容量 → <strong class="correct-hl">水會溢出</strong>' },
  { id:'6ubv09', text:'量杯讀數180mL含8粒相同波子，取走6粒後讀數降至120mL，量杯內有多少mL水？',
    opts:['80 mL','100 mL','120 mL','140 mL'], ans:1,
    expl:'步驟①取走 6 粒後讀數降：180−120=60 mL，即 6 粒體積=60 mL，每粒=60÷6=10 cm³；步驟②最終杯中剩 2 粒波子；步驟③水量=120−2×10 = <strong class="correct-hl">100 mL</strong>' },
  { id:'6ubv10', text:'量杯初始160mL，放入2粒大鋼珠後214mL，每粒大鋼珠體積多少cm³？',
    opts:['13.5 cm³','22 cm³','27 cm³','54 cm³'], ans:2,
    expl:'步驟①放入2粒鋼珠後水位升高，升高量=鋼珠總體積：214−160=54 mL；步驟②每粒大鋼珠體積 = 54 ÷ 2 = <strong class="correct-hl">27 cm³</strong>' },
  { id:'6ubv11', text:'量杯有160mL水，放入5粒相同的小鋼珠後升至205mL，每粒小鋼珠體積是大鋼珠（27cm³）的幾分之幾？',
    opts:['<sup>1</sup>/<sub>9</sub>','<sup>1</sup>/<sub>6</sub>','<sup>1</sup>/<sub>3</sub>','<sup>1</sup>/<sub>2</sub>'], ans:2,
    expl:'步驟①5粒小珠總體積：205−160=45 mL；步驟②每粒小珠體積：45÷5=9 cm³；步驟③與大珠(27 cm³)之比：9÷27 = <strong class="correct-hl"><sup>1</sup>/<sub>3</sub></strong>' },
  { id:'6ubv12', text:'水箱長40cm闊15cm，放雲石後水位由3.5cm升至5cm，雲石體積多少cm³？',
    opts:['600 cm³','750 cm³','900 cm³','1200 cm³'], ans:2,
    expl:'步驟①水位升高=放入雲石後的增量：5−3.5=1.5 cm；步驟②公式：物體體積=底面積×水位升高；步驟③雲石體積=40×15×1.5 = <strong class="correct-hl">900 cm³</strong>' },
  { id:'6ubv13', text:'正方體水缸邊長0.2m，原水深8cm，放入2座各240cm³假山，新水深多少cm？',
    opts:['8.4 cm','8.6 cm','9.0 cm','9.2 cm'], ans:3,
    expl:'步驟①統一單位：0.2 m=20 cm，底面積=20×20=400 cm²；步驟②假山總體積=240×2=480 cm³；步驟③水位升高=480÷400=1.2 cm；步驟④新水深=8+1.2 = <strong class="correct-hl">9.2 cm</strong>' },
  { id:'6ubv14', text:'木箱外尺寸30×14×7cm，四邊板厚2cm底板厚2cm，容量多少cm³？',
    opts:['900 cm³','1000 cm³','1300 cm³','1820 cm³'], ans:2,
    expl:'步驟①求內部尺寸（四邊各厚2cm）：長=30−2−2=26，闊=14−2−2=10，高=7−2=5（底板只減一次）；步驟②容量 = 26 × 10 × 5 = <strong class="correct-hl">1300 cm³</strong>' },
  { id:'6ubv15', text:'木箱容量1300cm³，已有700mL水，最少放幾粒64cm³玻璃珠才令水溢出？',
    opts:['9粒','10粒','11粒','12粒'], ans:1,
    expl:'步驟①剩餘空間=1300−700=600 cm³；步驟②試驗：600÷64=9餘24，放9粒=9×64=576&lt;600（未溢），放10粒=10×64=640&gt;600（溢出）；步驟③最少放 <strong class="correct-hl">10粒</strong>' },
  { id:'6ubv16', text:'容器25×12×16cm，水半滿（水深8cm），最多放幾個邊長3cm正方體水不溢出？',
    opts:['80個','85個','88個','90個'], ans:2,
    expl:'步驟①剩餘空間（水面以上）=25×12×(16−8)=25×12×8=2400 cm³；步驟②每個正方體體積=3³=27 cm³；步驟③2400÷27=88餘24，有餘數只取整數 → 最多放 <strong class="correct-hl">88個</strong>' },
],

/* ── 小學數學新思維 6下A：百分數的應用‧角和度‧圓周‧速率 ── */
book6da1: [
  // ── 第一部分：百分數的應用 ──
  { id:'6da01', text:'一班有 48 名學生，其中 30 名是女生。女生佔全班的百分之幾？',
    opts:['60%','62.5%','65%','66.7%'], ans:1,
    expl:'步驟①識題型：求A是B的幾%→ A÷B×100%；步驟②代入：30÷48×100%；步驟③計算：30÷48=0.625，×100% = <strong class="correct-hl">62.5%</strong>' },
  { id:'6da02', text:'果汁原價 $40，現售 $34。現售價是原價的百分之幾？',
    opts:['80%','82.5%','85%','87.5%'], ans:2,
    expl:'步驟①公式：現售÷原價×100%；步驟②代入：34÷40×100%；步驟③34÷40=0.85，×100% = <strong class="correct-hl">85%</strong>（已減去15%，所以售價是原價85%）' },
  { id:'6da03', text:'全校 600 名學生，男生佔 45%。男生有多少人？',
    opts:['240人','260人','270人','280人'], ans:2,
    expl:'步驟①識題型：求某數的N%→ 總數×百分數；步驟②代入：600×45%；步驟③=600×0.45 = <strong class="correct-hl">270人</strong>' },
  { id:'6da04', text:'一件衫原價 $250，加價 20% 後售出。售價是多少？',
    opts:['$260','$280','$300','$320'], ans:2,
    expl:'步驟①加價後售價=原價×(100%+增加%)；步驟②代入：250×(100%+20%)=250×120%；步驟③=250×1.2 = <strong class="correct-hl">$300</strong>（陷阱：250+20=$270，沒有乘百分比！）' },
  { id:'6da05', text:'商店有 500 件貨品，上午賣出 40%。上午賣出多少件？',
    opts:['150件','180件','200件','220件'], ans:2,
    expl:'步驟①賣出件數=總數×百分數；步驟②代入：500×40%；步驟③=500×0.4 = <strong class="correct-hl">200件</strong>' },
  { id:'6da06', text:'500 件貨品，上午賣出 40%（即 200 件），下午再賣出餘下的 25%，最後剩多少件？',
    opts:['200件','210件','225件','250件'], ans:2,
    expl:'步驟①上午後餘下：500-200=300件；步驟②下午賣出：300×25%=75件；步驟③最後剩：300-75 = <strong class="correct-hl">225件</strong>' },
  { id:'6da07', text:'李先生月薪 $12000，加薪 12.5%。加薪後每月工資是多少？',
    opts:['$13200','$13400','$13500','$14000'], ans:2,
    expl:'步驟①加薪後=原工資×(100%+12.5%)=12000×112.5%；步驟②12000×1=12000；12000×0.125=1500；步驟③12000+1500 = <strong class="correct-hl">$13500</strong>' },
  { id:'6da08', text:'籃球隊今年贏 18 場，輸 12 場。勝場佔總場次的百分之幾？',
    opts:['55%','60%','62.5%','66%'], ans:1,
    expl:'步驟①求總場次：18+12=30場；步驟②勝場百分比：18÷30×100%；步驟③=0.6×100% = <strong class="correct-hl">60%</strong>（陷阱：誤用18÷12=1.5，那是勝輸比，非百分比！）' },

],

/* ── 6下A 單元二：角和度 ── */
book6da2: [
  { id:'6da09', text:'下列哪個角是反角（Reflex Angle）？',
    opts:['45°','170°','250°','360°'], ans:2,
    expl:'步驟①角的分類：銳角 0°–90°，鈍角 90°–180°，反角 180°–360°（不含端點），周角=360°；步驟②逐項判斷：45°=銳角，170°=鈍角，360°=周角；步驟③250°介於180°至360°之間 → <strong class="correct-hl">250°=反角</strong>' },
  { id:'6da10', text:'三角形三個角的比例為 1:2:3，最大角是多少度？',
    opts:['60°','80°','90°','120°'], ans:2,
    expl:'步驟①三角形內角和=180°；步驟②份數：1+2+3=6份；步驟③每份=180°÷6=30°；步驟④最大角=3×30° = <strong class="correct-hl">90°</strong>（1:2:3的三角形必是直角三角形！）' },
  { id:'6da11', text:'一個角的反角是 295°，此角屬哪種角？',
    opts:['銳角（65°）','直角（90°）','鈍角（115°）','平角（180°）'], ans:0,
    expl:'步驟①本角=360°-反角=360°-295°=65°；步驟②65°介於0°至90°之間 → <strong class="correct-hl">銳角（65°）</strong>' },
  { id:'6da12', text:'四邊形四個角為 90°、85°、110° 和第四角，第四角是多少？',
    opts:['65°','70°','75°','85°'], ans:2,
    expl:'步驟①四邊形內角和=360°；步驟②第四角=360°-90°-85°-110°；步驟③=360°-285° = <strong class="correct-hl">75°</strong>' },
  { id:'6da13', text:'四邊形第四角為 75°，其反角是多少？',
    opts:['265°','275°','285°','295°'], ans:2,
    expl:'步驟①反角公式：反角=360°-本角；步驟②代入：360°-75° = <strong class="correct-hl">285°</strong>（反角必介於180°至360°之間 ✓）' },
  { id:'6da14', text:'等腰三角形頂角是 50°，底角是多少度？',
    opts:['60°','63°','65°','70°'], ans:2,
    expl:'步驟①等腰三角形兩底角相等；步驟②兩底角之和=180°-頂角=180°-50°=130°；步驟③每個底角=130°÷2 = <strong class="correct-hl">65°</strong>' },
  { id:'6da15', text:'角 x 的反角是其本身的 5 倍，求 x。',
    opts:['45°','55°','60°','72°'], ans:2,
    expl:'步驟①設方程：反角=360°-x；步驟②根據題意：360°-x=5x；步驟③移項：360°=6x；步驟④x=360°÷6 = <strong class="correct-hl">60°</strong>；驗算：反角=360°-60°=300°=5×60°✓' },
  { id:'6da16', text:'正五邊形每個內角是多少度？',
    opts:['100°','105°','108°','120°'], ans:2,
    expl:'步驟①公式：正n邊形每個內角=(n-2)×180°÷n；步驟②代入n=5：(5-2)×180°÷5；步驟③=3×180°÷5=540°÷5 = <strong class="correct-hl">108°</strong>' },

],

/* ── 6下A 單元三：圓周 ── */
book6da3: [
  { id:'6da17', text:'圓的直徑是 21 cm，求圓周。（取 π = <sup>22</sup>/<sub>7</sub>）',
    opts:['55 cm','60 cm','66 cm','72 cm'], ans:2,
    expl:'步驟①公式：C=π×d；步驟②代入d=21，π=<sup>22</sup>/<sub>7</sub>；步驟③先算21÷7=3，再×22；C = <strong class="correct-hl">66 cm</strong>' },
  { id:'6da18', text:'圓的圓周是 94.2 m，求半徑。（取 π = 3.14）',
    opts:['10 m','12 m','15 m','20 m'], ans:2,
    expl:'步驟①由C求d：d=C÷π=94.2÷3.14=30 m；步驟②半徑=直徑÷2=30÷2 = <strong class="correct-hl">15 m</strong>' },
  { id:'6da19', text:'半圓的直徑是 14 cm，求半圓形的周界。（取 π = <sup>22</sup>/<sub>7</sub>）',
    opts:['22 cm','28 cm','36 cm','44 cm'], ans:2,
    expl:'步驟①半圓弧長=圓周÷2=<sup>22</sup>/<sub>7</sub>×14÷2=22 cm；步驟②周界=弧+直徑=22+14 = <strong class="correct-hl">36 cm</strong>（陷阱：只答弧長22 cm，忘加直徑14 cm！）' },
  { id:'6da20', text:'車輪半徑 35 cm，向前滾動 11 m，轉了多少圈？（取 π = <sup>22</sup>/<sub>7</sub>）',
    opts:['3圈','4圈','5圈','6圈'], ans:2,
    expl:'步驟①圓周C=2×<sup>22</sup>/<sub>7</sub>×35=220 cm；步驟②統一單位：11 m=1100 cm；步驟③圈數=1100÷220 = <strong class="correct-hl">5圈</strong>' },
  { id:'6da21', text:'在邊長 14 cm 的正方形內，以四個角為圓心各畫一條半徑 7 cm 的四分之一圓弧，求四條弧圍成的圖形的周界。（取 π = <sup>22</sup>/<sub>7</sub>）',
    opts:['44 cm','56 cm','100 cm','144 cm'], ans:0,
    expl:'步驟①四個四分之一圓弧合成一個整圓（直徑=7×2=14 cm）：弧長=π×d=<sup>22</sup>/<sub>7</sub>×14=44 cm；步驟②圖形只由四條弧圍成，正方形四邊不計入周界；答 = <strong class="correct-hl">44 cm</strong>（周界只有圓弧！）' },
  { id:'6da22', text:'鐘錶分針長 7 cm，一小時針尖走多少 cm？（取 π = <sup>22</sup>/<sub>7</sub>）',
    opts:['22 cm','36 cm','44 cm','56 cm'], ans:2,
    expl:'步驟①分針一小時轉一整圈；步驟②C=2×π×r=2×<sup>22</sup>/<sub>7</sub>×7；步驟③=2×22 = <strong class="correct-hl">44 cm</strong>（半徑=分針長=7 cm）' },
  { id:'6da23', text:'複合圖形：長方形（長 20 cm，闊 7 cm）兩端各接一個半圓，求周界。（取 π = <sup>22</sup>/<sub>7</sub>）',
    opts:['56 cm','58 cm','62 cm','66 cm'], ans:2,
    expl:'步驟①兩個半圓合為一整圓，直徑=闊=7 cm；C=<sup>22</sup>/<sub>7</sub>×7=22 cm；步驟②周界=兩條長邊+整圓周=20+20+22 = <strong class="correct-hl">62 cm</strong>（兩個寬邊被半圓替代，不計入！）' },

],

/* ── 6下A 單元四：速率 ── */
book6da4: [
  { id:'6da24', text:'2 小時 24 分鐘等於多少分鐘？',
    opts:['120分鐘','134分鐘','144分鐘','150分鐘'], ans:2,
    expl:'步驟①小時化分鐘：2小時=2×60=120分鐘；步驟②加上分鐘：120+24 = <strong class="correct-hl">144分鐘</strong>' },
  { id:'6da25', text:'貨車行駛 195 km，用了 2.5 小時，求平均速率（km/h）。',
    opts:['68 km/h','72 km/h','78 km/h','80 km/h'], ans:2,
    expl:'步驟①公式：速率=路程÷時間；步驟②代入：195÷2.5；步驟③=1950÷25 = <strong class="correct-hl">78 km/h</strong>' },
  { id:'6da26', text:'小明以 1.5 m/s 步行了 8 分鐘，走了多少米？',
    opts:['540 m','600 m','720 m','800 m'], ans:2,
    expl:'步驟①換算時間：8分鐘=8×60=480秒；步驟②公式：路程=速率×時間；步驟③1.5×480 = <strong class="correct-hl">720 m</strong>（陷阱：誤用1.5×8=12，忘換算秒！）' },
  { id:'6da27', text:'甲地到乙地 360 km，飛機以 480 km/h 飛行，需時多少分鐘？',
    opts:['40分鐘','45分鐘','50分鐘','60分鐘'], ans:1,
    expl:'步驟①時間=路程÷速率=360÷480=0.75小時；步驟②化分鐘：0.75×60 = <strong class="correct-hl">45分鐘</strong>' },
  { id:'6da28', text:'子明 8:15 出發以 60 m/min 步行，8:45 到達學校。學校距家多少米？',
    opts:['1200 m','1500 m','1800 m','2100 m'], ans:2,
    expl:'步驟①步行時間：8:45-8:15=30分鐘；步驟②路程=速率×時間=60×30 = <strong class="correct-hl">1800 m</strong>' },
],

/* ── 小學數學新思維 6下B：單元五 簡易方程 ── */
book6db5: [
  { id:'6db5-01', text:'解方程：<sup>3</sup>/<sub>4</sub>k + 2 = <sup>1</sup>/<sub>2</sub>k + 5，k = ？',
    opts:['k = 8','k = 12','k = 16','k = 20'], ans:1,
    expl:'步驟①兩邊乘 4 消分母：3k + 8 = 2k + 20；步驟②移項：3k − 2k = 20 − 8；步驟③k = <strong class="correct-hl">12</strong>' },
  { id:'6db5-02', text:'解方程：4(3p − 1) = 2(p + 10)，p = ？',
    opts:['p = 2','p = 2.4','p = 3','p = 4'], ans:1,
    expl:'步驟①展開括號：12p − 4 = 2p + 20；步驟②移項：10p = 24；步驟③p = 24 ÷ 10 = <strong class="correct-hl">2.4</strong>' },
  { id:'6db5-03', text:'解方程：(n − 1.5) ÷ 0.6 = 2<sup>1</sup>/<sub>2</sub>，n = ？',
    opts:['n = 1.5','n = 2.5','n = 3','n = 4'], ans:2,
    expl:'步驟①將 2<sup>1</sup>/<sub>2</sub> 化成小數：2.5；步驟②兩邊 ×0.6：n − 1.5 = 2.5 × 0.6 = 1.5；步驟③n = 1.5 + 1.5 = <strong class="correct-hl">3</strong>' },
  { id:'6db5-04', text:'如果 F × (36% + 4%) = 2，求 3F − 1 的值。',
    opts:['9','11','14','17'], ans:2,
    expl:'步驟①化簡括號：F × 40% = 2；步驟②解 F：F = 2 ÷ 40% = 5；步驟③代入：3×5 − 1 = <strong class="correct-hl">14</strong>' },
  { id:'6db5-05', text:'以下哪道方程的解最大？',
    opts:['4W + 2W = 3','x÷3 + x÷6 = 5','20t − 12t = 4','9y − 5y = 2'], ans:1,
    expl:'步驟①逐一求解：A: W=0.5；B: 通分得 <sup>1</sup>/<sub>2</sub>x=5，x=10；C: t=0.5；D: y=0.5；步驟②比較四個解；步驟③最大解 x = <strong class="correct-hl">10（答案 B）</strong>' },
  { id:'6db5-06', text:'解方程：24p − 18p = <sup>2</sup>/<sub>3</sub>，p = ？',
    opts:['<sup>1</sup>/<sub>18</sub>','<sup>1</sup>/<sub>9</sub>','<sup>1</sup>/<sub>6</sub>','4'], ans:1,
    expl:'步驟①合併同類項：6p = <sup>2</sup>/<sub>3</sub>；步驟②分數 ÷ 整數：p = <sup>2</sup>/<sub>3</sub> × <sup>1</sup>/<sub>6</sub> = <sup>2</sup>/<sub>18</sub>；步驟③化簡：p = <strong class="correct-hl"><sup>1</sup>/<sub>9</sub></strong>' },
  { id:'6db5-07', text:'解方程：5 + P × 25% = 7，若 Q = 2P，求 Q + 3。',
    opts:['P=6，Q+3=15','P=8，Q+3=19','P=8，Q+3=21','P=10，Q+3=23'], ans:1,
    expl:'步驟①解 P：P × 25% = 2，P = 2 ÷ 25% = 8；步驟②求 Q：Q = 2×8 = 16；步驟③Q + 3 = <strong class="correct-hl">19</strong>' },
  { id:'6db5-08', text:'每人分 4 本剩 11 本，每人分 5 本缺 4 本，學生有多少人？書本共多少本？',
    opts:['13人，63本','15人，71本','16人，75本','20人，91本'], ans:1,
    expl:'步驟①設學生 y 人，兩種分法書本總數相等：4y + 11 = 5y − 4；步驟②解：y = <strong class="correct-hl">15 人</strong>；步驟③書本：4×15 + 11 = <strong class="correct-hl">71 本</strong>' },
  { id:'6db5-09', text:'長方形的長比闊多 6 cm，周界是 52 cm，求長方形的面積。',
    opts:['120 cm²','140 cm²','160 cm²','180 cm²'], ans:2,
    expl:'步驟①設闊 = w，長 = w+6，周界：2(w + w+6) = 52；步驟②4w = 40，w = 10，長 = 16；步驟③面積 = 10 × 16 = <strong class="correct-hl">160 cm²</strong>' },
  { id:'6db5-10', text:'相簿 72% 是彩色，黑白相片有 56 張，彩色比黑白多多少張？',
    opts:['總數200，相差84張','總數200，相差88張','總數220，相差90張','總數180，相差76張'], ans:1,
    expl:'步驟①黑白佔：100% − 72% = 28%；設總數 = y，y × 28% = 56，y = 200 張；步驟②彩色：144 張；步驟③相差：144 − 56 = <strong class="correct-hl">88 張</strong>' },
  { id:'6db5-11', text:'三姐弟年齡和 30 歲，哥比妹大 2 歲，妹比弟大 5 歲，三人各多少歲？',
    opts:['哥11、妹9、弟4','哥12、妹10、弟8','哥13、妹11、弟6','哥14、妹12、弟4'], ans:2,
    expl:'步驟①設妹 = y，哥 = y+2，弟 = y−5；步驟②列式：(y+2) + y + (y−5) = 30，y = 11；步驟③哥 = <strong class="correct-hl">13 歲</strong>，妹 = <strong class="correct-hl">11 歲</strong>，弟 = <strong class="correct-hl">6 歲</strong>' },
  { id:'6db5-12', text:'梯形上底 10 cm，高 18 cm，面積與邊長 24 cm 的正方形相同，求梯形下底。',
    opts:['42 cm','48 cm','54 cm','60 cm'], ans:2,
    expl:'步驟①正方形面積：24×24 = 576 cm²；步驟②設下底 = y，梯形方程：(10+y)×18÷2 = 576，9(10+y) = 576，10+y = 64；步驟③y = <strong class="correct-hl">54 cm</strong>' },
  { id:'6db5-13', text:'超市有員工 80 人，<sup>3</sup>/<sub>4</sub> 是女員工，加聘若干名女員工後女員工佔 80%，求加聘人數。',
    opts:['10人','15人','20人','25人'], ans:2,
    expl:'步驟①原女員工：80 × <sup>3</sup>/<sub>4</sub> = 60 人；步驟②設加聘 x 人：(60+x)÷(80+x) = 80%，交叉相乘：5(60+x) = 4(80+x)；步驟③300+5x = 320+4x，x = <strong class="correct-hl">20 人</strong>' },
  { id:'6db5-14', text:'圓形花圃圓周 44 m（π = <sup>22</sup>/<sub>7</sub>），求半徑及面積。',
    opts:['半徑7m，面積146m²','半徑7m，面積154m²','半徑14m，面積616m²','半徑3.5m，面積38.5m²'], ans:1,
    expl:'步驟①設半徑 r，圓周：2r × <sup>22</sup>/<sub>7</sub> = 44，r = 7 m；步驟②面積 = πr² = 7×7×<sup>22</sup>/<sub>7</sub>；步驟③面積 = <strong class="correct-hl">154 m²</strong>' },
],

/* ── 小學數學新思維 6下B：單元六 圓面積 ── */
book6db6: [
  { id:'6db6-01', text:'圓形水池直徑 28 m，求水池的面積。（π = <sup>22</sup>/<sub>7</sub>）',
    opts:['308 m²','616 m²','1232 m²','2464 m²'], ans:1,
    expl:'步驟①求半徑：28 ÷ 2 = 14 m；步驟②面積 = πr² = 14×14×<sup>22</sup>/<sub>7</sub>；步驟③面積 = <strong class="correct-hl">616 m²</strong>' },
  { id:'6db6-02', text:'圓形地毯圓周 62.8 m（π = 3.14），求地毯的半徑及面積。',
    opts:['半徑5m，面積78.5m²','半徑10m，面積314m²','半徑20m，面積1256m²','半徑10m，面積628m²'], ans:1,
    expl:'步驟①由圓周求半徑：2r × 3.14 = 62.8，r = 62.8 ÷ 6.28 = 10 m；步驟②面積 = πr² = 10×10×3.14；步驟③面積 = <strong class="correct-hl">314 m²</strong>' },
  { id:'6db6-03', text:'正方形邊長等於圓形直徑，均為 28 cm（π = <sup>22</sup>/<sub>7</sub>），求圓面積及正方形四角的陰影面積。',
    opts:['圓面積616，陰影100 cm²','圓面積616，陰影168 cm²','圓面積308，陰影476 cm²','圓面積1232，陰影448 cm²'], ans:1,
    expl:'步驟①圓半徑 = 14，圓面積 = 14×14×<sup>22</sup>/<sub>7</sub> = 616 cm²；步驟②正方形面積 = 28×28 = 784 cm²；步驟③陰影 = 784 − 616 = <strong class="correct-hl">168 cm²</strong>' },
  { id:'6db6-04', text:'圓形 A 半徑 5 cm，圓形 B 半徑是 A 的 3 倍（π = 3.14），求 B 的面積及 B 是 A 的幾倍。',
    opts:['235.5 cm²，3倍','706.5 cm²，9倍','2826 cm²，9倍','78.5 cm²，3倍'], ans:1,
    expl:'步驟①圓 B 半徑 = 5×3 = 15 cm；步驟②圓 B 面積 = 15×15×3.14 = <strong class="correct-hl">706.5 cm²</strong>；步驟③半徑擴大 n 倍，面積擴大 n²：3² = <strong class="correct-hl">9 倍</strong>' },
  { id:'6db6-05', text:'正方形木板邊長 20 cm，從中割出 4 個最大的相同圓形（2×2 排列），求剩下木板的面積。（π = 3.14）',
    opts:['68.6 cm²','86 cm²','114 cm²','157 cm²'], ans:1,
    expl:'步驟①2×2 排列，每圓直徑 = 20÷2 = 10 cm，半徑 = 5；步驟②4 個圓面積：4×5×5×3.14 = 314 cm²；步驟③剩下：400 − 314 = <strong class="correct-hl">86 cm²</strong>' },
  { id:'6db6-06', text:'扇形圓心角 270°，半徑 14 cm，求扇形面積。（π = <sup>22</sup>/<sub>7</sub>）',
    opts:['154 cm²','308 cm²','462 cm²','616 cm²'], ans:2,
    expl:'步驟①整圓面積 = 14×14×<sup>22</sup>/<sub>7</sub> = 616 cm²；步驟②扇形佔比 = 270° ÷ 360° = <sup>3</sup>/<sub>4</sub>；步驟③扇形面積 = 616 × <sup>3</sup>/<sub>4</sub> = <strong class="correct-hl">462 cm²</strong>' },
  { id:'6db6-07', text:'師傅從 66 cm × 14 cm 的長方形木板上割出 3 個最大的圓形，求剩下木板的面積。（π = <sup>22</sup>/<sub>7</sub>）',
    opts:['231 cm²','308 cm²','462 cm²','616 cm²'], ans:2,
    expl:'步驟①闊 14 cm 限制圓的大小：直徑 = 14，半徑 = 7；步驟②3 個圓面積：3×7×7×<sup>22</sup>/<sub>7</sub> = 462 cm²；步驟③剩下：66×14 − 462 = 924 − 462 = <strong class="correct-hl">462 cm²</strong>' },
],

custom: []
};

/* ════════════════════════════════════════════════
   MODULE META
   ════════════════════════════════════════════════ */
const MOD_NAMES = {
  integer:'整數運算礁區', fraction:'分數珊瑚礁', decimal:'小數潛水艙',
  percent:'百份數（混合）', pct_a:'百分數和分數互化', pct_b:'百份數和小數互化',
  pct_c:'比較百份數、分數、小數', pct_d:'混合題',
  ratio:'比例珊瑚海',  algebra:'代數深溝',
  shape:'圖形寶藏室',    speed:'速率洋流道',   word:'文字題岩洞',
  data:'數據觀測站',    tsa:'呈分試挑戰',     wrong:'錯題重溫礁',
  mental:'混合速算特訓',
  book6ua1:'6上A① 小數除法', book6ua2:'6上A② 小數分數',
  book6ua3:'6上A③ 平均數',
  book6ub5:'6上B⑤ 百分數', book6ub6:'6上B⑥ 對稱', book6ub7:'6上B⑦ 容量和體積',
  book6da1:'6下A① 百分數的應用', book6da2:'6下A② 角和度',
  book6da3:'6下A③ 圓周', book6da4:'6下A④ 速率',
  book6db5:'6下B⑤ 簡易方程', book6db6:'6下B⑥ 圓面積'
};
const MOD_ICONS = {
  integer:'🔢', fraction:'🍕', decimal:'🔡',
  percent:'🌊', pct_a:'💯', pct_b:'🔡', pct_c:'⚖️', pct_d:'🌊',
  ratio:'⚖️',
  algebra:'🔤', shape:'📐',   speed:'🐬',    word:'📝',   data:'📈',
  tsa:'🎯',    wrong:'🦀',   mental:'⚡',
  book6ua1:'➗', book6ua2:'🔄', book6ua3:'📊',
  book6ub5:'💯', book6ub6:'🔁', book6ub7:'🧊',
  book6da1:'📊', book6da2:'📐', book6da3:'⭕', book6da4:'🚀',
  book6db5:'✏️', book6db6:'⭕'
};
const MOD_XP = {
  integer:8, fraction:10, decimal:8,
  percent:10, pct_a:10, pct_b:10, pct_c:10, pct_d:10,
  ratio:10,
  algebra:10, shape:10, speed:10, word:12, data:8, tsa:15, wrong:12, mental:12,
  book6ua1:10, book6ua2:10, book6ua3:10,
  book6ub5:10, book6ub6:10, book6ub7:10,
  book6da1:10, book6da2:10, book6da3:10, book6da4:10,
  book6db5:10, book6db6:10
};
/* 入面有幾個單元嘅方塊：進度＝入面所有單元加埋 */
const HUB_MODS = {
  pct:     ['pct_a','pct_b','pct_c','pct_d'],
  book6ua: ['book6ua1','book6ua2','book6ua3'],
  book6ub: ['book6ub5','book6ub6','book6ub7'],
  book6da: ['book6da1','book6da2','book6da3','book6da4'],
  book6db: ['book6db5','book6db6']
};
const LV_THRESHOLDS = [0,100,250,450,700,1000,1400,1900,2500,3200,4000];

/* ════════════════════════════════════════════════
   GAME STATE
   ════════════════════════════════════════════════ */
let gs = {
  name: '',
  xp: 0, coins: 0, level: 1,
  streak: 0, lastLoginDate: '',
  dailyClaimed: false,
  sfx: true,
  pin: '1234',
  progress: {},   // { moduleKey: { done:N, correct:N } }
  wrongQ: [],     // [{ id, mod, q, ans, expl }]
  globalTimerMode: 0,  // 0=off 1=45s 2=30s
};

/* ════════════════════════════════════════════════
   QUIZ STATE
   ════════════════════════════════════════════════ */
let qs = {
  mod: '', questions: [], idx: 0,
  sessionXP: 0, sessionCoins: 0, sessionCorrect: 0,
  combo: 0, timerMode: 0, timerInterval: null, timerLeft: 0,
  answered: false
};

/* ════════════════════════════════════════════════
   INIT
   ════════════════════════════════════════════════ */
function init(){
  loadState();
  spawnLoadBubbles();
  const go = ()=>{
    showScreen('screen-dashboard');
    updateUI();
    checkStreak();
    _booted = true;
  };
  const cloud = window.CLOUD;                           // 登入＋揀人（cloud-ui.js）；未設定就照舊直接入主頁
  setTimeout(()=>{ cloud ? cloud.start(go) : go(); }, cloud && cloud.quick() ? 300 : 2800);
}

/* ════════════════════════════════════════════════
   PERSISTENCE
   ════════════════════════════════════════════════ */
function loadState(){
  try{
    const s = localStorage.getItem('hinson_math_gs');
    if(s) Object.assign(gs, JSON.parse(s));
    // load custom QB
    const cq = localStorage.getItem('hinson_math_custom');
    if(cq) QB.custom = JSON.parse(cq);
  }catch(e){}
}
function saveState(){
  try{
    localStorage.setItem('hinson_math_gs', JSON.stringify(gs));
    localStorage.setItem('hinson_math_custom', JSON.stringify(QB.custom));
  }catch(e){}
}

/* ════════════════════════════════════════════════
   DAILY ACTIVITY TRACKER
   ════════════════════════════════════════════════ */
let _booted    = false;                                // 開場動畫完咗未（未載入存檔之前唔好更新連續日數）
let _appOpenTs = document.hidden ? 0 : Date.now();      // 0＝收埋咗（鎖機／去咗第二個 App），唔計使用時間
let _hiddenAt  = document.hidden ? Date.now() : 0;
let _awayLog   = [];                                   // 收埋咗嘅時段，計練習用時要減返
function _awayMs(from,to){ return _awayLog.reduce((s,[a,b])=>s+Math.max(0,Math.min(b,to)-Math.max(a,from)),0); }
function _todayKey(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function _fmtHM(ts){ const d=new Date(ts); return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; }
function getDailyLog(){ try{ return JSON.parse(localStorage.getItem('hinson_daily_log')||'{}'); }catch(e){ return {}; } }
function _saveDailyLog(log){ try{ localStorage.setItem('hinson_daily_log',JSON.stringify(log)); }catch(e){} }
function logSession(name, icon, done, correct, startTs){
  const log=getDailyLog(); const k=_todayKey();
  if(!log[k]) log[k]={sessions:[],appMins:0};
  const end=Date.now(), start=startTs||end-60000;
  const mins=Math.max(1,Math.round((end-start-_awayMs(start,end))/60000));
  log[k].sessions.push({name,icon:icon||'📚',done,correct,time:_fmtHM(startTs||Date.now()),mins});
  const keys=Object.keys(log).sort(); if(keys.length>30) delete log[keys[0]];
  _saveDailyLog(log);
}
function _flushAppTime(){
  if(!_appOpenTs || !_booted) return;                   // 未入到主頁（開場、揀人）唔計
  const mins=Math.floor((Date.now()-_appOpenTs)/60000);
  if(mins<1){ return; }
  const log=getDailyLog(); const k=_todayKey();
  if(!log[k]) log[k]={sessions:[],appMins:0};
  log[k].appMins=(log[k].appMins||0)+mins;
  _saveDailyLog(log);
  _appOpenTs=Date.now();
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){ _flushAppTime(); _appOpenTs=0; _hiddenAt=Date.now(); return; }
  _appOpenTs=Date.now();
  if(_hiddenAt){ _awayLog.push([_hiddenAt,Date.now()]); if(_awayLog.length>50) _awayLog.shift(); _hiddenAt=0; }
  if(_booted) checkStreak();                           // 過咗半夜先返嚟：更新連續日數同每日獎勵
});
window.addEventListener('beforeunload',_flushAppTime);
setInterval(_flushAppTime, 5*60*1000);

/* ════════════════════════════════════════════════
   SCREEN MANAGEMENT
   ════════════════════════════════════════════════ */
/* 係成頁（body）捲動，唔係 .screen 自己捲，所以要成頁捲返去最頂 */
function scrollTopAll(){
  window.scrollTo(0,0);
  document.body.scrollTop=0;
  document.documentElement.scrollTop=0;
}
function showScreen(id){
  const el = document.getElementById(id);
  const same = !!el && el.classList.contains('active');   // 同一個畫面重新整理（例如移除一條錯題）：留喺原位
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  if(el){ el.classList.add('active'); if(!same){ el.scrollTop=0; scrollTopAll(); } }
}

/* ════════════════════════════════════════════════
   UI UPDATE
   ════════════════════════════════════════════════ */
function updateUI(){
  document.getElementById('s-xp').textContent    = gs.xp;
  document.getElementById('s-coins').textContent = gs.coins;
  document.getElementById('s-lv').textContent    = gs.level;
  document.getElementById('streak-count').textContent = gs.streak;
  document.getElementById('player-name-display').textContent = gs.name || '深海探險家';

  // XP bar
  const lv  = gs.level;
  const cur = gs.xp - LV_THRESHOLDS[Math.min(lv-1, LV_THRESHOLDS.length-1)];
  const need= (LV_THRESHOLDS[Math.min(lv, LV_THRESHOLDS.length-1)] || 9999) - LV_THRESHOLDS[Math.min(lv-1, LV_THRESHOLDS.length-1)];
  const maxed = lv >= LV_THRESHOLDS.length;             // 最高等級：冇下一級
  const pct = maxed ? 100 : Math.min(100, Math.round(cur/need*100));
  document.getElementById('xp-fill').style.width = pct+'%';
  document.getElementById('xp-label').textContent = maxed ? `${gs.xp} XP · 最高等級` : `${gs.xp} XP → Lv.${lv+1}`;

  // Module progress bars
  Object.keys(QB).forEach(key=>{
    if(key==='custom') return;
    const bar = document.getElementById('pb-'+key);
    if(!bar) return;
    const p = gs.progress[key]||{done:0};               // 冇做過（或者啱啱清除咗資料）＝0
    const total = QB[key].length;
    const pct = total>0 ? Math.round(p.done/total*100) : 0;
    bar.style.width = pct+'%';
  });
  Object.keys(HUB_MODS).forEach(hub=>{
    const bar = document.getElementById('pb-hub-'+hub);
    if(!bar) return;
    let done=0, total=0;
    HUB_MODS[hub].forEach(k=>{ const n=QB[k].length, p=gs.progress[k]||{done:0}; total+=n; done+=Math.min(p.done,n); });
    bar.style.width = (total>0 ? Math.round(done/total*100) : 0)+'%';
  });

  // Daily button
  const db = document.getElementById('daily-btn');
  if(db) db.disabled = gs.dailyClaimed;

  // Global timer button
  const gtb = document.getElementById('global-timer-btn');
  if(gtb){
    const labels = ['⏱ 計時：關','⏱ 計時：45s','⏱ 計時：30s'];
    gtb.textContent = labels[gs.globalTimerMode||0];
    gtb.dataset.mode = gs.globalTimerMode||0;
  }
  if(window.CLOUD) CLOUD.paint();                       // 頭像、名、轉玩家
}

/* ════════════════════════════════════════════════
   STREAK CHECK
   ════════════════════════════════════════════════ */
function checkStreak(){
  const today = new Date().toDateString();
  if(gs.lastLoginDate === today) return;
  const yesterday = new Date(Date.now()-86400000).toDateString();
  if(gs.lastLoginDate === yesterday){
    gs.streak++;
  } else {
    gs.streak = 1;
  }
  gs.lastLoginDate = today;
  gs.dailyClaimed  = false;
  saveState();
  updateUI();
}

/* ════════════════════════════════════════════════
   MODULE LAUNCH
   ════════════════════════════════════════════════ */
function buildMentalQuiz(){
  const subs = ['sq','add','mul','dec','pair','conv','ratio'];
  let sel = [];
  for(const sub of subs){
    const pool = shuffle(QB.mental.filter(q=>q.sub===sub));
    sel.push(...pool.slice(0, 2));
  }
  return shuffle(sel);
}

function launchModule(key){
  if(key === 'wrong'){
    showWrongList();
    return;
  }

  let pool = [];
  let adaptiveData = null;
  if(key === 'mental'){
    pool = buildMentalQuiz();
  } else if(key === 'tsa'){
    pool = shuffle([...QB.tsa, ...QB.custom.filter(q=>q.mod==='tsa')]).slice(0, 10);
  } else {
    // 家長加嘅「百分率」自訂題（mod:'percent'）放喺百份數④混合題
    const raw = [...(QB[key]||[]), ...QB.custom.filter(q=>q.mod===key || (key==='pct_d' && q.mod==='percent'))];
    // Adaptive mode: QB has cat fields → pick 1 from each cat + 1 extra
    if(raw.length > 0 && raw[0].cat){
      const cats = [...new Set(raw.map(q=>q.cat))];
      const bycat = {};
      cats.forEach(c => { bycat[c] = shuffle(raw.filter(q=>q.cat===c)); });
      const usedIds = new Set();
      const picked = [];
      cats.forEach(c => {
        if(bycat[c].length){ picked.push(bycat[c][0]); usedIds.add(bycat[c][0].id); }
      });
      // 1 extra from random cat
      const extraCat = cats[Math.floor(Math.random()*cats.length)];
      const extraPool = bycat[extraCat].filter(q=>!usedIds.has(q.id));
      if(extraPool.length){ picked.push(extraPool[0]); usedIds.add(extraPool[0].id); }
      pool = shuffle(picked);
      adaptiveData = { raw, bycat, cats, usedIds };
    } else {
      pool = shuffle(raw).slice(0, 10);
    }
  }

  if(!pool.length){
    alert('此海域暫無題目！請在家長專區加入題目。');
    return;
  }

  const initTimer = gs.globalTimerMode || 0;
  qs = {
    mod: key, questions: pool, idx: 0,
    sessionXP: 0, sessionCoins: 0, sessionCorrect: 0,
    combo: 0, timerMode: initTimer, timerInterval: null, timerLeft: 0,
    answered: false, startTs: Date.now(),
    _adaptive: adaptiveData
  };

  document.getElementById('quiz-mod-name').textContent = MOD_NAMES[key] || key;
  document.getElementById('qlive-xp').textContent   = '0';
  document.getElementById('qlive-coins').textContent = '0';
  const timerLabels = ['⏱ 關','⏱ 45s','⏱ 30s'];
  document.getElementById('timer-toggle-btn').textContent = timerLabels[initTimer];
  if(initTimer > 0) document.getElementById('timer-wrap').classList.remove('hidden');
  else              document.getElementById('timer-wrap').classList.add('hidden');
  document.getElementById('combo-badge').classList.add('hidden');

  showScreen('screen-quiz');
  renderQuestion();
}

/* ════════════════════════════════════════════════
   RENDER QUESTION
   ════════════════════════════════════════════════ */
function renderQuestion(){
  const q = qs.questions[qs.idx];
  qs.answered = false;

  document.getElementById('quiz-prog').textContent = `${qs.idx+1} / ${qs.questions.length}`;
  document.getElementById('q-num-tag').textContent = `第 ${qs.idx+1} 題`;

  // Module type tag
  const tag = document.getElementById('q-type-tag');
  tag.textContent = q.tag || ((MOD_ICONS[qs.mod]||'') + ' ' + (MOD_NAMES[qs.mod]||''));

  // Context panel
  const pp = document.getElementById('passage-panel');
  const pt = document.getElementById('passage-text');
  if(q.context){
    pp.classList.remove('hidden');
    pt.innerHTML = renderFrac(q.context);
  } else {
    pp.classList.add('hidden');
  }

  document.getElementById('q-text').innerHTML = renderFrac(q.text);

  // hide fill section
  document.getElementById('fill-section').classList.add('hidden');
  document.getElementById('fill-input').value = '';

  // hide result + teacher
  document.getElementById('result-banner').classList.add('hidden');
  document.getElementById('teacher-panel').classList.add('hidden');

  // Build options
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';

  if(q.type === 'input'){
    grid.classList.add('hidden');
    document.getElementById('fill-section').classList.remove('hidden');
    setTimeout(()=>document.getElementById('fill-input').focus(),200);
  } else {
    grid.classList.remove('hidden');
    const letters = ['A','B','C','D'];
    q.opts.forEach((opt,i)=>{
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${renderFrac(opt)}`;
      btn.onclick = ()=>checkAnswer(i);
      grid.appendChild(btn);
    });
  }

  // Timer
  if(qs.timerMode === 1) startTimer(45);
  else if(qs.timerMode === 2) startTimer(30);

  scrollTopAll();
}

/* ════════════════════════════════════════════════
   ANSWER CHECKING
   ════════════════════════════════════════════════ */
/* 全形數字／標點（iPad 中文鍵盤）當半形計；1,000 嘅千位逗號唔計 */
function normAnswer(s){
  return String(s).replace(/[！-～]/g, c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0))
    .replace(/。/g,'.').replace(/\s*\/\s*/g,'/').replace(/(\d),(?=\d{3}(?!\d))/g,'$1').trim();
}
function isAnswerCorrect(input, expected){
  const inp = normAnswer(input);
  const exp = normAnswer(expected);
  const stripPct = s => s.replace(/%/g,'').trim();
  const i = stripPct(inp), e = stripPct(exp);
  const fracRe = /^(\d+)\/(\d+)$/;
  const fi = fracRe.exec(i), fe = fracRe.exec(e);
  if(fi || fe){
    const v1 = fi ? parseInt(fi[1])/parseInt(fi[2]) : parseFloat(i);
    const v2 = fe ? parseInt(fe[1])/parseInt(fe[2]) : parseFloat(e);
    if(!isNaN(v1) && !isNaN(v2)) return Math.abs(v1-v2) < 0.0001;
  }
  const n1 = parseFloat(i), n2 = parseFloat(e);
  if(!isNaN(n1) && !isNaN(n2)) return Math.abs(n1-n2) < 0.0001;
  return i.toLowerCase() === e.toLowerCase();
}

function checkAnswer(idx){
  if(qs.answered) return;
  qs.answered = true;
  stopTimer();

  const q = qs.questions[qs.idx];
  let isCorrect;
  if(idx === 'correct')      isCorrect = true;
  else if(idx === 'wrong')   isCorrect = false;
  else if(idx === -99)       isCorrect = false;
  else                       isCorrect = (idx === q.ans);

  // Disable MCQ options (input questions have no opts)
  if(q.type !== 'input'){
    document.querySelectorAll('.opt-btn').forEach((btn,i)=>{
      btn.disabled = true;
      if(i === q.ans) btn.classList.add('correct');
      else if(i === idx && !isCorrect) btn.classList.add('wrong');
    });
  } else {
    document.getElementById('fill-section').classList.add('hidden');   // 跳過／夠鐘都要收起輸入格
  }

  // Result banner
  const banner = document.getElementById('result-banner');
  const icon   = document.getElementById('result-icon');
  const msg    = document.getElementById('result-msg');
  const earn   = document.getElementById('result-earn');
  banner.classList.remove('hidden');

  if(isCorrect){
    qs.combo++;
    qs.sessionCorrect++;
    const baseXP = MOD_XP[qs.mod] || 10;
    const comboBonus = qs.combo >= 3 ? Math.floor(baseXP*0.5) : 0;
    const timerBonus = qs.timerLeft > 20 ? 3 : 0;
    const totalXP    = baseXP + comboBonus + timerBonus;
    const coins      = Math.floor(totalXP/2);

    qs.sessionXP     += totalXP;
    qs.sessionCoins  += coins;
    document.getElementById('qlive-xp').textContent    = qs.sessionXP;
    document.getElementById('qlive-coins').textContent = qs.sessionCoins;

    icon.textContent = '✅';
    msg.textContent  = isCorrect ? (qs.combo>=3?'🔥 連擊答對！':'答對了！🎉') : '';
    earn.textContent = `+${totalXP} XP  +${coins} 🐚${comboBonus?'  🔥 連擊獎勵':''}`;

    if(qs.combo>=3){
      const cb = document.getElementById('combo-badge');
      cb.textContent = `🔥 ${qs.combo}連擊！`;
      cb.classList.remove('hidden');
    }

    if(gs.sfx) playBeep(880,0.1,'sine');
    spawnParticles(true);

    if(qs.timerLeft > 20){
      document.getElementById('timer-bonus').classList.remove('hidden');
    }
  } else {
    qs.combo = 0;
    document.getElementById('combo-badge').classList.add('hidden');
    icon.textContent = '❌';
    msg.textContent  = '答錯了！看看解題吧 👇';
    earn.textContent = '';
    if(gs.sfx) playBeep(220,0.15,'sawtooth');

    // Adaptive: insert 2 remedial questions of same cat (once per cat per session)
    if(qs._adaptive && q.cat){
      if(!qs._remedialDone) qs._remedialDone = new Set();
      if(!qs._remedialDone.has(q.cat)){
        qs._remedialDone.add(q.cat);
        const ad = qs._adaptive;
        const remedials = (ad.bycat[q.cat]||[])
          .filter(r => !ad.usedIds.has(r.id))
          .slice(0,2);
        remedials.forEach(r => { qs.questions.push(r); ad.usedIds.add(r.id); });
      }
    }

    // Add to wrong list
    if(!gs.wrongQ.find(w=>w.id===q.id)){
      const wrongAns = q.type==='input' ? String(q.ans) : (q.opts ? q.opts[q.ans] : String(q.ans));
      gs.wrongQ.push({ id:q.id, mod:qs.mod, q:q.text, ans:wrongAns, expl:q.expl||'' });
      if(gs.wrongQ.length>100) gs.wrongQ.shift();
    }
  }

  // Teacher panel
  const tp = document.getElementById('teacher-panel');
  const tb = document.getElementById('teacher-body');
  const ww = document.getElementById('wrong-why');
  tp.classList.remove('hidden');
  const fallback = isCorrect ? '很好！答案正確。'
    : `正確答案是：<strong class="correct-hl">${q.type==='input' ? q.ans : (q.opts ? q.opts[q.ans] : q.ans)}</strong>`;
  tb.innerHTML  = renderFrac(formatExpl(q.expl || fallback));
  ww.innerHTML  = '';

  // Progress
  if(!gs.progress[qs.mod]) gs.progress[qs.mod] = { done:0, correct:0 };
  gs.progress[qs.mod].done++;
  if(isCorrect) gs.progress[qs.mod].correct++;

  saveState();
}

function submitFill(){
  if(qs.answered) return;
  const val = document.getElementById('fill-input').value.trim();
  if(!val){ alert('請填寫答案'); return; }

  const q = qs.questions[qs.idx];
  const correct = isAnswerCorrect(val, q.ans);
  // 題目要求寫分數／化最簡：數值啱但寫法未啱，提示再改（唔當錯，亦唔當啱）
  if(correct && /^\d+\/\d+$/.test(q.ans)){
    const m = /^(\d+)\/(\d+)$/.exec(normAnswer(val));
    if(!m){ alert('數值正確，但這題要寫成分數（格式：a/b），再試一次！'); return; }
    if(/最簡/.test(q.text) && gcd(+m[1],+m[2])>1){ alert('數值正確，但未化至最簡，再約分一次！'); return; }
  }
  document.getElementById('fill-section').classList.add('hidden');
  checkAnswer(correct ? 'correct' : 'wrong');
}

/* ════════════════════════════════════════════════
   ADVANCE / END QUIZ
   ════════════════════════════════════════════════ */
function advanceQ(){
  document.getElementById('timer-bonus').classList.add('hidden');
  qs.idx++;
  if(qs.idx >= qs.questions.length){
    endQuiz();
  } else {
    renderQuestion();
  }
}

function endQuiz(){
  if(qs.ended) return;                                  // 已經結算過（例如完成後再撳 Enter）：唔好重複加分
  qs.ended = true;
  stopTimer();
  logSession(MOD_NAMES[qs.mod]||qs.mod, MOD_ICONS[qs.mod]||'📚', qs.questions.length, qs.sessionCorrect, qs.startTs);
  addXP(qs.sessionXP);
  addCoins(qs.sessionCoins);

  const ds = document.getElementById('done-stats');
  ds.innerHTML = `
    <div class="done-row"><span class="done-row-label">答題數</span><span class="done-row-val">${qs.questions.length}</span></div>
    <div class="done-row"><span class="done-row-label">答對數</span><span class="done-row-val">${qs.sessionCorrect}</span></div>
    <div class="done-row"><span class="done-row-label">正確率</span><span class="done-row-val">${Math.round(qs.sessionCorrect/qs.questions.length*100)}%</span></div>
    <div class="done-row"><span class="done-row-label">獲得XP</span><span class="done-row-val">+${qs.sessionXP} 💎</span></div>
    <div class="done-row"><span class="done-row-label">獲得貝殼</span><span class="done-row-val">+${qs.sessionCoins} 🐚</span></div>
  `;
  openModal('modal-done');
  updateUI();
}

function retryModule(){
  closeModal('modal-done');
  launchModule(qs.mod);
}

/* ════════════════════════════════════════════════
   XP / COINS / LEVEL
   ════════════════════════════════════════════════ */
function addXP(amt){
  const prevLv = gs.level;
  gs.xp += amt;
  while(gs.level < LV_THRESHOLDS.length && gs.xp >= LV_THRESHOLDS[gs.level]){
    gs.level++;
  }
  if(gs.level > prevLv){
    document.getElementById('new-lv').textContent = gs.level;
    openModal('modal-levelup');
  }
  saveState();
}
function addCoins(amt){
  gs.coins += amt;
  saveState();
}

/* ════════════════════════════════════════════════
   TIMER
   ════════════════════════════════════════════════ */
function cycleTimer(){
  qs.timerMode = (qs.timerMode + 1) % 3;
  const btn = document.getElementById('timer-toggle-btn');
  const wrap= document.getElementById('timer-wrap');
  if(qs.timerMode===0){ btn.textContent='⏱ 關'; wrap.classList.add('hidden'); stopTimer(); qs.timerLeft=0; }
  else if(qs.timerMode===1){ btn.textContent='⏱ 45s'; wrap.classList.remove('hidden'); if(qs.answered===false) startTimer(45); }
  else { btn.textContent='⏱ 30s'; wrap.classList.remove('hidden'); if(qs.answered===false) startTimer(30); }
  // keep global setting in sync
  gs.globalTimerMode = qs.timerMode;
  saveState();
  updateUI();
}

function cycleGlobalTimer(){
  gs.globalTimerMode = ((gs.globalTimerMode||0) + 1) % 3;
  saveState();
  updateUI();
}

function startTimer(secs){
  stopTimer();
  qs.timerLeft = secs;
  document.getElementById('timer-fill').style.transition='none';
  document.getElementById('timer-fill').style.width='100%';
  document.getElementById('timer-label').textContent = secs+'s';
  document.getElementById('timer-bonus').classList.add('hidden');
  setTimeout(()=>{
    document.getElementById('timer-fill').style.transition='width '+secs+'s linear';
    document.getElementById('timer-fill').style.width='0%';
  },50);
  qs.timerInterval = setInterval(()=>{
    qs.timerLeft--;
    document.getElementById('timer-label').textContent = qs.timerLeft+'s';
    if(qs.timerLeft<=0){
      stopTimer();
      if(!qs.answered) checkAnswer(-99);
    }
  },1000);
}

function stopTimer(){
  if(qs.timerInterval){ clearInterval(qs.timerInterval); qs.timerInterval=null; }
  const f=document.getElementById('timer-fill'), w=getComputedStyle(f).width;   // 計時條停喺而家嘅位置
  f.style.transition='none'; f.style.width=w;
}

/* ════════════════════════════════════════════════
   DAILY REWARD
   ════════════════════════════════════════════════ */
function tryShowDaily(){
  if(gs.dailyClaimed){ alert('今天的獎勵已領取！明天再來吧 🌊'); return; }
  document.getElementById('daily-streak-num').textContent = gs.streak;
  const xpR   = 20 + (gs.streak-1)*5;
  const coinR = 10 + (gs.streak-1)*3;
  document.getElementById('reward-cards').innerHTML = `
    <div class="reward-card"><div class="reward-card-icon">💎</div><div class="reward-card-val">+${xpR}</div><div class="reward-card-label">XP</div></div>
    <div class="reward-card"><div class="reward-card-icon">🐚</div><div class="reward-card-val">+${coinR}</div><div class="reward-card-label">貝殼</div></div>
    <div class="reward-card"><div class="reward-card-icon">🔥</div><div class="reward-card-val">${gs.streak}</div><div class="reward-card-label">連續天</div></div>
  `;
  openModal('modal-daily');
}

function claimDaily(){
  const xpR   = 20 + (gs.streak-1)*5;
  const coinR = 10 + (gs.streak-1)*3;
  addXP(xpR);
  addCoins(coinR);
  gs.dailyClaimed = true;
  saveState();
  closeModal('modal-daily');
  updateUI();
  spawnParticles(true);
}

/* ════════════════════════════════════════════════
   EXIT QUIZ
   ════════════════════════════════════════════════ */
function confirmExitQuiz(){
  if(qs.answered && qs.idx >= qs.questions.length-1){
    endQuiz(); return;                                  // 全部答完先撳返回：照結算，XP 同貝殼唔會唔見
  }
  openModal('modal-confirm-exit');
}
function doExitQuiz(){
  stopTimer();
  closeModal('modal-confirm-exit');
  showScreen('screen-dashboard');
  updateUI();
}

/* ════════════════════════════════════════════════
   SETTINGS
   ════════════════════════════════════════════════ */
function openSettingsModal(){
  document.getElementById('name-input').value = gs.name;
  document.getElementById('sfx-check').checked = gs.sfx;
  document.getElementById('new-pin-input').value = '';
  openModal('modal-settings');
}
function applySettings(){
  const n = document.getElementById('name-input').value.trim();
  const np = document.getElementById('new-pin-input').value.trim();
  if(np && !/^\d{4}$/.test(np)){ alert('家長密碼要是 4 位數字，請再輸入。'); return; }
  if(n) gs.name = n;
  gs.sfx = document.getElementById('sfx-check').checked;
  if(np) gs.pin = np;
  if(np && window.CLOUD) CLOUD.pinChanged(np);          // 家長密碼全家共用
  saveState();
  closeModal('modal-settings');
  updateUI();
}

/* ════════════════════════════════════════════════
   PARENT MODE
   ════════════════════════════════════════════════ */
function openParentPin(){
  document.getElementById('pin-input').value='';
  document.getElementById('pin-input').placeholder='● ● ● ●';
  openModal('modal-parent-pin');
}
function verifyPin(){
  const p = document.getElementById('pin-input').value.trim();
  if(p === gs.pin){
    closeModal('modal-parent-pin');
    showScreen('screen-parent');
    switchPTab('report');
  } else {
    document.getElementById('pin-input').value='';
    document.getElementById('pin-input').placeholder='密碼錯誤，再試';
    if(gs.sfx) playBeep(180,0.15,'sawtooth');
  }
}

function switchPTab(tab){
  document.getElementById('ptab-report-btn').classList.toggle('active', tab==='report');
  document.getElementById('ptab-qbank-btn').classList.toggle('active', tab==='qbank');
  document.getElementById('parent-body').classList.toggle('hidden', tab!=='report');
  document.getElementById('parent-qb-body').classList.toggle('hidden', tab!=='qbank');
  // 錯題記錄（mistakes.js）；if＝舊版網頁未更新完都唔會出錯
  const mkBtn=document.getElementById('ptab-mistake-btn'), mkBody=document.getElementById('parent-mistake-body');
  if(mkBtn)  mkBtn.classList.toggle('active', tab==='mistake');
  if(mkBody) mkBody.classList.toggle('hidden', tab!=='mistake');
  if(tab==='mistake' && window.MISTAKES) MISTAKES.renderParent();
  // 玩家（cloud-ui.js）
  const clBtn=document.getElementById('ptab-cloud-btn'), clBody=document.getElementById('parent-cloud-body');
  if(clBtn)  clBtn.classList.toggle('active', tab==='cloud');
  if(clBody) clBody.classList.toggle('hidden', tab!=='cloud');
  if(tab==='cloud' && window.CLOUD) CLOUD.renderParent();
  if(tab==='report') renderParentReport();
  if(tab==='qbank')  renderCQB();
}

function renderParentReport(){
  const body = document.getElementById('parent-body');
  const totalDone    = Object.values(gs.progress).reduce((s,p)=>s+p.done,0);
  const totalCorrect = Object.values(gs.progress).reduce((s,p)=>s+p.correct,0);
  const acc = totalDone>0 ? Math.round(totalCorrect/totalDone*100) : 0;

  let rows = '';
  Object.keys(QB).forEach(key=>{
    if(key==='custom') return;
    const p = gs.progress[key]||{done:0,correct:0};
    const total = QB[key].length;
    if(!total && !p.done) return;                       // 未有題目又未做過：唔使列
    const pct   = total>0?Math.round(p.done/total*100):0;
    const a     = p.done>0?Math.round(p.correct/p.done*100):0;
    rows += `<div class="report-mod-row">
      <span class="mod-icon">${MOD_ICONS[key]||'📚'}</span>
      <div class="report-mod-info">
        <div class="report-mod-name">${MOD_NAMES[key]}</div>
        <div class="report-mod-bar-wrap"><div class="report-mod-bar" style="width:${pct}%"></div></div>
      </div>
      <div class="report-mod-stat">${p.correct}/${p.done} (${a}%)</div>
    </div>`;
  });

  // Daily activity summary
  const dlog=getDailyLog(); const dk=_todayKey();
  const todayD=dlog[dk]||{sessions:[],appMins:0};
  const todayMins=(todayD.appMins||0)+Math.round((Date.now()-_appOpenTs)/60000);
  const timeStr=todayMins>=60?`${Math.floor(todayMins/60)}小時${todayMins%60}分鐘`:(todayMins>0?`${todayMins}分鐘`:'少於1分鐘');
  const sessRows=todayD.sessions.length?todayD.sessions.map(s=>`
    <div class="act-row">
      <span class="act-time">${s.time}</span>
      <span class="act-name">${s.icon} ${s.name}</span>
      <span class="act-score">${s.correct}/${s.done} 正確 · ${s.mins}分鐘</span>
    </div>`).join(''):`<div class="act-empty">今日未有練習紀錄</div>`;
  const pastKeys=Object.keys(dlog).sort().filter(k=>k!==dk).slice(-6).reverse();
  const histRows=pastKeys.length?pastKeys.map(k=>{
    const d=dlog[k]; const m=d.appMins||0;
    const mods=[...new Set(d.sessions.map(s=>s.name))].slice(0,2).join('、');
    return `<div class="act-hist-row"><span class="act-hist-date">${k}</span><span class="act-hist-info">${m}分鐘${mods?' · '+mods:''}</span></div>`;
  }).join(''):`<div class="act-empty">未有過去紀錄</div>`;

  body.innerHTML = `
    <div class="act-section">
      <div class="act-section-hd">📅 今日 (${dk}) · ⏱ 使用時間：${timeStr}</div>
      ${sessRows}
    </div>
    <div class="act-section" style="margin-top:12px">
      <div class="act-section-hd">📊 最近7天</div>
      ${histRows}
    </div>
    <div class="act-section" style="margin-top:12px">
      <div class="act-section-hd">📈 整體成績</div>
      <div class="report-stat-grid" style="margin:10px 0">
        <div class="report-stat-box"><div class="report-stat-val">${totalDone}</div><div class="report-stat-label">總答題數</div></div>
        <div class="report-stat-box"><div class="report-stat-val">${acc}%</div><div class="report-stat-label">整體正確率</div></div>
        <div class="report-stat-box"><div class="report-stat-val">${gs.xp}</div><div class="report-stat-label">總XP</div></div>
        <div class="report-stat-box"><div class="report-stat-val">${gs.level}</div><div class="report-stat-label">目前等級</div></div>
      </div>
      <div class="report-mod-list">${rows}</div>
    </div>
    ${(window.GACHA && typeof GACHA.parentCardHtml==='function') ? GACHA.parentCardHtml() : ''}
  `;
}

/* ════════════════════════════════════════════════
   REPORT SCREEN
   ════════════════════════════════════════════════ */
function showReport(){
  const body = document.getElementById('report-body');
  const totalDone    = Object.values(gs.progress).reduce((s,p)=>s+p.done,0);
  const totalCorrect = Object.values(gs.progress).reduce((s,p)=>s+p.correct,0);
  const acc = totalDone>0 ? Math.round(totalCorrect/totalDone*100) : 0;

  let rows = '';
  Object.keys(QB).forEach(key=>{
    if(key==='custom') return;
    const p = gs.progress[key]||{done:0,correct:0};
    const total = QB[key].length;
    if(!total && !p.done) return;                       // 未有題目又未做過：唔使列
    const pct   = total>0?Math.round(p.done/total*100):0;
    const a     = p.done>0?Math.round(p.correct/p.done*100):0;
    rows += `<div class="report-mod-row">
      <span class="mod-icon">${MOD_ICONS[key]||'📚'}</span>
      <div class="report-mod-info">
        <div class="report-mod-name">${MOD_NAMES[key]}</div>
        <div class="report-mod-bar-wrap"><div class="report-mod-bar" style="width:${pct}%"></div></div>
      </div>
      <div class="report-mod-stat">${p.correct}/${p.done}</div>
    </div>`;
  });

  body.innerHTML = `
    <div class="report-stat-grid" style="margin-bottom:12px">
      <div class="report-stat-box"><div class="report-stat-val">${totalDone}</div><div class="report-stat-label">總答題數</div></div>
      <div class="report-stat-box"><div class="report-stat-val">${acc}%</div><div class="report-stat-label">正確率</div></div>
      <div class="report-stat-box"><div class="report-stat-val">${gs.xp}</div><div class="report-stat-label">XP 💎</div></div>
      <div class="report-stat-box"><div class="report-stat-val">${gs.coins}</div><div class="report-stat-label">貝殼 🐚</div></div>
    </div>
    <div class="report-mod-list">${rows}</div>
  `;
  showScreen('screen-report');
}

/* ════════════════════════════════════════════════
   WRONG QUESTIONS
   ════════════════════════════════════════════════ */
/* 錯題只存咗題目嗰句；喺題庫搵返同一條，補返前面嗰段資料，題目改正過亦會跟新（搵唔到先用存低嗰份） */
function wrongView(w){
  const src = [...(QB[w.mod]||[]), ...QB.custom].find(q=>q.id===w.id);
  const v = src ? { ctx:src.context||'', q:src.text, ans:src.type==='input'?src.ans:src.opts[src.ans], expl:src.expl||'' }
                : { ctx:'', q:w.q, ans:w.ans, expl:w.expl||'' };
  v.ans = String(v.ans).replace(/^(\d+)\/(\d+)$/,'<sup>$1</sup>/<sub>$2</sub>');   // 填寫題嘅分數答案都用直式
  return v;
}

function showWrongList(){
  const body = document.getElementById('wrong-body');
  document.getElementById('wrong-clear-btn').style.visibility = gs.wrongQ.length ? 'visible' : 'hidden';
  if(!gs.wrongQ.length){
    body.innerHTML = '<div class="wrong-empty">🐠 暫無錯題！繼續加油！</div>';
  } else {
    body.innerHTML = gs.wrongQ.map((w,i)=>{ const v=wrongView(w); return `
      <div class="wrong-card">
        <div class="wrong-card-q">${MOD_ICONS[w.mod]||''} ${v.ctx?renderFrac(v.ctx)+'<br>':''}${renderFrac(v.q)}</div>
        <div class="wrong-card-a">✅ 正確答案：${renderFrac(v.ans)}</div>
        <div class="wrong-card-expl">${renderFrac(formatExpl(v.expl))}</div>
        <button class="wrong-card-del" onclick="removeWrong(${i})">✕ 移除此題</button>
      </div>
    `; }).join('');
  }
  showScreen('screen-wrong');
}

function removeWrong(i){
  gs.wrongQ.splice(i, 1);
  saveState();
  showWrongList();
}

function clearAllWrong(){
  if(!gs.wrongQ.length) return;
  if(!confirm(`確定清除全部 ${gs.wrongQ.length} 道錯題？`)) return;
  gs.wrongQ = [];
  saveState();
  showWrongList();
}

/* ════════════════════════════════════════════════
   CUSTOM QUESTION BANK
   ════════════════════════════════════════════════ */
function renderCQB(){
  document.getElementById('cqb-count').textContent = QB.custom.length;
  const list = document.getElementById('cqb-list');
  if(!QB.custom.length){
    list.innerHTML = '<p style="font-size:0.82rem;color:var(--text-dim);padding:12px 0">暫無自訂題目，點擊「手動新增」加入題目。</p>';
    return;
  }
  list.innerHTML = QB.custom.map((q,i)=>`
    <div class="cqb-item">
      <div class="cqb-item-text">[${MOD_ICONS[q.mod]||''}${q.mod}] ${renderFrac(q.text)}</div>
      <div class="cqb-item-actions">
        <button class="cqb-del-btn" onclick="deleteCustomQ(${i})">🗑️</button>
      </div>
    </div>
  `).join('');
}

function openQEditor(id){
  document.getElementById('qe-text').value='';
  document.getElementById('qe-opt0').value='';
  document.getElementById('qe-opt1').value='';
  document.getElementById('qe-opt2').value='';
  document.getElementById('qe-opt3').value='';
  document.getElementById('qe-expl').value='';
  document.getElementById('qe-edit-id').value = id||'';
  document.querySelectorAll('input[name="qe-ans"]').forEach(r=>r.checked=false);
  openModal('modal-q-editor');
}

function saveCustomQ(){
  const text = document.getElementById('qe-text').value.trim();
  const opts = [
    document.getElementById('qe-opt0').value.trim(),
    document.getElementById('qe-opt1').value.trim(),
    document.getElementById('qe-opt2').value.trim(),
    document.getElementById('qe-opt3').value.trim(),
  ];
  const ansEl = document.querySelector('input[name="qe-ans"]:checked');
  const expl  = document.getElementById('qe-expl').value.trim();
  const mod   = document.getElementById('qe-type').value;

  if(!text){ alert('請輸入題目'); return; }
  if(opts.some(o=>!o)){ alert('請填寫所有選項'); return; }
  if(!ansEl){ alert('請選擇正確答案'); return; }

  const q = { id:'c'+Date.now(), mod, text, opts, ans:parseInt(ansEl.value), expl };
  QB.custom.push(q);
  saveState();
  closeModal('modal-q-editor');
  renderCQB();
}

function deleteCustomQ(i){
  if(!confirm('確定刪除這道題目？')) return;
  QB.custom.splice(i,1);
  saveState();
  renderCQB();
}

/* ════════════════════════════════════════════════
   DATA RESET
   ════════════════════════════════════════════════ */
function doResetData(){
  gs = { name:'', xp:0, coins:0, level:1, streak:0, lastLoginDate:'', dailyClaimed:false, sfx:true, pin:'1234', progress:{}, wrongQ:[] };
  QB.custom = [];
  // 太空數學特訓（進度＋金幣）同獎品扭蛋機（獎品池／費用／記錄）一齊清
  try{ if(window.SG && typeof SG.reset==='function') SG.reset(); if(window.GACHA && typeof GACHA.reset==='function') GACHA.reset(); }catch(e){}
  try{ localStorage.removeItem('hinson_daily_log'); }catch(e){}   // 每日練習記錄
  if(_appOpenTs) _appOpenTs = Date.now();
  if(window.CLOUD) CLOUD.afterReset();                  // 家長密碼照舊跟全家
  checkStreak();                                        // 由第 1 日重新計（入面會順便儲存）
  closeModal('modal-confirm-clear');
  closeModal('modal-settings');
  updateUI();
  alert('已清除所有資料！');
}

/* ════════════════════════════════════════════════
   MODAL HELPERS
   ════════════════════════════════════════════════ */
function openModal(id){
  const el = document.getElementById(id);
  if(el) el.classList.remove('hidden');
}
function closeModal(id){
  const el = document.getElementById(id);
  if(el) el.classList.add('hidden');
}

/* ════════════════════════════════════════════════
   AUDIO
   ════════════════════════════════════════════════ */
let audioCtx = null;
function getAudioCtx(){
  if(!audioCtx) try{ audioCtx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){}
  return audioCtx;
}
function playBeep(freq, dur, type){
  try{
    const ctx = getAudioCtx(); if(!ctx) return;
    if(ctx.state!=='running' && ctx.resume){ const r=ctx.resume(); if(r && r.catch) r.catch(()=>{}); }   // iPad 鎖過機／有來電之後會停咗
    const osc = ctx.createOscillator();
    const gain= ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type||'sine'; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+dur);
    osc.start(); osc.stop(ctx.currentTime+dur);
  }catch(e){}
}

/* ════════════════════════════════════════════════
   PARTICLES
   ════════════════════════════════════════════════ */
function spawnParticles(good){
  const host = document.getElementById('particles');
  const colors = good
    ? ['#00e5ff','#00c8d4','#ffd700','#a5ffba']
    : ['#ff5252','#ff7f7f'];
  for(let i=0;i<12;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 6+Math.random()*8;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      left:${20+Math.random()*60}%;
      top:${30+Math.random()*40}%;
      --tx:${(Math.random()-0.5)*160}px;
      --ty:${-60-Math.random()*120}px;
    `;
    host.appendChild(p);
    setTimeout(()=>p.remove(), 900);
  }
}

function spawnLoadBubbles(){
  const host = document.getElementById('load-bubbles');
  if(!host) return;
  for(let i=0;i<12;i++){
    const b = document.createElement('div');
    b.className = 'bubble-anim';
    const size = 6+Math.random()*20;
    b.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      --dur:${6+Math.random()*8}s;
      --delay:${Math.random()*6}s;
      --dx:${(Math.random()-0.5)*40}px;
    `;
    host.appendChild(b);
  }
}

/* ════════════════════════════════════════════════
   UTILITIES
   ════════════════════════════════════════════════ */
function formatExpl(s){
  if(!s) return s;
  const nums = ['一','二','三','四','五','六'];
  const cirs = ['①','②','③','④','⑤','⑥'];
  // ；步驟② → <br>第二步：  (steps 2+)
  cirs.forEach((c, i) => {
    s = s.replace(new RegExp('；步驟' + c + '：?', 'g'), '<br>第' + nums[i] + '步：');
  });
  // 步驟① (at start, no leading ；) → 第一步：
  cirs.forEach((c, i) => {
    s = s.replace(new RegExp('步驟' + c + '：?', 'g'), '第' + nums[i] + '步：');
  });
  return s;
}

function renderFrac(html){
  if(!html) return html;
  // Convert <sup>N</sup>/<sub>D</sub> → proper fraction with horizontal bar
  // 帶分數連埋 % 包住，唔會喺行尾拆開（例如「1」同「4 分之 1」分兩行）
  return html.replace(/(\d*)<sup>([^<]+)<\/sup>\/<sub>([^<]+)<\/sub>(%?)/g, (m,w,n,d,p) => {
    const f = `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
    return (w||p) ? `<span class="frac-nb">${w}${f}${p}</span>` : f;
  });
}

function gcd(a,b){ return b ? gcd(b, a%b) : a; }

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
