/* ════════════════════════════════════════════════
   HINSON 數學深海王國 — 太空數學特訓 (Space Math)
   20 關 × 10 題（第 12–20 關：分數・小數・百分數）；所有運算用整數／有理數，避免浮點誤差
   ════════════════════════════════════════════════ */
(function(root){
'use strict';

/* ───────── 1. 小工具 ───────── */
const rnd  = (a,b)=> a + Math.floor(Math.random()*(b-a+1));
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}
function gcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ const t=a%b; a=b; b=t; } return a; }
function lcm(a,b){ return a/gcd(a,b)*b; }
const pow10 = k => Math.pow(10,k);

/* 小數：以「整數 n ÷ 10^s」表示 */
function fmtFixed(n,s){
  const neg = n<0; let t = String(Math.abs(n));
  if(s>0){
    while(t.length<=s) t = '0'+t;
    t = t.slice(0,t.length-s)+'.'+t.slice(t.length-s);
  }
  return (neg?'-':'')+t;
}
function trimDec(t){ return t.indexOf('.')<0 ? t : t.replace(/0+$/,'').replace(/\.$/,''); }
function fmtDec(n,s){ return trimDec(fmtFixed(n,s)); }
function shiftStr(n,s,k){ return k>=s ? String(n*pow10(k-s)) : fmtDec(n,s-k); }
function roundHalfUp(n,s){ if(s===0) return n; const p=pow10(s); return Math.floor((n+p/2)/p); }

/* 玩家輸入 → 標準寫法（4.50 = 4.5、.5 = 0.5）；唔合法就回傳 null */
function normInput(str){
  if(typeof str!=='string') return null;
  str = str.trim();
  if(str==='' || str==='.' || !/^\d*\.?\d*$/.test(str)) return null;
  const parts = str.split('.');
  let i = parts[0].replace(/^0+(?=\d)/,''); if(i==='') i='0';
  const f = (parts[1]||'').replace(/0+$/,'');
  return f ? i+'.'+f : i;
}

/* 有理數（分數運算同「先乘除後加減」用） */
function R(n,d){
  if(d===undefined) d=1;
  if(d<0){ n=-n; d=-d; }
  const g = gcd(n,d)||1;
  return {n:n/g, d:d/g};
}
const radd=(a,b)=>R(a.n*b.d+b.n*a.d, a.d*b.d);
const rsub=(a,b)=>R(a.n*b.d-b.n*a.d, a.d*b.d);
const rmul=(a,b)=>R(a.n*b.n, a.d*b.d);
const rdiv=(a,b)=>R(a.n*b.d, a.d*b.n);
function ratToDec(r){
  let d=r.d, c2=0, c5=0;
  while(d%2===0){ d/=2; c2++; }
  while(d%5===0){ d/=5; c5++; }
  if(d!==1) return null;
  const s = Math.max(c2,c5);
  return fmtDec(r.n*(pow10(s)/r.d), s);
}
const mkTok = (n,s)=>({n, s, str:fmtDec(n,s), r:R(n,pow10(s))});
const ratTok = r=>({r, str:ratToDec(r)});

/* 分數標記：<sup>分子</sup>/<sub>分母</sub>，畫面上轉成上下分數 */
const F = (n,d)=>`<sup>${n}</sup>/<sub>${d}</sub>`;
function toHtml(html){
  return html.replace(/<sup>([^<]+)<\/sup>\/<sub>([^<]+)<\/sub>/g,
    '<span class="frac"><span class="num">$1</span><span class="den">$2</span></span>');
}
function showFrac(n,d){
  const g = gcd(n,d)||1; n/=g; d/=g;
  if(d===1) return String(n);
  if(n>d){ const w=Math.floor(n/d); return `${w}${F(n-w*d,d)}`; }
  return F(n,d);
}

/* ───────── 2. 關卡資料 ───────── */
const LEVELS = [null,
  {id:1,  name:'基本加減熱身', icon:'➕', desc:'進位・借位・湊整十', planet:'月球'},
  {id:2,  name:'基本乘法熱身', icon:'✖️', desc:'九因歌・拆數乘法',   planet:'火星'},
  {id:3,  name:'個位數快估',   icon:'🔍', desc:'先睇個位，捉粗心錯', planet:'金星'},
  {id:4,  name:'小數乘法',     icon:'🧮', desc:'先估算，再數小數位', planet:'木星'},
  {id:5,  name:'小數除法',     icon:'➗', desc:'除數變整數，乘返驗算', planet:'土星'},
  {id:6,  name:'先乘除後加減', icon:'🧩', desc:'運算次序同括號',     planet:'天王星'},
  {id:7,  name:'估算・小數點', icon:'🎯', desc:'估一估，小數點喺邊',  planet:'海王星'},
  {id:8,  name:'分數加減乘除', icon:'🍕', desc:'通分・約分・倒數',   planet:'水星'},
  {id:9,  name:'單位換算',     icon:'🧪', desc:'mL・cm³・L・m³',     planet:'冥王星'},
  {id:10, name:'取近似值',     icon:'📏', desc:'計到下一位，夠 5 進 1', planet:'彩虹星'},
  {id:11, name:'大混戰',       icon:'🌌', desc:'所有題型隨機出',     planet:'神秘星'},
  /* ── 第二部分：分數・小數・百分數（作答用輸入格：小數／分數模式＋ % 掣） ── */
  {id:12, name:'小數化最簡分數',   icon:'🍰', desc:'小數點後有幾多個位，分母就有幾多個 0，再約簡', planet:'木衛二'},
  {id:13, name:'分數化小數',       icon:'🍩', desc:'分母變 10・100・1000，或者計近似值',          planet:'土衛六'},
  {id:14, name:'百分數化最簡分數', icon:'🎂', desc:'放喺 100 上面，分子有小數就上下一齊乘',       planet:'海衛一'},
  {id:15, name:'百分數化小數',     icon:'🔟', desc:'去 %：小數點向左移 2 個位',                   planet:'鬩神星'},
  {id:16, name:'分數・小數化百分數', icon:'💯', desc:'加 % 就係 × 100%',                          planet:'穀神星'},
  {id:17, name:'百分數讀法',       icon:'🗣️', desc:'百分之幾？八成半係幾多？',                  planet:'彗星'},
  {id:18, name:'方格圖',           icon:'🔲', desc:'10×10 同 5×5：著色部分佔幾多？',             planet:'水晶星'},
  {id:19, name:'估大細快問快答',   icon:'⚡', desc:'唔使計到好準，估一估邊個合理',               planet:'閃電星'},
  {id:20, name:'百分數大混戰',     icon:'🌠', desc:'第 12 至 19 關題型隨機出',                   planet:'銀河星'}
];
const TOTAL_LEVELS = LEVELS.length-1;
const MIX_PCT  = [12,13,14,15,16,17,18,19];                          // 第 20 關：分數・百分數題型

const BADGES = [
  {id:'first',   icon:'🌟', name:'第一次答啱',     desc:'答啱第一條題目'},
  {id:'combo5',  icon:'🔥', name:'連續答對 5 題',  desc:'連續答啱 5 題'},
  {id:'perfect', icon:'🏆', name:'一關全對',       desc:'一關 10 題全部答啱，火箭成功登陸'},
  {id:'table',   icon:'✖️', name:'九因歌全對',     desc:'基本乘法熱身入面，所有九因歌題目全部答啱'},
  {id:'rich',    icon:'💰', name:'小富翁',         desc:'累積 500 金幣'},
  {id:'explorer',icon:'🪐', name:'太空探險家',     desc:'11 個關卡都成功登陸'},
  {id:'percent', icon:'📐', name:'百分數達人',     desc:'第 12 至 20 關（分數・小數・百分數）都成功登陸'},
  {id:'master',  icon:'🌌', name:'數學太空大師',   desc:'全部 20 個關卡都成功登陸'}
];

/* ───────── 3. 題目結構 ─────────
   type 'num'：數字鍵盤作答，html 內 {A} 係答案格，ans 係標準小數寫法
   type 'mcq'：4 選 1，opts 係選項 html，correct 係正確選項位置        */
function mkNum(topic, html, ans, expl, extra){
  return Object.assign({type:'num', topic, html, ans, expl, unit:'', sub:''}, extra||{});
}
function mkMcq(topic, html, opts, correct, expl, extra){
  return Object.assign({type:'mcq', topic, html, opts, correct, ans:opts[correct], expl, sub:''}, extra||{});
}
/* 出 n 條唔重複嘅題（同一輪入面算式唔可以一樣）。
   細路做過嘅題（isOld，見「出題去重」）盡量唔再出：同一個位連續試 40 次都係做過嘅，先至接受，
   咁就算題庫差唔多出晒都唔會卡死。 */
function collect(n, gen){
  const out=[], seen=new Set(); let guard=0, miss=0;
  while(out.length<n && guard++<1500){
    const q = gen(out.length);
    if(!q || seen.has(q.html)) continue;
    if(miss<40 && isOld(q)){ miss++; continue; }
    miss=0; seen.add(q.html); out.push(q);
  }
  return out;
}

/* ═══ 第 1 關：基本加減熱身 ═══ */
function partsOf(n){
  const s=String(n), out=[];
  for(let i=0;i<s.length;i++){ const d=+s[i]; if(d) out.push(d*pow10(s.length-1-i)); }
  return out;
}
function chain(start, parts, op){
  let cur=start; const segs=[];
  for(const p of parts){
    const nx = op==='+' ? cur+p : cur-p;
    segs.push(`${cur} ${op==='+'?'+':'−'} ${p} = ${nx}`);
    cur = nx;
  }
  return segs.join('，');
}
function mkAdd(a,b){
  const ans=a+b, a0=a%10, b0=b%10;
  const how = (a0+b0===10)
    ? `<b>湊整十</b>：${a0} + ${b0} = 10，${b-b0} + ${a-a0} + 10 = ${ans}`
    : `<b>拆數</b>：${chain(a, partsOf(b), '+')}`;
  return mkNum(1, `${a} + ${b} = {A}`, String(ans), how, {fast:true, meta:{a,b}});
}
function mkSub(a,b){
  const ans=a-b;
  const expl = `<b>拆數</b>：${chain(a, partsOf(b), '−')}<br><b>驗算提示</b>：「答案 + 減數」應該等於被減數。${ans} + ${b} = ${a}`;
  return mkNum(1, `${a} − ${b} = {A}`, String(ans), expl, {
    fast:true, meta:{a,b},
    userNote:(u)=>{
      if(!/^\d+$/.test(u)) return '';
      const x=+u;
      return `用你嘅答案驗算：${x} + ${b} = ${x+b}，唔等於 ${a}，所以答案有錯。`;
    }
  });
}
function genL1(kind){
  kind = kind || pick(['add10','add2','add3','sub2','sub3','sub3']);
  for(let t=0;t<800;t++){
    let a,b;
    if(kind==='add10'){
      a=rnd(11,89); if(a%10===0) continue;
      b=rnd(1,8)*10+(10-a%10);
      return mkAdd(a,b);
    }
    if(kind==='add2'){
      a=rnd(12,89); b=rnd(12,89);
      if((a%10)+(b%10)<11) continue;
      return mkAdd(a,b);
    }
    if(kind==='add3'){
      a=rnd(101,899); b=pick([rnd(12,99), rnd(101,499)]);
      if(a+b>999 || a%10===0 || b%10===0) continue;
      if((a%10)+(b%10)<10) continue;
      return mkAdd(a,b);
    }
    if(kind==='sub2'){
      a=rnd(31,99); b=rnd(12,a-5);
      if(b%10===0 || a%10>=b%10) continue;
      return mkSub(a,b);
    }
    a=rnd(201,999); b=pick([rnd(12,99), rnd(101,a-20)]);
    if(b%10===0 || a%10>=b%10 || a-b<5) continue;
    return mkSub(a,b);
  }
}
function buildL1(){
  const kinds=['add10','add2','add2','add3','add3','sub2','sub2','sub3','sub3','sub3'];
  return shuffle(collect(10, i=>genL1(kinds[i])));
}

/* ═══ 第 2 關：基本乘法熱身 ═══ */
function pairKey(a,b){ return Math.min(a,b)+'x'+Math.max(a,b); }
/* 九因歌抽題：太簡單嘅唔出——有 2 嘅乘法（2×7…），或者兩個數都係 5 或以下（2×2、3×3、4×5…）；
   除非細路之前答錯過（weak 有紀錄）就要操返。常錯嘅組合權重大幅提高。 */
const EASY_MAX = 5;
function weightedPairs(n, weak){
  const all=[];
  for(let x=2;x<=9;x++) for(let y=x;y<=9;y++){      // x ≤ y
    const key=x+'x'+y;
    const wk=Math.max(0, Math.min(5, +((weak&&weak[key])||0) || 0));
    const easy = x===2 || y<=EASY_MAX;
    if(easy && wk===0) continue;
    all.push({x,y,key,w:(easy?0:1)+4*wk});
  }
  const out=[];
  for(let i=0;i<n;i++){
    const tot=all.reduce((s,p)=>s+p.w,0);
    let r=Math.random()*tot, idx=0;
    for(;idx<all.length-1;idx++){ r-=all[idx].w; if(r<=0) break; }
    out.push(all.splice(idx,1)[0]);
  }
  return out;
}
function genTimes(x,y){
  const [a,b] = Math.random()<0.5 ? [x,y] : [y,x];
  const small=Math.min(a,b), big=Math.max(a,b), ans=a*b;
  const how = big>=6
    ? `<b>拆數</b>：${small} × ${big} = ${small} × 5 + ${small} × ${big-5} = ${small*5} + ${small*(big-5)} = ${ans}`
    : `${small} × ${big} 即係 ${small} 個 ${big} 相加：${Array(small).fill(big).join(' + ')} = ${ans}`;
  return mkNum(2, `${a} × ${b} = {A}`, String(ans), how, {sub2:'times', meta:{pair:pairKey(a,b)}});
}
function mulSplitFirst(a,b){
  const parts=partsOf(a), prods=parts.map(p=>p*b);
  return `${parts.map((p,i)=>`${p} × ${b} = ${prods[i]}`).join('，')}，${prods.join(' + ')} = ${a*b}`;
}
function mulSplitSecond(a,b){
  const parts=partsOf(b), prods=parts.map(p=>a*p);
  return `${parts.map((p,i)=>`${a} × ${p} = ${prods[i]}`).join('，')}，${prods.join(' + ')} = ${a*b}`;
}
function gen2x1(){
  let a; do{ a=rnd(12,99); }while(a%10===0);
  const b=rnd(2,9);
  return mkNum(2, `${a} × ${b} = {A}`, String(a*b), `<b>拆數</b>：${mulSplitFirst(a,b)}`, {sub2:'2x1'});
}
function gen3x1(){
  let a; do{ a=rnd(101,399); }while(a%10===0);
  const b=rnd(2,9);
  return mkNum(2, `${a} × ${b} = {A}`, String(a*b), `<b>拆數</b>：${mulSplitFirst(a,b)}`, {sub2:'3x1'});
}
function gen2x2(){
  let a,b; do{ a=rnd(12,49); }while(a%10===0); do{ b=rnd(11,29); }while(b%10===0);
  return mkNum(2, `${a} × ${b} = {A}`, String(a*b), `<b>拆數</b>：${mulSplitSecond(a,b)}`, {sub2:'2x2'});
}
function gen2one(){
  const r=Math.random();
  if(r<0.3){ const p=weightedPairs(1, data.weak)[0]; return genTimes(p.x,p.y); }
  if(r<0.55) return gen2x1();
  if(r<0.8) return gen3x1();
  return gen2x2();
}
function buildL2(){
  const out = weightedPairs(4, data.weak).map(p=>genTimes(p.x,p.y));
  const mk=[gen2x1,gen2x1,gen3x1,gen3x1,gen2x2,gen2x2];
  const seen=new Set(out.map(q=>q.html));
  mk.forEach(f=>{
    /* 未做過嘅題先用；試 80 次都係做過嘅，就用第一條唔重複嘅 */
    let chosen=null;
    for(let t=0;t<80;t++){
      const q=f(); if(seen.has(q.html)) continue;
      if(!isOld(q)){ chosen=q; break; }
      if(!chosen) chosen=q;
    }
    if(chosen){ seen.add(chosen.html); out.push(chosen); }
  });
  return shuffle(out);
}

/* ═══ 第 3 關：個位數快估（選擇題 0–9） ═══ */
function digitOptions(correct, cands){
  const ds=[];
  for(const c of cands){
    const d=((c%10)+10)%10;
    if(d!==correct && ds.indexOf(d)<0) ds.push(d);
    if(ds.length===3) break;
  }
  let guard=0;
  while(ds.length<3 && guard++<100){ const d=rnd(0,9); if(d!==correct && ds.indexOf(d)<0) ds.push(d); }
  return [correct].concat(ds).sort((x,y)=>x-y);
}
function genL3(kind){
  kind = kind || pick(['add','sub','mul']);
  for(let t=0;t<800;t++){
    let a,b,c,expr,line,full,cands;
    if(kind==='add'){
      a = Math.random()<0.6 ? rnd(12,99) : rnd(101,899); b=rnd(12,99);
      const a0=a%10,b0=b%10; if(a0===0 && b0===0) continue;
      c=(a0+b0)%10; full=a+b; expr=`${a} + ${b}`;
      line=`個位 ${a0} + ${b0} = ${a0+b0}${a0+b0>=10?'，只留個位':''} → <b>${c}</b>`;
      cands=[Math.floor((a0+b0)/10), Math.abs(a0-b0), c+1, c-1, a0, b0];
    } else if(kind==='sub'){
      a = Math.random()<0.5 ? rnd(31,99) : rnd(101,999); b=rnd(12,Math.min(99,a-5));
      const a0=a%10,b0=b%10;
      if(Math.random()<0.55 && a0>=b0) continue;
      c=(a0-b0+10)%10; full=a-b; expr=`${a} − ${b}`;
      line = a0>=b0
        ? `個位 ${a0} − ${b0} = ${c} → <b>${c}</b>`
        : `個位 ${a0} 唔夠減 ${b0}，要向十位借 10：${a0+10} − ${b0} = ${c} → <b>${c}</b>`;
      cands=[Math.abs(a0-b0), (a0-b0-1+10)%10, (a0+b0)%10, c+1, c-1];
    } else {
      const r=Math.random();
      if(r<0.45){ a=rnd(12,99); b=rnd(2,9); }
      else if(r<0.8){ a=rnd(12,49); b=rnd(11,29); }
      else { a=rnd(101,299); b=rnd(2,9); }
      const a0=a%10,b0=b%10; if(a0===0 || b0===0) continue;
      c=(a0*b0)%10; full=a*b; expr=`${a} × ${b}`;
      line=`個位 × 個位：${a0} × ${b0} = ${a0*b0}${a0*b0>=10?'，只留個位':''} → <b>${c}</b>`;
      cands=[Math.floor(a0*b0/10), (a0+b0)%10, Math.abs(a0-b0), c+1, c-1];
    }
    const ds = digitOptions(c, cands);
    const expl = `${line}<br>驗算：${expr} = ${full}，個位真係 ${c} ✓<br>小提示：計之前先睇個位，計完要核對個位，粗心錯就可以即刻捉到。`;
    return mkMcq(3, `${expr} = ?`, ds.map(String), ds.indexOf(c), expl,
      {sub:'只睇個位：答案嘅個位數字係幾多？'});
  }
}
function buildL3(){
  const kinds=shuffle(['add','add','add','sub','sub','sub','mul','mul','mul',pick(['add','sub','mul'])]);
  return collect(10, i=>genL3(kinds[i]));
}

/* ═══ 第 4、7 關：小數乘法 / 估算・小數點 ═══ */
function decMulInfo(A,B){
  const rA=roundHalfUp(A.n,A.s), rB=roundHalfUp(B.n,B.s), est=rA*rB;
  const pn=A.n*B.n, ps=A.s+B.s;
  const actual=pn/pow10(ps);
  return {
    A, B, as:fmtDec(A.n,A.s), bs:fmtDec(B.n,B.s), rA, rB, est, pn, ps,
    ans:fmtDec(pn,ps), fixed:fmtFixed(pn,ps),
    close: est>0 && Math.abs(est-actual)/actual<=0.3
  };
}
function genDecOperands(){
  for(let t=0;t<1000;t++){
    const r=Math.random(); let A,B;
    if(r<0.5){
      A={n:rnd(12,99), s:0}; B={n:rnd(11,99), s:1};
      if(B.n%10===0) continue;
      if(Math.random()<0.3){ const x=A; A=B; B=x; }
    } else if(r<0.8){
      A={n:rnd(12,99), s:1}; B={n:rnd(12,99), s:1};
      if(A.n%10===0 || B.n%10===0) continue;
    } else {
      A={n:rnd(101,499), s:2}; B={n:rnd(2,9), s:0};
      if(A.n%10===0) continue;
      if(Math.random()<0.4){ const x=A; A=B; B=x; }
    }
    const m=decMulInfo(A,B);
    if(m.close) return m;
  }
}
const dpTxt=(x,s)=> s ? `${x} 有 ${s} 個小數位` : `${x} 係整數（冇小數位）`;
function genL4(){
  const m=genDecOperands();
  const note = m.fixed!==m.ans ? `，即 ${m.ans}` : '';
  const expl =
    `<b>① 先估算</b>：${m.as} × ${m.bs} ≈ ${m.rA} × ${m.rB} = ${m.est}，答案大約係 ${m.est}。<br>`+
    `<b>② 當成整數乘</b>：${m.A.n} × ${m.B.n} = ${m.pn}<br>`+
    `<b>③ 數返小數位</b>：${dpTxt(m.as,m.A.s)}，${dpTxt(m.bs,m.B.s)}，一共 ${m.ps} 個小數位。${m.pn} 由右邊數 ${m.ps} 位點小數點 → ${m.fixed}${note}<br>`+
    `<b>④ 對一對</b>：${m.ans} 同估算 ${m.est} 差唔多，小數點冇擺錯 ✓`;
  return mkNum(4, `${m.as} × ${m.bs} = {A}`, m.ans, expl, {});
}
function genL7(){
  const m=genDecOperands();
  const i=pick([0,1,1,1,2,2,2,3]);
  const opts=[0,1,2,3].map(j=>shiftStr(m.pn,m.ps,j-i));
  const note = m.fixed!==m.ans ? `，即 ${m.ans}` : '';
  const expl =
    `<b>先估算</b>：${m.as} × ${m.bs} ≈ ${m.rA} × ${m.rB} = ${m.est}，答案應該接近 ${m.est}，所以揀 <b>${m.ans}</b>。其他選擇數字一樣，只係小數點位置唔同，同估算差好遠。<br>`+
    `<b>再數小數位</b>：${m.A.n} × ${m.B.n} = ${m.pn}，${dpTxt(m.as,m.A.s)}，${dpTxt(m.bs,m.B.s)}，一共 ${m.ps} 個小數位 → ${m.fixed}${note}`;
  return mkMcq(7, `${m.as} × ${m.bs} = ?`, opts, i, expl, {sub:'先估一估，答案大約幾大？揀啱小數點位置。'});
}

/* ═══ 第 5 關：小數除法 ═══ */
function genL5(){
  for(let t=0;t<1000;t++){
    let D,Q;
    if(Math.random()<0.75){
      D=mkTok(pick([2,3,4,5,6,8,9,12,15,24,25,36]),1);
      Q = Math.random()<0.5 ? mkTok(rnd(3,30),0) : mkTok(rnd(12,199),1);
      if(Q.s===1 && Q.n%10===0) continue;
    } else {
      D=mkTok(pick([5,6,8,12,15,25,35,45]),2);
      Q=mkTok(rnd(4,30),0);
    }
    const Nn=D.n*Q.n, Ns=D.s+Q.s;
    const Nval=Nn/pow10(Ns);
    if(Nval>90 || Nval<0.5) continue;
    const N=fmtDec(Nn,Ns), Ds=D.str, Qs=Q.str;
    const N2=shiftStr(Nn,Ns,D.s), D2=String(D.n);
    const decN = N.indexOf('.')<0 ? 0 : N.length-N.indexOf('.')-1;
    const pad = decN<D.s ? '（小數位唔夠，要補 0）' : '';
    const expl =
      `<b>① 除數變整數</b>：除數 ${Ds} 有 ${D.s} 個小數位，要將除數變成整數，被除數同除數要同時 × ${pow10(D.s)}（小數點向右移 ${D.s} 位）。<br>`+
      `<b>② 兩邊移同樣位</b>：${N} → ${N2}${pad}，${Ds} → ${D2}，即係 ${N2} ÷ ${D2}<br>`+
      `<b>③ 計除法</b>：${N2} ÷ ${D2} = ${Qs}<br>`+
      `<b>④ 乘返轉頭驗算</b>：商 × 除數 應該等於被除數：${Qs} × ${Ds} = ${N} ✓`;
    return mkNum(5, `${N} ÷ ${Ds} = {A}`, Qs, expl, {});
  }
}

/* ═══ 第 6 關：先乘除後加減 ═══ */
const KINDS6=['a+bxc','a-bxc','a+b/c','a-b/c','(a+b)xc','(a-b)xc','(a+b)/c','a+bxc-d'];
const D1=(lo,hi)=>mkTok(rnd(Math.round(lo*10),Math.round(hi*10)),1);
const I=(lo,hi)=>mkTok(rnd(lo,hi),0);
function genL6(kind){
  kind = kind || pick(KINDS6);
  for(let t=0;t<1000;t++){
    const dec=Math.random()<0.5;
    let a,b,c,d,bc,q,s,res,html,steps,trap=null,trapExpr='',why='';
    if(kind==='a+bxc'){
      if(dec){ a=D1(1.2,9.9); b=D1(1.2,4.9); c=I(2,9); } else { a=I(3,40); b=I(2,9); c=I(2,9); }
      bc=ratTok(rmul(b.r,c.r)); res=ratTok(radd(a.r,bc.r));
      html=`${a.str} + ${b.str} × ${c.str}`;
      steps=`先計乘法：${b.str} × ${c.str} = ${bc.str}<br>再計加法：${a.str} + ${bc.str} = ${res.str}`;
      trap=rmul(radd(a.r,b.r),c.r); trapExpr=`(${a.str} + ${b.str}) × ${c.str}`; why='由左至右計';
    } else if(kind==='a-bxc'){
      if(dec){
        b=D1(1.2,4.9); c=I(2,9); bc=ratTok(rmul(b.r,c.r));
        a=mkTok(bc.r.n*10/bc.r.d+rnd(10,120),1);
      } else {
        b=I(2,9); c=I(2,9); bc=ratTok(rmul(b.r,c.r)); a=I(bc.r.n+2,bc.r.n+30);
      }
      res=ratTok(rsub(a.r,bc.r));
      html=`${a.str} − ${b.str} × ${c.str}`;
      steps=`先計乘法：${b.str} × ${c.str} = ${bc.str}<br>再計減法：${a.str} − ${bc.str} = ${res.str}`;
      trap=rmul(rsub(a.r,b.r),c.r); trapExpr=`(${a.str} − ${b.str}) × ${c.str}`; why='由左至右計';
    } else if(kind==='a+b/c' || kind==='a-b/c'){
      if(dec){ c=mkTok(pick([2,3,4,5,6,8]),1); } else { c=I(2,9); }
      q=I(2,12); b=ratTok(rmul(c.r,q.r));
      if(kind==='a+b/c'){
        a = dec ? D1(1.2,9.9) : I(3,40);
        res=ratTok(radd(a.r,q.r));
        html=`${a.str} + ${b.str} ÷ ${c.str}`;
        steps=`先計除法：${b.str} ÷ ${c.str} = ${q.str}<br>再計加法：${a.str} + ${q.str} = ${res.str}`;
        trap=rdiv(radd(a.r,b.r),c.r); trapExpr=`(${a.str} + ${b.str}) ÷ ${c.str}`; why='由左至右計';
      } else {
        a = dec ? mkTok(q.n*10+rnd(5,90),1) : I(q.n+2,q.n+25);
        res=ratTok(rsub(a.r,q.r));
        html=`${a.str} − ${b.str} ÷ ${c.str}`;
        steps=`先計除法：${b.str} ÷ ${c.str} = ${q.str}<br>再計減法：${a.str} − ${q.str} = ${res.str}`;
        trap=rdiv(rsub(a.r,b.r),c.r); trapExpr=`(${a.str} − ${b.str}) ÷ ${c.str}`; why='由左至右計';
      }
    } else if(kind==='(a+b)xc'){
      if(dec){ a=D1(1.2,9.9); b=D1(1.2,9.9); c=I(2,9); } else { a=I(2,25); b=I(2,25); c=I(2,9); }
      s=ratTok(radd(a.r,b.r)); res=ratTok(rmul(s.r,c.r));
      html=`(${a.str} + ${b.str}) × ${c.str}`;
      steps=`有括號，先計括號：${a.str} + ${b.str} = ${s.str}<br>再計乘法：${s.str} × ${c.str} = ${res.str}`;
      trap=radd(a.r,rmul(b.r,c.r)); trapExpr=`${a.str} + ${b.str} × ${c.str}`; why='唔理括號';
    } else if(kind==='(a-b)xc'){
      if(dec){ b=D1(1.2,5); a=mkTok(b.n+rnd(5,80),1); c=I(2,9); }
      else { b=I(2,20); a=I(b.n+2,b.n+25); c=I(2,9); }
      s=ratTok(rsub(a.r,b.r)); res=ratTok(rmul(s.r,c.r));
      html=`(${a.str} − ${b.str}) × ${c.str}`;
      steps=`有括號，先計括號：${a.str} − ${b.str} = ${s.str}<br>再計乘法：${s.str} × ${c.str} = ${res.str}`;
      trap=rsub(a.r,rmul(b.r,c.r)); trapExpr=`${a.str} − ${b.str} × ${c.str}`; why='唔理括號';
    } else if(kind==='(a+b)/c'){
      if(dec){
        c=mkTok(pick([2,3,4,5,6,8]),1); q=I(2,12); s=ratTok(rmul(c.r,q.r));
        const s10=s.r.n*10/s.r.d;
        if(s10<24) continue;
        a=mkTok(rnd(11,s10-11),1); b=ratTok(rsub(s.r,a.r));
      } else {
        c=I(2,9); q=I(2,12); s=ratTok(rmul(c.r,q.r));
        a=I(1,s.r.n-1); b=ratTok(rsub(s.r,a.r));
      }
      res=q;
      html=`(${a.str} + ${b.str}) ÷ ${c.str}`;
      steps=`有括號，先計括號：${a.str} + ${b.str} = ${s.str}<br>再計除法：${s.str} ÷ ${c.str} = ${q.str}`;
      trap=radd(a.r,rdiv(b.r,c.r)); trapExpr=`${a.str} + ${b.str} ÷ ${c.str}`; why='唔理括號';
    } else {
      a=I(5,30); b=I(2,9); c=I(2,9); d=I(2,20);
      bc=ratTok(rmul(b.r,c.r));
      const x=ratTok(radd(a.r,bc.r)); res=ratTok(rsub(x.r,d.r));
      if(res.r.n<=0) continue;
      html=`${a.str} + ${b.str} × ${c.str} − ${d.str}`;
      steps=`先計乘法：${b.str} × ${c.str} = ${bc.str}<br>再由左至右計加減：${a.str} + ${bc.str} = ${x.str}，${x.str} − ${d.str} = ${res.str}`;
      trap=rsub(rmul(radd(a.r,b.r),c.r),d.r); trapExpr=`(${a.str} + ${b.str}) × ${c.str} − ${d.str}`; why='由左至右計';
    }
    if(!res || res.str===null || res.r.n<=0) continue;
    let trapLine='';
    if(trap && trap.n>0){
      const ts=ratToDec(trap);
      if(ts!==null && ts!==res.str) trapLine=`<br>⚠️ 如果${why}，會變成 ${trapExpr} = ${ts}，呢個係錯嘅！`;
    }
    const expl = `${steps}${trapLine}<br>記住：先乘除，後加減；有括號先計括號，唔好由左至右一路計。`;
    return mkNum(6, `${html} = {A}`, res.str, expl, {});
  }
}
function buildL6(){
  const kinds=shuffle(KINDS6.concat(['a+bxc','a+b/c']));
  return collect(10, i=>genL6(kinds[i]));
}

/* ═══ 第 8 關：分數加減乘除（選擇題） ═══ */
function fracOperand(allowMixed){
  for(;;){
    const d=pick([2,3,4,5,6,8,9,10,12]), n=rnd(1,d-1);
    if(gcd(n,d)!==1) continue;
    const w = (allowMixed && Math.random()<0.25) ? rnd(1,3) : 0;
    return {w, n, d, num:w*d+n};
  }
}
const opHtml = o => o.w ? `${o.w}${F(o.n,o.d)}` : F(o.n,o.d);
const valKey = (n,d)=>{ const g=gcd(n,d)||1; return (n/g)+'/'+(d/g); };
function genL8(op){
  op = op || pick(['+','−','×','÷']);
  for(let t=0;t<2000;t++){
    let A=fracOperand(true), B=fracOperand(true);
    const pA=A.num, qA=A.d, pB=B.num, qB=B.d;
    let rn, rd, L=1;
    if(op==='+' || op==='−'){
      if(qA===qB && Math.random()<0.8) continue;
      L=lcm(qA,qB); if(L>36) continue;
      if(op==='−'){
        const x=pA*qB, y=pB*qA;
        if(x===y) continue;
        if(x<y){ const T=A; A=B; B=T; }
      }
    } else if(A.num===B.num && A.d===B.d) continue;
    const a1=A.num, a2=A.d, b1=B.num, b2=B.d;
    if(op==='+'){ rn=a1*b2+b1*a2; rd=a2*b2; }
    else if(op==='−'){ rn=a1*b2-b1*a2; rd=a2*b2; }
    else if(op==='×'){ rn=a1*b1; rd=a2*b2; }
    else { rn=a1*b2; rd=a2*b1; }
    const g=gcd(rn,rd), sn=rn/g, sd=rd/g;
    if(sn>72 || sd>36) continue;
    const correct=showFrac(sn,sd), ck=valKey(sn,sd);

    /* 常見錯法 */
    let raw=[];
    if(op==='+'){
      raw=[[a1+b1,a2+b2],[a1+b1,L],[a1*b2+b1,a2*b2],[a1*b2+b1*a2+a2,a2*b2]];
    } else if(op==='−'){
      raw=[[a1-b1,a2-b2],[a1-b1,L],[a1*b2-b1,a2*b2],[a1*b2-b1*a2+a2,a2*b2]];
    } else if(op==='×'){
      raw=[[a1*b2,a2*b1],[a1*b2+b1*a2,a2*b2],[a1*b1,a2],[a1*b1,a2+b2]];
    } else {
      raw=[[a1*b1,a2*b2],[a2*b1,a1*b2],[a1*b2+1,a2*b1],[a1*b2,a2*b1+1]];
    }
    const used=new Set([ck]), ds=[];
    const addCand=(n,d,maxN,maxD)=>{
      if(!(n>0 && d>0) || n>maxN || d>maxD) return;
      const k=valKey(n,d); if(used.has(k)) return;
      used.add(k); ds.push(showFrac(n,d));
    };
    raw.forEach(r=>{ if(ds.length<3) addCand(r[0],r[1],500,250); });
    [[sn+1,sd],[sn-1,sd],[sn,sd+1],[sn,sd-1],[sn+2,sd],[sn+sd,sd]].forEach(r=>{ if(ds.length<3) addCand(r[0],r[1],150,150); });
    if(ds.length<3) continue;

    const opts=shuffle([correct].concat(ds.slice(0,3)));
    const lines=[];
    const conv=[];
    if(A.w) conv.push(`${opHtml(A)} = ${F(A.num,A.d)}`);
    if(B.w) conv.push(`${opHtml(B)} = ${F(B.num,B.d)}`);
    if(conv.length) lines.push(`先將帶分數化成假分數：${conv.join('，')}`);
    const fin = (n,d)=> (gcd(n,d)>1 || n>=d) ? ` = ${showFrac(n,d)}` : '';
    if(op==='+' || op==='−'){
      const sym = op;
      if(qA===qB){
        lines.push(`分母相同，只需要分子${op==='+'?'相加':'相減'}：${F(a1,a2)} ${sym} ${F(b1,b2)} = ${F(rn/a2,a2)}${fin(rn/a2,a2)}`);
        // 分母相同時 rn/a2 = a1±b1
      } else {
        const x=a1*L/a2, y=b1*L/b2, z=op==='+'?x+y:x-y;
        const conv2=[];
        if(a2!==L) conv2.push(`${F(a1,a2)} = ${F(x,L)}`);
        if(b2!==L) conv2.push(`${F(b1,b2)} = ${F(y,L)}`);
        lines.push(`分母唔同，要先通分（${a2} 同 ${b2} 嘅最小公倍數係 ${L}）：${conv2.join('，')}`);
        lines.push(`${F(x,L)} ${sym} ${F(y,L)} = ${F(z,L)}${fin(z,L)}`);
        lines.push(`唔可以分子${op==='+'?'加':'減'}分子、分母${op==='+'?'加':'減'}分母！`);
      }
    } else if(op==='×'){
      lines.push(`分子乘分子，分母乘分母：${F(a1,a2)} × ${F(b1,b2)} = ${F(rn,rd)}${fin(rn,rd)}`);
    } else {
      lines.push(`除以一個分數，等於乘以佢嘅倒數（分子分母對調，要倒轉第二個分數）：`);
      lines.push(`${F(a1,a2)} ÷ ${F(b1,b2)} = ${F(a1,a2)} × ${F(b2,b1)} = ${F(rn,rd)}${fin(rn,rd)}`);
    }
    lines.push(`答案：<b>${correct}</b>`);
    return mkMcq(8, `${opHtml(A)} ${op} ${opHtml(B)} = ?`, opts, opts.indexOf(correct), lines.join('<br>'),
      {sub:'答案要約到最簡；大過 1 就用帶分數表示。', fracOp:op});
  }
}
function buildL8(){
  const ops=shuffle(['+','+','−','−','×','×','×','÷','÷','÷']);
  return collect(10, i=>genL8(ops[i]));
}

/* ═══ 第 9 關：單位換算 ═══ */
const UNITS={ m3:{t:'m³',e:6}, L:{t:'L',e:3}, mL:{t:'mL',e:0}, cm3:{t:'cm³',e:0} };
const bigNum = n => n>=100000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ') : String(n);
function genL9(){
  const r=Math.random(); let from,to;
  if(r<0.78){ [from,to]=pick([['L','mL'],['mL','L'],['L','cm3'],['cm3','L'],['m3','L'],['L','m3']]); }
  else if(r<0.88){ [from,to]=pick([['mL','cm3'],['cm3','mL']]); }
  else { [from,to]=pick([['m3','cm3'],['cm3','m3'],['m3','mL'],['mL','m3']]); }
  const ux=UNITS[from], uy=UNITS[to], k=ux.e-uy.e;
  let n,s;
  if(k===3){
    const f=rnd(1,4);
    if(f===1){ n=rnd(2,40); s=0; }
    else if(f===2){ n=rnd(11,99); s=1; if(n%10===0) n++; }
    else if(f===3){ n=rnd(1,9); s=1; }
    else { n=rnd(5,99); s=2; if(n%10===0) n++; }
  } else if(k===-3){
    n=rnd(100,9999); s=0;
  } else if(k===0){
    n=rnd(20,990); s=0;
  } else if(k===6){
    n=rnd(1,99); s=3; if(n%10===0) n++;
  } else {
    n=rnd(1,99)*1000; s=0;
  }
  const src=fmtDec(n,s), ans=shiftStr(n,s,k);
  const shifted = k>=s ? ans : (k>0 ? fmtFixed(n,s-k) : fmtFixed(n,s-k));
  const moved = (k>=s) ? `${src} → ${ans}${k>s?`（後面補 ${k-s} 個 0）`:''}` : `${src} → ${shifted}${shifted!==ans?`，即 ${ans}`:''}`;
  let how;
  if(k===0){
    how=`<b>${ux.t} → ${uy.t}</b>：1 mL = 1 cm³，所以數值唔變：${src} ${ux.t} = ${ans} ${uy.t}`;
  } else if(k>0){
    how=`<b>${ux.t} → ${uy.t}</b>：由大單位轉去細單位，× ${bigNum(pow10(k))}，小數點向右移 ${k} 個位：${moved}`;
    if(k===6) how+=`<br>（${ux.t} → L → ${uy.t}，每一步 × 1000，兩步就移 6 個位）`;
  } else {
    how=`<b>${ux.t} → ${uy.t}</b>：由細單位轉去大單位，÷ ${bigNum(pow10(-k))}，小數點向左移 ${-k} 個位：${moved}`;
    if(k===-6) how+=`<br>（${ux.t} → L → ${uy.t}，每一步 ÷ 1000，兩步就移 6 個位）`;
  }
  const expl=`${how}<br>記住：大 → 細 × 1000，細 → 大 ÷ 1000，小數點移 3 個位。<br>1 m³ = 1000 L，1 L = 1000 mL = 1000 cm³。`;
  return mkNum(9, `${src} ${ux.t} = {A} ${uy.t}`, ans, expl, {unit:' '+uy.t, meta:{from,to}});
}

/* ═══ 第 10 關：取近似值 ═══ */
function genL10(k){
  k = k || pick([1,2]);
  for(let t=0;t<2000;t++){
    const f=Math.random(); let Nn,Ns;
    if(f<0.6){ Nn=rnd(101,999); Ns=1; }
    else if(f<0.85){ Nn=rnd(20,99); Ns=0; }
    else { Nn=rnd(1001,4999); Ns=2; }
    if(Ns>0 && Nn%10===0) continue;
    const D=pick([3,6,7,7,9,9,11,12,13,14,17,19]);
    const den=D*pow10(Ns);
    if((Nn*pow10(k))%den===0) continue;
    const digits=(m)=>{ const a=Nn*pow10(m); return (a-a%den)/den; };
    const Qt=digits(k+1), nextD=Qt%10, base=(Qt-nextD)/10;
    const rounded=base+(nextD>=5?1:0);
    const Qshow=digits(k+2);
    const exact=((Nn*pow10(k+2))%den===0);
    const N=fmtDec(Nn,Ns);
    const ansFixed=fmtFixed(rounded,k), ans=fmtDec(rounded,k);
    const trunc=fmtFixed(base,k);
    const kk = k===1?'1 位':'2 位';
    const step3 = nextD>=5
      ? `${nextD} ≥ 5，進 1：${trunc} → ${ansFixed}`
      : `${nextD} &lt; 5，捨去，保持 ${trunc}`;
    const expl =
      `<b>① 計到下一個位</b>：${N} ÷ ${D} = ${fmtFixed(Qshow,k+2)}${exact?'':'…'}<br>`+
      `<b>② 睇下一個位</b>：取至 ${kk}小數，要睇第 ${k+1} 位小數，係 <b>${nextD}</b>。<br>`+
      `<b>③ 夠 5 進 1，唔夠 5 捨去</b>：${step3}<br>`+
      `答案：<b>${ansFixed}</b>`;
    return mkNum(10, `${N} ÷ ${D} ≈ {A}`, ans, expl, {sub:`（取至 ${kk}小數）`, meta:{k}});
  }
}
function buildL10(){
  const ks=shuffle([1,1,1,1,1,2,2,2,2,2]);
  return collect(10, i=>genL10(ks[i]));
}

/* ═══ 第 12–20 關：分數・小數・百分數 ═══
   作答用「輸入格」（type:'ent'）：小數模式／分數模式（整數・分子・分母）＋ % 掣。
   q.sol＝標準答案：{form:'frac'|'dec'|'pct', r:已約簡有理數, dp?, needFrac?, trap?, mode0?}
     frac：要寫成最簡分數（大過 1 用帶分數）　dec：要寫成小數（dp＝要取幾多個小數位）
     pct ：要寫成百分數（r＝% 前面嗰個數；needFrac＝答案要用帶分數，唔可以用小數）
   所有數值用整數有理數 R(n,d) 計，完全唔用浮點數。分數一律用 F(n,d)（畫面上係直式分數）。 */
const CN='零一二三四五六七八九';
function cnInt(n){            // 0–999 嘅讀法：85→八十五、16→十六、105→一百零五、150→一百五十
  if(n===0) return '零';
  const h=Math.floor(n/100), t=Math.floor(n/10)%10, o=n%10;
  let s='';
  if(h) s+=CN[h]+'百';
  if(t) s+=((h===0 && t===1)?'':CN[t])+'十';
  else if(h && o) s+='零';
  if(o) s+=CN[o];
  return s;
}
function cnNum(str){          // '16.2'→十六點二、'0.9'→零點九、'6.75'→六點七五
  const p=str.split('.');
  let s=cnInt(+p[0]);
  if(p[1]) s+='點'+p[1].split('').map(c=>CN[+c]).join('');
  return s;
}
const readPct = str => '百分之'+cnNum(str);
const chengOf = P => CN[Math.floor(P/10)]+'成'+(P%10===5?'半':'');     // 85→八成半、80→八成

const mixHtml = (w,n,d) => (w?String(w):'')+F(n,d);
function ratMix(r){ const w=Math.floor(r.n/r.d); return {w, n:r.n-w*r.d, d:r.d}; }
function ratHtml(r){ const m=ratMix(r); return m.n===0 ? String(m.w) : mixHtml(m.w,m.n,m.d); }   // r 要已約簡
function numHtml(r){ const s=ratToDec(r); return s!==null ? s : ratHtml(r); }
function sigDigits(str){ return str.replace('.','').replace(/^0+/,'').replace(/0+$/,'').length; }
function decToNS(str){ const p=str.split('.'), f=p[1]||''; return {n:+(p[0]+f), s:f.length}; }
/* r 四捨五入（夠 5 進 1）至 k 位小數，回傳放大 10^k 倍嘅整數 */
function roundScaled(r,k){ const p=pow10(k); return Math.floor((2*r.n*p + r.d)/(2*r.d)); }
/* n ÷ d：整數部分同頭 k 個小數位（唔四捨五入） */
function longDiv(n,d,k){
  const ip=Math.floor(n/d); let rem=n-ip*d, ds='';
  for(let i=0;i<k;i++){ rem*=10; const q=Math.floor(rem/d); ds+=q; rem-=q*d; }
  return {ip, ds, rem};
}
const solKey = s => `${s.form}:${s.r.n}|${s.r.d}${s.dp?`:dp${s.dp}`:''}`;
function mkEnt(topic, html, sol, ansHtml, expl, extra){
  return Object.assign({type:'ent', topic, html, sol, ans:solKey(sol), ansHtml, expl, unit:'', sub:''}, extra||{});
}
/* 4 選 1：correct 係正確選項，must／opt 係 {t, why}（常犯錯誤選項）；must 一定出，opt 隨機補 */
function mcqObj(correct, must, opt){
  const seen=new Set([correct]), wr=[];
  const pool = must.concat(shuffle(opt));
  for(const w of pool){ if(wr.length<3 && !seen.has(w.t)){ seen.add(w.t); wr.push(w); } }
  if(wr.length<3) return null;
  const opts=shuffle([correct].concat(wr.map(w=>w.t)));
  return {opts, idx:opts.indexOf(correct), whys:wr.map(w=>w.why)};
}

/* ═══ 第 12 關：小數 → 最簡分數 ═══ */
function genL12(dpWant, mixWant){
  for(let t=0;t<800;t++){
    const dp=dpWant||pick([1,1,2,2,3]), lim=pow10(dp);
    const f=rnd(1,lim-1); if(f%10===0) continue;                 // 小數最後一位唔好係 0
    const mixed = mixWant===undefined ? Math.random()<0.6 : !!mixWant;
    const w = mixed ? rnd(1,12) : 0;
    const N=w*lim+f, dec=fmtFixed(N,dp), r=R(N,lim), g=gcd(f,lim);
    const ws = w>0 ? String(w) : '';
    const L=[];
    L.push(`<b>① 數小數位</b>：${dec} 小數點後有 ${dp} 個位，分母就有 ${dp} 個 0，即係 ${lim}。`);
    L.push(w>0
      ? `<b>② 整數照寫，小數部分寫成分數</b>：${dec} = ${ws}${F(f,lim)}`
      : `<b>② 寫成分數</b>：${dec} = ${F(f,lim)}`);
    L.push(g>1
      ? `<b>③ 約簡</b>：分子、分母同時 ÷ ${g}：${ws}${F(f,lim)} = ${ws}${F(f/g,lim/g)}`
      : `<b>③ 約簡</b>：${F(f,lim)} 已經係最簡分數，唔使再約。`);
    L.push(`答案：<b>${ratHtml(r)}</b>`);
    return mkEnt(12, `${dec} = {A}`, {form:'frac', r, mode0:'frac'}, ratHtml(r), L.join('<br>'),
      {sub:'寫成最簡分數（大過 1 要用帶分數）', meta:{dec}});
  }
}
function buildL12(){
  const dps=shuffle([1,1,1,2,2,2,2,3,3,3]), mx=shuffle([1,1,1,1,1,1,0,0,0,0]);
  return collect(10, i=>genL12(dps[i], mx[i]));
}

/* ═══ 第 13 關：分數 → 小數（準確值／取近似值） ═══ */
function genL13(kind){
  kind = kind || pick(['ex','exm','exm','ap1','ap1','ap2','ap2','ap2']);
  for(let t=0;t<1500;t++){
    if(kind==='ex' || kind==='exm'){
      const d=pick([2,4,5,8,10,20,25,40,50,100]);
      const n=rnd(1,d-1);
      if(kind==='ex' && gcd(n,d)>1 && Math.random()<0.7) continue;      // 多數出最簡分數
      const w = kind==='exm' ? rnd(1,9) : 0;
      const val=R(w*d+n,d), dec=ratToDec(val);
      if(dec===null) continue;
      let k=1; while(pow10(k)%d!==0) k++;                               // d 除得盡 10^k
      const T=pow10(k), m=T/d, sc=n*m, part=fmtDec(sc,k);
      const L=[];
      L.push(m===1
        ? `<b>① 分母已經係 ${T}</b>：${F(n,d)} = ${part}`
        : `<b>① 分母變成 ${T}</b>：${d} × ${m} = ${T}，分子都要 × ${m}：${F(n,d)} = ${F(sc,T)} = ${part}`);
      if(w>0) L.push(`<b>② 整數照寫</b>：${w}${F(n,d)} = ${w} + ${part} = ${dec}`);
      L.push(`<b>${w>0?'③':'②'} 或者用除法</b>：分子 ÷ 分母：${n} ÷ ${d} = ${part}`);
      L.push(`答案：<b>${dec}</b>`);
      return mkEnt(13, `${mixHtml(w,n,d)} = {A}`, {form:'dec', r:val, mode0:'dec'}, dec, L.join('<br>'),
        {sub:'寫成小數', meta:{n,d,w}});
    }
    /* 取近似值：循環小數，計多一個位，夠 5 進 1 */
    const k = kind==='ap1' ? 1 : 2;
    const d=pick([3,6,7,9,11,12,13,15,18]);
    const n=rnd(1,d-1);
    const fr=R(n,d);
    if(ratToDec(fr)!==null) continue;                                    // 要唔盡嘅小數
    const rf=roundScaled(fr,k);
    if(rf%10===0 || rf>=pow10(k)) continue;                              // 避免尾數 0 同進到 1
    const w = (kind==='ap2' ? Math.random()<0.5 : Math.random()<0.25) ? rnd(1,9) : 0;
    const ld=longDiv(n,d,k+2), digs=ld.ds, nd=+digs[k], trunc=digs.slice(0,k);
    const fracStr=fmtFixed(rf,k), total=fmtFixed(w*pow10(k)+rf,k);
    const kName = k===1 ? '取至十分位（1 位小數）' : '取至兩個小數位';
    const L=[];
    if(w>0) L.push(`整數 ${w} 照寫，只計分數部分 ${F(n,d)}。`);
    L.push(`<b>① 計多一個位</b>：${n} ÷ ${d} = 0.${digs}…`);
    L.push(`<b>② 睇第 ${k+1} 位小數</b>：${kName}，要睇第 ${k+1} 位小數，係 <b>${nd}</b>。`);
    L.push(nd>=5
      ? `<b>③ 夠 5 進 1</b>：${nd} ≥ 5，進 1：0.${trunc} → ${fracStr}`
      : `<b>③ 唔夠 5 捨去</b>：${nd} &lt; 5，捨去，保持 ${fracStr}`);
    if(w>0) L.push(`<b>④ 加返整數</b>：${w} + ${fracStr} = ${total}`);
    L.push(`答案：<b>${total}</b>`);
    return mkEnt(13, `${mixHtml(w,n,d)} ≈ {A}`,
      {form:'dec', r:R(w*pow10(k)+rf, pow10(k)), dp:k, mode0:'dec'}, total, L.join('<br>'),
      {sub:`取近似值：${kName}`, meta:{n,d,w,k}});
  }
}
function buildL13(){
  const ks=shuffle(['ex','ex','exm','exm','exm','ap1','ap1','ap2','ap2','ap2']);
  return collect(10, i=>genL13(ks[i]));
}

/* ═══ 第 14 關：百分數 → 最簡分數 ═══ */
function genL14(kind){
  kind = kind || pick(['int','int','int','dec1','dec1','dec1','dec2','dec2','over','over']);
  for(let t=0;t<800;t++){
    let P,s=0;
    if(kind==='int'){ P=rnd(2,98); }
    else if(kind==='dec1'){ s=1; P=rnd(1,999); if(P%10===0) continue; }       // 0.4%、87.5%、8.4%、7.5%
    else if(kind==='dec2'){ s=2; P=rnd(25,2999); if(P%10===0) continue; }     // 6.75%、0.25%
    else { P=rnd(101,399); if(P%100===0) continue; }                           // 158%、345%
    const D=100*pow10(s), pStr=fmtDec(P,s), g=gcd(P,D), r=R(P,D);
    const L=[];
    L.push(`<b>① 去 %，放喺 100 上面</b>：${pStr}% = ${F(pStr,100)}`);
    if(s>0) L.push(`<b>② 分子有小數，上下一齊 × ${pow10(s)}</b>：${F(pStr,100)} = ${F(P,D)}`);
    if(P>=D){
      const w=Math.floor(P/D), rem=P-w*D, g2=gcd(rem,D);
      L.push(`<b>② 假分數化成帶分數</b>：${F(P,D)} = ${w}${F(rem,D)}`);
      L.push(g2>1
        ? `<b>③ 約簡</b>：分子、分母同時 ÷ ${g2}：${w}${F(rem,D)} = ${w}${F(rem/g2,D/g2)}`
        : `<b>③ 約簡</b>：${F(rem,D)} 已經係最簡分數。`);
    } else {
      L.push(g>1
        ? `<b>${s>0?'③':'②'} 約簡</b>：分子、分母同時 ÷ ${g}：${F(P,D)} = ${F(P/g,D/g)}`
        : `<b>${s>0?'③':'②'} 約簡</b>：${F(P,D)} 已經係最簡分數，唔使再約。`);
    }
    L.push(`答案：<b>${ratHtml(r)}</b>`);
    return mkEnt(14, `${pStr}% = {A}`, {form:'frac', r, mode0:'frac'}, ratHtml(r), L.join('<br>'),
      {sub:'寫成最簡分數（大過 1 要用帶分數）', meta:{pct:pStr, kind}});
  }
}
function buildL14(){
  const ks=shuffle(['int','int','int','dec1','dec1','dec1','dec2','dec2','over','over']);
  return collect(10, i=>genL14(ks[i]));
}

/* ═══ 第 15 關：百分數 → 小數（包括「分數 %」） ═══ */
const FRAC_PCT=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,8],[3,8],[5,8],[7,8],[1,10]];
function genL15(kind){
  kind = kind || pick(['pdec','pdec','pdec','pint','pint','pmix','pmix','pfrac','pfrac','pfrac']);
  for(let t=0;t<800;t++){
    let disp, pr, pad='';
    if(kind==='pdec'){
      const P=rnd(11,999); if(P%10===0) continue;
      pr=R(P,10); disp=fmtDec(P,1);
    } else if(kind==='pint'){
      const P=pick([rnd(2,9), rnd(11,99), rnd(101,260)]); if(P%100===0) continue;
      pr=R(P,1); disp=String(P); if(P<10) pad='（前面要補 0）';
    } else if(kind==='pmix'){
      const w=rnd(3,40), ab=pick([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5]]);
      pr=R(w*ab[1]+ab[0], ab[1]); disp=mixHtml(w,ab[0],ab[1]);
    } else {
      const ab=pick(FRAC_PCT);
      pr=R(ab[0],ab[1]); disp=F(ab[0],ab[1]);
    }
    const val=R(pr.n, pr.d*100), dec=ratToDec(val), pdec=ratToDec(pr);
    if(dec===null || pdec===null) continue;
    const L=[];
    if(kind==='pint' || kind==='pdec'){
      L.push(`<b>① 去 %</b>：% 即係「÷ 100」，去 % 就係小數點向左移 2 個位。`);
      L.push(`<b>② 移位</b>：${disp}% = ${dec}${pad}`);
    } else if(kind==='pmix'){
      const m=ratMix(pr), fd=ratToDec(R(m.n,m.d));
      L.push(`<b>① 先將分數變小數</b>：${m.w}${F(m.n,m.d)}% = ${pdec}%（${m.n} ÷ ${m.d} = ${fd}）`);
      L.push(`<b>② 去 %</b>：小數點向左移 2 個位：${pdec}% = ${dec}`);
    } else {
      const m=ratMix(pr);
      L.push(`<b>① 先將分數變小數</b>：${F(m.n,m.d)}% = ${pdec}%（${m.n} ÷ ${m.d} = ${pdec}）`);
      L.push(`<b>② 去 %</b>：小數點向左移 2 個位：${pdec}% = ${dec}`);
      L.push(`⚠️ 分數 % 都要 ÷ 100，唔好漏咗呀！`);
    }
    L.push(`答案：<b>${dec}</b>`);
    return mkEnt(15, `${disp}% = {A}`, {form:'dec', r:val, mode0:'dec'}, dec, L.join('<br>'),
      {sub:'寫成小數', meta:{kind}});
  }
}
function buildL15(){
  const ks=shuffle(['pdec','pdec','pdec','pint','pint','pmix','pmix','pfrac','pfrac','pfrac']);
  return collect(10, i=>genL15(ks[i]));
}

/* ═══ 第 16 關：分數／小數 → 百分數 ═══ */
function genL16(kind){
  kind = kind || pick(['dec','dec','dec','dec','term','term','term','term','nt','nt']);
  for(let t=0;t<1500;t++){
    if(kind==='dec'){
      const dp=pick([1,1,2,3]), lim=pow10(dp);
      const f=rnd(1,lim-1); if(f%10===0) continue;
      const w=pick([0,0,0,1,2,3,4,5,6,7,8]);
      const N=w*lim+f, dec=fmtFixed(N,dp);
      const pr=R(N*100,lim), ps=ratToDec(pr);
      if(ps===null) continue;
      const L=[];
      L.push(`<b>① 加 % 就係 × 100%</b>：小數點向右移 2 個位。`);
      L.push(`<b>② 移位</b>：${dec} = ${ps}%`);
      L.push(`答案：<b>${ps}%</b>`);
      return mkEnt(16, `${dec} = {A}`, {form:'pct', r:pr, mode0:'dec'}, ps+'%', L.join('<br>'),
        {sub:'寫成百分數', meta:{kind}});
    }
    if(kind==='term'){
      const sty=pick(['proper','proper','mixed','mixed','imp']);
      let w=0,n,d,disp;
      if(sty==='imp'){ d=100; n=rnd(101,299); if(n%10===0 && Math.random()<0.5) continue; disp=F(n,d); }
      else {
        d=pick([2,4,5,8,10,20,25,40,50]);
        n=rnd(1,d-1);
        if(sty==='mixed') w=rnd(1,5);
        disp=mixHtml(w,n,d);
      }
      const val=R(w*d+n,d), pr=R(val.n*100,val.d), ps=ratToDec(pr);
      if(ps===null) continue;
      if(sty==='imp' && val.d===1) continue;
      const L=[];
      if(sty==='imp'){
        L.push(`<b>① 分母已經係 100</b>：${F(n,d)} = ${n}%（分子就係百分之幾）`);
      } else {
        const fracPct = ratToDec(R(n*100,d));                       // 分數部分嘅百分數
        const part = (100%d===0)
          ? `${d} × ${100/d} = 100，分子都要 × ${100/d}：${F(n,d)} = ${F(n*(100/d),100)} = ${fracPct}%`
          : `${F(n,d)} × 100% = ${fracPct}%（${n} × 100 ÷ ${d} = ${fracPct}）`;
        if(w>0){
          L.push(`<b>① 整數部分</b>：${w} = ${w*100}%`);
          L.push(`<b>② 分數部分</b>：${part}`);
          L.push(`<b>③ 加埋</b>：${w*100}% + ${fracPct}% = ${ps}%`);
        } else {
          L.push(`<b>① ${100%d===0?'分母變成 100':'× 100%'}</b>：${part}`);
          if(100%d===0 && ps.indexOf('.')<0){
            L.push(`⚠️ ${F(n*(100/d),100)} 嘅分子 ${n*(100/d)} 就係百分之幾，答案係 ${ps}%，唔係 ${Number(ps)*10}%。`);
          }
        }
      }
      L.push(`答案：<b>${ps}%</b>`);
      return mkEnt(16, `${disp} = {A}`, {form:'pct', r:pr, mode0:'dec'}, ps+'%', L.join('<br>'),
        {sub:'寫成百分數', meta:{kind}});
    }
    /* nt：除唔盡，答案以分數表示（帶分數） */
    const d=pick([3,3,6,7,7,9,11,12]);
    const n=rnd(1,d-1);
    const w = Math.random()<0.2 ? rnd(1,3) : 0;
    const val=R(w*d+n,d);
    const pr=R(val.n*100,val.d);
    if(ratToDec(pr)!==null) continue;                                   // 要除唔盡
    const N2=w*d+n, N100=N2*100, qq=Math.floor(N100/d), rem=N100-qq*d, g=gcd(rem,d);
    const L=[];
    if(w>0) L.push(`<b>① 先化成假分數</b>：${w}${F(n,d)} = ${F(N2,d)}`);
    L.push(`<b>${w>0?'②':'①'} × 100%</b>：${F(N2,d)} × 100% = ${F(N100,d)}% = ${qq}${F(rem,d)}%`);
    if(g>1) L.push(`<b>${w>0?'③':'②'} 約簡</b>：分子、分母同時 ÷ ${g}：${qq}${F(rem,d)}% = ${qq}${F(rem/g,d/g)}%`);
    L.push(`答案：<b>${qq}${F(rem/g,d/g)}%</b>（除唔盡，所以要用帶分數，唔可以寫成小數）`);
    return mkEnt(16, `${mixHtml(w,n,d)} = {A}`, {form:'pct', r:pr, needFrac:true, mode0:'frac'},
      ratHtml(pr)+'%', L.join('<br>'), {sub:'寫成百分數（答案以分數表示）', meta:{kind}});
  }
}
function buildL16(){
  const ks=shuffle(['dec','dec','dec','dec','term','term','term','term','nt','nt']);
  return collect(10, i=>genL16(ks[i]));
}

/* ═══ 第 17 關：百分數讀法（選擇題） ═══ */
function genL17(kind){
  kind = kind || pick(['rint','rint','rint','rdec','rdec','rdec','box','box','box','cheng']);
  for(let t=0;t<800;t++){
    if(kind==='rint'){
      const big=Math.random()<0.2;
      const N = big ? rnd(101,199) : rnd(11,99);
      if(N%10===0) continue;
      const s=String(N), correct=readPct(s);
      const dgt=s.split('').map(c=>CN[+c]).join('');
      const decRead = big ? `百分之${CN[+s[0]]}點${CN[+s[1]]}${CN[+s[2]]}` : `百分之${CN[+s[0]]}點${CN[+s[1]]}`;
      const decVal  = big ? fmtDec(N,2) : fmtDec(N,1);
      const revS=s.split('').reverse().join('');
      const must=[
        {t:dgt, why:`「${dgt}」係逐個數字讀，冇讀「百分之」。`},
        {t:`${cnInt(N)}分之一百`, why:`「${cnInt(N)}分之一百」倒轉咗：% 係「百分之」，100 係分母。`}
      ];
      const opt=[{t:decRead, why:`「${decRead}」係 ${decVal}%，小數點位置錯咗。`}];
      if(revS[0]!=='0' && +revS!==N) opt.push({t:readPct(revS), why:`「${readPct(revS)}」係 ${+revS}%，數字倒轉咗。`});
      const mc=mcqObj(correct, must, opt); if(!mc) continue;
      const ch = (!big && N%10===5) ? `，即是「${chengOf(N)}」` : '';
      const expl = `<b>${N}%</b> 讀作「<b>${correct}</b>」${ch}。<br>% 就係「百分之」，數字照讀：${cnInt(N)}。<br>`+mc.whys.join('<br>');
      return mkMcq(17, `${N}% 讀作？`, mc.opts, mc.idx, expl, {sub:'邊個係正確讀法？'});
    }
    if(kind==='rdec'){
      const style=pick(['xy','0y','xyz']);
      let x, fs;
      if(style==='xy'){ x=rnd(1,49); fs=String(rnd(1,9)); }
      else if(style==='0y'){ x=0; fs=String(rnd(1,9)); }
      else { x=rnd(1,30); fs=String(rnd(11,99)); if(+fs%10===0) continue; }
      const str=x+'.'+fs, correct=readPct(str);
      const all=+(String(x)+fs), left=fmtDec(all, fs.length+1);
      const must=[], opt=[];
      if(x>0) must.push({t:`${cnInt(x)}分之${cnInt(+fs)}`, why:`「${cnInt(x)}分之${cnInt(+fs)}」係分數讀法；${str}% 要讀「百分之」，小數點讀「點」。`});
      else    must.push({t:`百分之${cnInt(+fs)}`, why:`「百分之${cnInt(+fs)}」係 ${+fs}%，漏咗「零點」。`});
      opt.push({t:readPct(left), why:`「${readPct(left)}」係 ${left}%，小數點位置錯咗。`});
      if(x>0 && all<=999) opt.push({t:`百分之${cnInt(all)}`, why:`「百分之${cnInt(all)}」係 ${all}%，冇理小數點。`});
      if(x===0) opt.push({t:`百分之${cnInt(+fs*10)}`, why:`「百分之${cnInt(+fs*10)}」係 ${+fs*10}%，唔係 ${str}%。`});
      if(fs.length===2) opt.push({t:`百分之${cnInt(x)}點${cnInt(+fs)}`, why:`「百分之${cnInt(x)}點${cnInt(+fs)}」小數點後面要逐個數字讀，唔可以當一個數。`});
      const mc=mcqObj(correct, must, opt); if(!mc) continue;
      const expl = `<b>${str}%</b> 讀作「<b>${correct}</b>」：整數部分照讀，小數點讀「點」，小數點後面逐個數字讀。<br>`+mc.whys.join('<br>');
      return mkMcq(17, `${str}% 讀作？`, mc.opts, mc.idx, expl, {sub:'邊個係正確讀法？'});
    }
    if(kind==='box'){
      let ps;
      if(Math.random()<0.6){ const x=rnd(0,9), y=rnd(1,9); ps=fmtDec(x*10+y,1); }
      else { ps=String(rnd(11,99)); if(+ps%10===0) continue; }
      const {n,s}=decToNS(ps);
      const w10=shiftStr(n,s,1), wd10=shiftStr(n,s,-1), w100=shiftStr(n,s,2), wd100=shiftStr(n,s,-2);
      const mc=mcqObj(ps, [{t:w10, why:`□ = ${w10} 會變成 ${w10}%，唔係 ${ps}%。`}, {t:wd10, why:`□ = ${wd10} 會變成 ${wd10}%，唔係 ${ps}%。`}],
                          [{t:w100, why:`□ = ${w100} 會變成 ${w100}%，唔係 ${ps}%。`}, {t:wd100, why:`□ = ${wd100} 會變成 ${wd100}%，唔係 ${ps}%。`}]);
      if(!mc) continue;
      const expl = `<b>% 就係「每一百」</b>：${ps}% = ${F(ps,100)}，所以 □ = <b>${ps}</b>。<br>讀作「${readPct(ps)}」。<br>`+mc.whys.join('<br>');
      return mkMcq(17, `${ps}% = ${F('□','100')}`, mc.opts, mc.idx, expl, {sub:'□ 係幾多？（分子可以有小數）'});
    }
    /* cheng：成數 */
    const P=pick([10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]);
    const rd=chengOf(P), correct=P+'%';
    const rev=+String(P).split('').reverse().join('');
    const mc=mcqObj(correct,
      [{t:fmtDec(P,1)+'%', why:`${fmtDec(P,1)}% 太細：1 成已經係 10%，${rd}唔係 ${fmtDec(P,1)}%。`},
       {t:(P*10)+'%',      why:`${P*10}% 太大：1 成只係 10%。`}],
      [{t:fmtDec(P,2)+'%', why:`${fmtDec(P,2)}% 太細。`}, {t:rev+'%', why:`${rev}% 係數字倒轉咗。`}]);
    if(!mc) continue;
    const expl = `<b>1 成 = 10%</b>：${rd} = ${fmtDec(P,1)} 成 = ${P}%。<br>${P}% 讀作「${readPct(String(P))}」，即是「${rd}」。<br>`+mc.whys.join('<br>');
    return mkMcq(17, `${rd} 即係幾多 %？`, mc.opts, mc.idx, expl, {sub:'1 成 = 10%'});
  }
}
function buildL17(){
  const ks=shuffle(['rint','rint','rint','rdec','rdec','rdec','box','box','box','cheng']);
  return collect(10, i=>genL17(ks[i]));
}

/* ═══ 第 18 關：方格圖（10×10 同 5×5） ═══ */
function gridHtml(N, cells){
  const body=cells.map(on=>on?'<i class="on"></i>':'<i></i>').join('');
  return `<span class="sgg-box"><span class="sgg sgg-${N}" style="--n:${N}" role="img" aria-label="${N}×${N} 方格圖">${body}</span></span>`;
}
function shadeCells(N, s, pat){
  const total=N*N, cells=new Array(total).fill(false);
  if(pat==='rows'){ for(let i=0;i<s;i++) cells[i]=true; }
  else if(pat==='cols'){ for(let k=0;k<s;k++){ cells[(k%N)*N+Math.floor(k/N)]=true; } }
  else { shuffle(Array.from({length:total},(_,i)=>i)).slice(0,s).forEach(i=>{ cells[i]=true; }); }
  return cells;
}
function genL18(kind){
  kind = kind || pick(['5p','5p','5p','5f','5f','10p','10p','10p','10f','10f']);
  const N=parseInt(kind,10), asPct=kind.slice(-1)==='p', total=N*N;
  const s = N===5 ? rnd(1,24) : rnd(5,95);
  const cells=shadeCells(N, s, pick(['rows','cols','rand','rand']));
  const r=R(s,total), g=gcd(s,total);
  const L=[];
  if(N===5) L.push(`<b>① 數總格數</b>：5 × 5 = 25 格。⚠️ 總共係 25 格，唔係 100 格！`);
  else      L.push(`<b>① 數總格數</b>：10 × 10 = 100 格，每一格就係 1%。`);
  L.push(`<b>② 數著色格</b>：著色 ${s} 格，佔全圖 ${F(s,total)}。`);
  let sol, ansHtml;
  if(asPct){
    const p=R(100*s,total), ps=ratToDec(p);
    if(N===5) L.push(`<b>③ 變成百分數</b>：${F(s,25)} = ${F(s*4,100)} = ${ps}%（分母 × 4 變成 100，分子都要 × 4）`);
    else      L.push(`<b>③ 變成百分數</b>：${F(s,100)} = ${s}%`);
    L.push(`答案：<b>${ps}%</b>`);
    sol={form:'pct', r:p, mode0:'dec'}; ansHtml=ps+'%';
    if(N===5) sol.trap={r:R(s,1), msg:'總共係 25 格，唔係 100 格，再數一數'};
  } else {
    L.push(g>1
      ? `<b>③ 約簡</b>：分子、分母同時 ÷ ${g}：${F(s,total)} = ${F(s/g,total/g)}`
      : `<b>③ 約簡</b>：${F(s,total)} 已經係最簡分數。`);
    L.push(`答案：<b>${ratHtml(r)}</b>`);
    sol={form:'frac', r, mode0:'frac'}; ansHtml=ratHtml(r);
    if(N===5) sol.trap={r:R(s,100), msg:'總共係 25 格，唔係 100 格，再數一數'};
  }
  return mkEnt(18, `${gridHtml(N,cells)}<span class="sgg-ask">著色部分佔全圖 {A}</span>`, sol, ansHtml, L.join('<br>'),
    {sub: asPct ? '用百分數表示' : '用最簡分數表示', meta:{N,s,asPct}});
}
function buildL18(){
  const ks=shuffle(['5p','5p','5p','5f','5f','10p','10p','10p','10f','10f']);
  return collect(10, i=>genL18(ks[i]));
}

/* ═══ 第 19 關：估大細快問快答（選擇題） ═══ */
function genL19(){
  for(let t=0;t<1500;t++){
    const d=pick([2,3,4,5,6,7,8,9,10,12,15,16,20,25,30,40,50]);
    const w = Math.random()<0.25 ? rnd(1,3) : 0;
    const n=rnd(1,d-1);
    if(gcd(n,d)!==1) continue;                                           // 用最簡分數
    const val=R(w*d+n,d);
    const pr=R(val.n*100,val.d), ex=ratToDec(pr);
    let S, approx=false;
    if(ex!==null){ if(sigDigits(ex)>3) continue; S=ex; }
    else { const rn=Math.floor((2*pr.n+pr.d)/(2*pr.d)); if(rn<1) continue; S=String(rn); approx=true; }
    const {n:SN, s:SS}=decToNS(S);
    const cand=[{v:shiftStr(SN,SS,-2),k:-2},{v:shiftStr(SN,SS,-1),k:-1},{v:S,k:0},{v:shiftStr(SN,SS,1),k:1}];
    if(new Set(cand.map(c=>c.v)).size<4) continue;
    const opts=shuffle(cand.map(c=>c.v+'%')), idx=opts.indexOf(S+'%');
    const disp=mixHtml(w,n,d), isBig=val.n>val.d;
    const L=[];
    L.push(isBig ? `${disp} 大過 1，所以一定大過 100%。` : `${disp} 細過 1，所以一定細過 100%。`);
    const gone=cand.filter(c=>c.k!==0 && (isBig ? Number(c.v)<100 : Number(c.v)>=100)).map(c=>c.v+'%');
    if(gone.length) L.push(`${gone.join('、')} ${isBig?'細過 100%':'有 100% 或者更大'}，一定唔啱。`);
    L.push(`<b>算一算</b>：${disp} × 100% ${approx?'≈':'='} ${S}%`);
    L.push(`答案：<b>${S}%</b>${approx?'（大約）':''}。其他選項只係小數點位置唔同，同估算差好遠。`);
    return mkMcq(19, `${disp} 大約係幾多 %？`, opts, idx, L.join('<br>'),
      {sub:'唔使計到好準，先估一估：細過 1 定大過 1？'});
  }
}

/* ═══ 第 11 關同第 20 關：大混戰 ═══ */
/* 大混戰：按題型清單逐條出；同一輪入面算式一樣嘅（例如 88% 化分數同 88% 化小數）重出一條 */
function mixRound(types){
  const out=[], used=new Set();
  types.forEach(t=>{
    let q=makeQuestion(t);
    for(let i=0;i<40 && used.has(q.html);i++) q=makeQuestion(t);
    used.add(q.html); out.push(q);
  });
  return out;
}
function buildL11(){ return shuffle([1,2,3,4,5,6,7,8,9,10]).map(makeQuestion); }       // 第 11 關照舊：第 1–10 關嘅 10 種題型各 1 條（新題型喺第 12–20 關）
function buildL20(){ return mixRound(shuffle(MIX_PCT).concat(shuffle(MIX_PCT).slice(0,2))); }   // 新 8 種題型各 1 條，再隨機加 2 條

/* ───────── 4. 出題入口 ───────── */
function makeQuestion(t){
  const gen=()=>{
    switch(t){
      case 1: return genL1();
      case 2: return gen2one();
      case 3: return genL3();
      case 4: return genL4();
      case 5: return genL5();
      case 6: return genL6();
      case 7: return genL7();
      case 8: return genL8();
      case 9: return genL9();
      case 10: return genL10();
      case 12: return genL12();
      case 13: return genL13();
      case 14: return genL14();
      case 15: return genL15();
      case 16: return genL16();
      case 17: return genL17();
      case 18: return genL18();
      default: return genL19();
    }
  };
  let q=gen();
  for(let i=0;i<40 && isOld(q);i++) q=gen();   // 做過嘅題盡量唔再出（大混戰用）
  q.tag=LEVELS[t].name;
  return q;
}
function buildLevel(id){
  let qs;
  if(id===1) qs=buildL1();
  else if(id===2) qs=buildL2();
  else if(id===3) qs=buildL3();
  else if(id===4) qs=collect(10, ()=>genL4());
  else if(id===5) qs=collect(10, ()=>genL5());
  else if(id===6) qs=buildL6();
  else if(id===7) qs=collect(10, ()=>genL7());
  else if(id===8) qs=buildL8();
  else if(id===9) qs=collect(10, ()=>genL9());
  else if(id===10) qs=buildL10();
  else if(id===11) qs=buildL11();
  else if(id===12) qs=buildL12();
  else if(id===13) qs=buildL13();
  else if(id===14) qs=buildL14();
  else if(id===15) qs=buildL15();
  else if(id===16) qs=buildL16();
  else if(id===17) qs=buildL17();
  else if(id===18) qs=buildL18();
  else if(id===19) qs=collect(10, ()=>genL19());
  else qs=buildL20();
  qs.forEach(q=>{ if(!q.tag) q.tag=LEVELS[q.topic].name; });
  return qs;
}

/* ───────── 5. 儲存（localStorage 一律包 try/catch） ───────── */
const KEY='hinson_space_math_v1';
/* 答啱一題固定 +4 金幣（冇連擊獎勵）；一關最高 40 分 = 40 金幣 */
const COIN_PER_CORRECT = 4;
const MAX_LEVEL_SCORE  = COIN_PER_CORRECT*10;
/* coins＝而家可以用嘅金幣（扭蛋會扣）；earned＝歷史累積賺到嘅金幣（只加唔減，「小富翁」成就用）；
   rate＝記錄分數時用緊嘅每題金幣數，用嚟認出舊版（每題 +10）存低嘅分數 */
function defaults(){ return {coins:0, earned:0, best:{}, landed:{}, badges:{}, weak:{}, rate:COIN_PER_CORRECT}; }
function load(){
  try{
    const s=localStorage.getItem(KEY);
    if(s){
      const o=JSON.parse(s), d=defaults();
      if(o && typeof o==='object'){
        ['best','landed','badges','weak'].forEach(k=>{ if(o[k] && typeof o[k]==='object') d[k]=o[k]; });
        if(typeof o.coins==='number' && isFinite(o.coins)) d.coins=o.coins;
        /* 舊資料冇 earned：當作以前賺到嘅金幣都係累積 */
        d.earned = (typeof o.earned==='number' && isFinite(o.earned)) ? Math.max(o.earned,d.coins) : d.coins;
        /* 舊版每題 +10（連擊再 +5），最高分可以去到 140；唔換算嘅話新版最多得 40 分，永遠打唔破舊紀錄 */
        if(o.rate!==COIN_PER_CORRECT){
          Object.keys(d.best).forEach(k=>{
            const b=d.best[k];
            if(b && typeof b.score==='number' && isFinite(b.score))
              b.score=Math.min(MAX_LEVEL_SCORE, Math.max(0, Math.round(b.score*COIN_PER_CORRECT/10)));
          });
        }
      }
      return d;
    }
  }catch(e){}
  return defaults();
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(data)); }catch(e){} }
let data = load();

/* ───────── 出題去重：記住細路做過邊啲題，盡量出未做過嘅 ─────────
   每個題型（第 1–10、12–19 關嘅題型，兩個大混戰共用）各記最近 SEEN_CAP 條做過嘅題，只存短 hash；
   放喺獨立嘅 localStorage key，壞咗或者滿咗都唔會影響金幣同進度。
   九因歌（sub2==='times'）本身就要重複操練，唔計入。 */
const SEEN_KEY='hinson_space_seen_v1', SEEN_CAP=1000;
function hashStr(s){
  let h=0x811c9dc5;
  for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); }
  return (h>>>0).toString(36);
}
const qKey = q => hashStr(q.topic+'|'+q.html+'|'+(q.sub||''));   // 第 10 關要靠 sub 分 1 位／2 位小數
function loadSeen(){
  const d={};
  try{
    const o=JSON.parse(localStorage.getItem(SEEN_KEY)||'null');
    if(o && typeof o==='object' && !Array.isArray(o)){
      for(let t=1;t<=19;t++){               // 第 1–10、12–19 關嘅題型（第 11 關、第 20 關係大混戰，共用各題型嘅記憶）
        if(t===11) continue;
        if(Array.isArray(o[t])) d[t]=o[t].filter(x=>typeof x==='string' && x.length>0 && x.length<=10).slice(-SEEN_CAP);
      }
    }
  }catch(e){}
  return d;
}
function saveSeen(){ try{ localStorage.setItem(SEEN_KEY, JSON.stringify(seenData)); }catch(e){} }
let seenData = loadSeen();
const seenCache = {};
function seenSet(t){
  const arr=seenData[t];
  let c=seenCache[t];
  if(!c || c.arr!==arr) c=seenCache[t]={arr, set:new Set(arr||[])};
  return c.set;
}
function isOld(q){ return !!q && q.sub2!=='times' && seenSet(q.topic).has(qKey(q)); }
function rememberQ(q){
  if(!q || q.sub2==='times' || !(q.topic>=1 && q.topic<=19)) return;
  const t=q.topic, k=qKey(q);
  const arr = seenData[t] || (seenData[t]=[]);
  const set = seenSet(t);
  if(set.has(k)){ const i=arr.lastIndexOf(k); if(i>=0) arr.splice(i,1); }
  arr.push(k); set.add(k);
  while(arr.length>SEEN_CAP) set.delete(arr.shift());
}

/* 對外金幣接口（獎品扭蛋機用）：金幣只來自太空數學特訓，扣錢一定要經 spendCoins */
function getCoins(){ return Math.max(0, Math.floor(data.coins) || 0); }
function spendCoins(n){
  n = Math.floor(Number(n));
  if(!isFinite(n) || n<0 || getCoins()<n) return false;
  data.coins -= n;
  save();
  return true;
}
/* 「清除所有資料」用：太空數學特訓進度、金幣同「做過嘅題」記憶一齊清 */
function resetAll(){
  data = defaults(); save(); seenData = {}; saveSeen(); refreshCard();
  try{ if(root.MISTAKES) root.MISTAKES.reset(); }catch(e){}          // 錯題記錄（mistakes.js）一齊清
}

/* ───────── 5b. 輸入格作答（第 12–20 關）：解析同判斷 ─────────
   e＝{mode:'dec'|'frac', dec, whole, num, den, pct, focus}
   判斷結果：ok（啱）／bad（錯）／hint（數值或者寫法有少少問題，提示再試，唔當錯）／empty（未填） */
const ENT_MAX = {dec:9, whole:4, num:7, den:5};          // 每格最多字數（確保計數唔會爆 2^53）
function decParts(s){           // '87.5'→{n:875,dp:1}；'' 或 '.'→null；'87.'→{n:87,dp:0}
  if(typeof s!=='string' || s==='' || s==='.' || !/^\d*\.?\d*$/.test(s)) return null;
  const p=s.split('.'), f=p[1]||'';
  return {n:+((p[0]+f)||'0'), dp:f.length};
}
const rEq = (a,b)=> !!a && !!b && a.n===b.n && a.d===b.d;      // R() 已經約簡，所以逐項相等就係數值相等
function entParse(e){
  const out={mode:e.mode, pct:!!e.pct, empty:false, err:null, r:null, wholeOnly:false,
             numDec:0, dp:0, parts:null, fracImproper:false, fracReduced:true};
  if(e.mode==='dec'){
    const p=decParts(e.dec);
    if(!p){ out.empty=true; return out; }
    out.r=R(p.n, pow10(p.dp)); out.dp=p.dp;
    return out;
  }
  const wS=e.whole||'', nS=(e.num==='.'?'':(e.num||'')), dS=e.den||'';
  const hasN=nS!=='', hasD=dS!=='';
  if(!hasN && !hasD){
    if(wS===''){ out.empty=true; return out; }
    out.wholeOnly=true; out.r=R(+wS,1); return out;           // 淨係填整數
  }
  if(hasN!==hasD){ out.err='incomplete'; return out; }
  const dn=+dS;
  if(!(dn>0)){ out.err='den0'; return out; }
  const np=decParts(nS);
  if(!np){ out.err='incomplete'; return out; }
  const w = wS==='' ? 0 : +wS;
  out.numDec=np.dp;
  out.r = radd(R(w,1), R(np.n, pow10(np.dp)*dn));
  out.parts={w, n:np.n, dp:np.dp, d:dn};
  if(np.dp===0){ out.fracImproper=np.n>=dn; out.fracReduced=gcd(np.n,dn)===1; }
  return out;
}
const HINTS = {
  simplest:  '數值啱，但未化至最簡，再試一次',
  improper:  '假分數要化成帶分數，再試一次',
  needPct:   '記得加 %',
  noPct:     '呢題答案唔使加 %，再試一次',
  incomplete:'分子同分母都要填，再試一次',
  den0:      '分母唔可以係 0，再諗一諗',
  toFrac:    '數值啱，但呢題要寫成最簡分數，撳「分數」再作答',
  toDec:     '呢題要寫成小數，撳「小數」再作答',
  wholeOnly: '答案係分數，記得填埋分子同分母',
  mixedPct:  `答案要用帶分數表示，例如 33${F(1,3)}%，唔好用小數（33.33%）`
};
const hintR = msg => ({res:'hint', msg});
const dpName = dp => dp===1 ? '十分位（1 位小數）' : '兩個小數位';
function judgeEnt(q, e){
  const sol=q.sol, P=entParse(e);
  const OK={res:'ok'}, BAD={res:'bad'};
  if(P.empty) return {res:'empty'};
  if(P.err==='den0') return hintR(HINTS.den0);
  if(P.err==='incomplete') return hintR(HINTS.incomplete);
  const eq=rEq(P.r, sol.r);
  /* 分子有小數點：一定要提示（唔理數值啱唔啱） */
  if(P.parts && P.numDec>0) return hintR(`分子唔可以有小數，先上下一齊 ×${pow10(P.numDec)}`);
  /* 常見錯法（例如 5×5 方格圖當咗 100 格） */
  if(!eq && sol.trap && rEq(P.r, sol.trap.r)) return hintR(sol.trap.msg);
  const intMode = P.mode==='dec' || P.wholeOnly;           // 當小數／整數睇
  if(sol.form==='frac'){
    if(intMode){
      if(P.pct) return eq ? hintR(HINTS.noPct) : BAD;
      if(eq) return sol.r.d===1 ? OK : hintR(HINTS.toFrac);
      if(P.wholeOnly && sol.r.d!==1) return hintR(HINTS.wholeOnly);
      return BAD;
    }
    if(!eq) return BAD;
    if(P.pct) return hintR(HINTS.noPct);
    if(P.fracImproper) return hintR(HINTS.improper);
    if(!P.fracReduced) return hintR(HINTS.simplest);
    return OK;
  }
  if(sol.form==='dec'){
    if(P.parts) return hintR(HINTS.toDec);
    if(P.pct) return eq ? hintR(HINTS.noPct) : BAD;
    if(sol.dp && P.dp!==sol.dp) return hintR(`呢題要取至${dpName(sol.dp)}，再試一次`);   // 取近似值：位數唔啱先提示
    if(!eq) return BAD;
    return OK;
  }
  /* pct：答案要加 % */
  if(intMode){
    if(sol.needFrac && ((P.mode==='dec' && P.dp>0) || P.wholeOnly && !eq)){
      return hintR(P.wholeOnly ? HINTS.wholeOnly : HINTS.mixedPct);
    }
    if(!eq) return BAD;
    return P.pct ? OK : hintR(HINTS.needPct);
  }
  if(!eq) return BAD;
  if(P.fracImproper) return hintR(HINTS.improper);
  if(!P.fracReduced) return hintR(HINTS.simplest);
  return P.pct ? OK : hintR(HINTS.needPct);
}
/* 玩家輸入嘅靜態顯示（答錯後／錯題重溫用），分數一律直式 */
function entStatic(e){
  const pct=e.pct?'%':'';
  if(e.mode==='dec'){
    const t=(e.dec||'').replace(/\.$/,'');
    return (t===''?'？':t)+pct;
  }
  const w=e.whole||'', n=(e.num||'').replace(/\.$/,''), d=e.den||'';
  if(w==='' && n==='' && d==='') return '？'+pct;
  const frac=(n!==''||d!=='') ? F(n!==''?n:'？', d!==''?d:'？') : '';
  return `${w}${frac}${pct}`;
}

/* ───────── 6. 遊戲狀態 ───────── */
const state = {
  screen:'none', level:0, qs:[], idx:0, answered:false, input:'', ent:null,
  correct:0, combo:0, bestCombo:0, score:0,
  log:[], timeDone:0, qAcc:0, qStart:0, qRun:false,
  startTs:0, newBadges:[], timesTotal:0, timesOk:0
};
let tick=null, mounted=false, toastTimer=null;
const $ = id => document.getElementById(id);
const cur = ()=>state.qs[state.idx];
const fmtSecs = t => t>=60 ? `${Math.floor(t/60)} 分 ${(t%60).toFixed(1)} 秒` : `${t.toFixed(1)} 秒`;
const fmtClock = t => { t=Math.floor(t); return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`; };

function qElapsed(){ return state.qAcc + (state.qRun ? (Date.now()-state.qStart)/1000 : 0); }
function startQTimer(){ state.qAcc=0; state.qStart=Date.now(); state.qRun=true; }
function pauseQTimer(){ if(state.qRun){ state.qAcc+=(Date.now()-state.qStart)/1000; state.qRun=false; } }
function resumeQTimer(){ if(!state.qRun && !state.answered && state.screen==='quiz'){ state.qStart=Date.now(); state.qRun=true; } }
/* 答完之後 timeDone 已經包咗呢題嘅用時，唔好重複計 */
const totalTime = ()=>state.timeDone+(state.answered?0:qElapsed());

function sfx(ok){
  try{
    if(typeof gs==='undefined' || !gs.sfx || typeof playBeep!=='function') return;
    if(ok){ playBeep(660,0.08,'sine'); setTimeout(()=>playBeep(880,0.12,'sine'),90); }
    else playBeep(200,0.18,'sawtooth');
  }catch(e){}
}
function toast(html){
  const el=$('sg-toast'); if(!el) return;
  el.innerHTML=html; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),2800);
}
/* 每解鎖一個成就（第一次）獎勵 50 金幣；之前已經解鎖過嘅唔會補發 */
const BADGE_BONUS = 50;
function unlock(id){
  if(data.badges[id]) return;
  data.badges[id]=Date.now();
  state.newBadges.push(id);
  data.coins+=BADGE_BONUS; data.earned+=BADGE_BONUS;
  const b=BADGES.find(x=>x.id===id);
  if(b) toast(`<span>${b.icon}</span> 新成就：<b>${b.name}</b>　<b>+${BADGE_BONUS} 🪙</b>`);
  save();
}

/* ───────── 7. 畫面 HTML ───────── */
const ROCKET_SVG = `<svg viewBox="0 0 120 60" aria-hidden="true">
  <g class="sg-flame"><path d="M30 30 L4 17 Q14 30 4 43 Z" fill="#ffb300"/><path d="M30 30 L14 22 Q21 30 14 38 Z" fill="#ff5252"/></g>
  <path d="M34 21 L16 4 L52 17 Z" fill="#ff5252"/>
  <path d="M34 39 L16 56 L52 43 Z" fill="#ff5252"/>
  <path d="M26 30 C26 11 64 7 110 30 C64 53 26 49 26 30 Z" fill="#f7f9ff" stroke="#b9c6ff" stroke-width="2"/>
  <path d="M84 15 Q102 21 112 30 Q102 39 84 45 Q91 30 84 15 Z" fill="#ff5252"/>
  <circle cx="60" cy="30" r="10" fill="#33a1ff" stroke="#ffffff" stroke-width="3.5"/>
  <circle cx="56.5" cy="26.5" r="3" fill="#ffffff" opacity=".85"/>
</svg>`;

function sceneHtml(L){
  const ticks='<i></i>'.repeat(11);
  return `<div class="sg-scene" style="--pos:0">
    <div class="sg-stars2"></div>
    <div class="sg-earth"><span>地球</span></div>
    <div class="sg-ticks">${ticks}</div>
    <div class="sg-planet sg-planet-${L.id}"><span class="sg-pname">${L.planet}</span></div>
    <div class="sg-rocket">${ROCKET_SVG}</div>
  </div>`;
}

const KEYPAD_HTML = ['7','8','9','del','4','5','6','clr','1','2','3','ok','0','dot'].map(k=>{
  const label = {del:'⌫', clr:'清空', ok:'確定 ✓', dot:'.'}[k] || k;
  const cls = {del:'sg-key-del', clr:'sg-key-clr', ok:'sg-key-ok', dot:'sg-key-dot'}[k] || '';
  const aria = {del:'刪除', clr:'清空', ok:'確定', dot:'小數點'}[k];
  return `<button type="button" class="sg-key sg-k-${k} ${cls}" data-k="${k==='dot'?'.':k}"${aria?` aria-label="${aria}"`:''}>${label}</button>`;
}).join('');

/* 第 12–20 關專用嘅一行掣：小數／分數模式、% 掣、下一格（舊關卡 .sg-xkey 係隱藏嘅，鍵盤外觀唔變） */
const XKEYS_HTML = [
  ['mdec', '小數',      'sg-key-mode', '小數模式'],
  ['mfrac','分數',      'sg-key-mode', '分數模式（整數、分子、分母）'],
  ['pct',  '%',         'sg-key-pct',  '百分號'],
  ['nxt',  '下一格 ▶',  'sg-key-nxt',  '移到下一格']
].map(([k,label,cls,aria])=>
  `<button type="button" class="sg-key sg-xkey sg-k-${k} ${cls}" data-k="${k}" aria-label="${aria}">${label}</button>`
).join('');

const MCQ_HTML = [0,1,2,3].map(i=>
  `<button type="button" class="sg-opt sg-opt-${i}" data-opt="${i}"><span class="sg-opt-l">${'ABCD'[i]}</span><span class="sg-opt-t"></span></button>`
).join('');

const HTML_ALL = `
<div id="screen-sg-hub" class="screen sg-screen">
  <div class="sg-wrap">
    <header class="sg-top">
      <button type="button" class="sg-btn sg-btn-ghost" data-act="back">← 返回</button>
      <h1 class="sg-title">🚀 太空數學特訓</h1>
      <div class="sg-chip" title="金幣">🪙 <b id="sg-hub-coins">0</b></div>
    </header>
    <p class="sg-lead">揀一個關卡，每關 10 題。答啱一題，火箭就向星球飛前一格！</p>
    <div class="sg-tools">
      <button type="button" class="sg-btn sg-btn-gold" data-act="badges">🏅 我嘅成就 <b id="sg-badge-count">0/${BADGES.length}</b></button>
    </div>
    <div class="sg-levels" id="sg-levels"></div>
  </div>
</div>

<div id="screen-sg-quiz" class="screen sg-screen">
  <div class="sg-wrap sg-quizwrap">
    <header class="sg-qtop">
      <button type="button" class="sg-iconbtn" data-act="quit" aria-label="離開">✕</button>
      <div class="sg-stat"><small>題目</small><b id="sg-qno">1 / 10</b></div>
      <div class="sg-stat"><small>連擊</small><b id="sg-combo">🔥 0</b></div>
      <div class="sg-stat"><small>用時</small><b id="sg-time">0:00</b></div>
      <div class="sg-stat"><small>金幣</small><b id="sg-qcoins">🪙 0</b></div>
    </header>
    <div id="sg-scene-wrap"></div>
    <main class="sg-main">
      <section class="sg-qpanel">
        <div class="sg-tag" id="sg-tag"></div>
        <div class="sg-qtext" id="sg-qtext"></div>
        <div class="sg-qsub" id="sg-qsub"></div>
      </section>
      <section class="sg-answer">
        <div class="sg-hint" id="sg-hint" role="status" aria-live="polite"></div>
        <div class="sg-keypad" id="sg-keypad">${XKEYS_HTML}${KEYPAD_HTML}</div>
        <div class="sg-mcq hidden" id="sg-mcq">${MCQ_HTML}</div>
        <div class="sg-fb hidden" id="sg-fb" aria-live="polite"></div>
      </section>
    </main>
  </div>
</div>

<div id="screen-sg-result" class="screen sg-screen">
  <div class="sg-wrap">
    <header class="sg-top sg-top-center"><h1 class="sg-title" id="sg-res-title"></h1></header>
    <div id="sg-res-scene"></div>
    <p class="sg-res-msg" id="sg-res-msg"></p>
    <div class="sg-stats" id="sg-res-stats"></div>
    <div class="sg-records" id="sg-res-records"></div>
    <div class="sg-actions">
      <button type="button" class="sg-btn sg-btn-green" data-act="again">🔁 再玩一次</button>
      <button type="button" class="sg-btn sg-btn-blue" data-act="hub">🗺️ 揀關卡</button>
    </div>
    <section class="sg-review" id="sg-review"></section>
  </div>
</div>

<div id="screen-sg-badges" class="screen sg-screen">
  <div class="sg-wrap">
    <header class="sg-top">
      <button type="button" class="sg-btn sg-btn-ghost" data-act="hub">← 返回</button>
      <h1 class="sg-title">🏅 我嘅成就</h1>
      <div></div>
    </header>
    <div class="sg-badges" id="sg-badges"></div>
  </div>
</div>

<div id="sg-toast" class="sg-toast" role="status"></div>`;

/* ───────── 8. 畫面邏輯 ───────── */
function mount(){
  if(mounted) return;
  mounted=true;
  const host=document.createElement('div');
  host.id='sg-host';
  host.innerHTML=HTML_ALL;
  document.body.appendChild(host);
  host.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', ()=>{ if(document.hidden) pauseQTimer(); else resumeQTimer(); });
}

function open(){
  mount();
  state.screen='hub';
  renderHub();
  showScreen('screen-sg-hub');
}

function refreshCard(){
  if(typeof document==='undefined') return;
  const bar=document.getElementById('pb-space');
  if(!bar) return;
  let landed=0;
  for(let i=1;i<=TOTAL_LEVELS;i++) if(data.landed[i]) landed++;
  bar.style.width=Math.round(landed/TOTAL_LEVELS*100)+'%';
}

function renderHub(){
  $('sg-hub-coins').textContent=data.coins;
  const weakTop=Object.keys(data.weak).filter(k=>data.weak[k]>0)
    .sort((a,b)=>data.weak[b]-data.weak[a]).slice(0,3).map(k=>k.replace('x','×'));
  let html='';
  LEVELS.slice(1).forEach(L=>{
    if(L.id===12) html+='<h2 class="sg-sec">📐 分數・小數・百分數</h2>';
    const b=data.best[L.id];
    const rec=(b && b.score>0)
      ? `最高 ${b.score} 分${typeof b.time==='number'?` · 最快 ${fmtSecs(b.time)}`:''}`
      : '未挑戰';
    const weak=(L.id===2 && weakTop.length) ? `<span class="sg-lv-weak">📌 常錯：${weakTop.join('、')}</span>` : '';
    html+=`<button type="button" class="sg-level${(L.id===11||L.id===20)?' sg-level-wide':''}" data-act="level" data-level="${L.id}">
      <span class="sg-lv-planet sg-planet sg-planet-${L.id}"></span>
      <span class="sg-lv-info">
        <span class="sg-lv-num">第 ${L.id} 關 ${data.landed[L.id]?'<em title="已成功登陸">⭐</em>':''}</span>
        <span class="sg-lv-name">${L.icon} ${L.name}</span>
        <span class="sg-lv-desc">${L.desc}</span>
        <span class="sg-lv-best">${rec}</span>
        ${weak}
      </span>
    </button>`;
  });
  $('sg-levels').innerHTML=html;
  $('sg-badge-count').textContent=`${Object.keys(data.badges).length}/${BADGES.length}`;
}

function renderBadges(){
  $('sg-badges').innerHTML=BADGES.map(b=>{
    const got=data.badges[b.id];
    return `<div class="sg-badge ${got?'got':'lock'}">
      <div class="sg-badge-ico">${got?b.icon:'🔒'}</div>
      <div class="sg-badge-name">${b.name}</div>
      <div class="sg-badge-desc">${b.desc}</div>
      <div class="sg-badge-st">${got?'已解鎖 ✓':`未解鎖 · 解鎖得 ${BADGE_BONUS} 🪙`}</div>
    </div>`;
  }).join('');
}

function startLevel(id){
  state.level=id; state.qs=buildLevel(id); state.idx=0;
  state.correct=0; state.combo=0; state.bestCombo=0; state.score=0;
  state.log=[]; state.timeDone=0; state.newBadges=[];
  state.timesTotal=0; state.timesOk=0;                            // 「九因歌全對」逐關計，唔好連埋之前嗰關嘅錯題
  state.startTs=Date.now(); state.screen='quiz';
  const L=LEVELS[id];
  $('sg-scene-wrap').innerHTML=sceneHtml(L);
  showScreen('screen-sg-quiz');
  clearInterval(tick); tick=setInterval(updateTimeUI,250);
  renderQuestion();
}

function toTop(){
  try{
    window.scrollTo(0,0);
    if(document.body) document.body.scrollTop=0;
    if(document.documentElement) document.documentElement.scrollTop=0;
  }catch(e){}
}

function setPos(n, wrapId){
  const sc=document.querySelector(`#${wrapId||'sg-scene-wrap'} .sg-scene`);
  if(sc) sc.style.setProperty('--pos', n);
}

function updateTimeUI(){ const el=$('sg-time'); if(el) el.textContent=fmtClock(totalTime()); }
function updateHeader(){
  $('sg-qno').textContent=`${Math.min(state.idx+1,10)} / 10`;
  $('sg-combo').textContent=`🔥 ${state.combo}`;
  $('sg-qcoins').textContent=`🪙 ${state.score}`;
  updateTimeUI();
}

function renderQuestion(){
  const q=cur();
  state.answered=false; state.input=''; state.ent=null; hideHint();
  { const h=$('sg-hint'); if(h && h.parentElement) h.parentElement.classList.toggle('sg-has-hint', q.type==='ent'); }   // 輸入格題：預留提示位，鍵盤唔會跳
  $('sg-tag').textContent=`${LEVELS[q.topic].icon} ${q.tag}`;
  let html=toHtml(q.html);
  if(q.type==='num' || q.type==='ent') html=html.replace('{A}','<span class="sg-abox" id="sg-abox"></span>');
  $('sg-qtext').innerHTML=html;
  $('sg-qsub').innerHTML=q.sub?toHtml(q.sub):'';
  const fb=$('sg-fb'); fb.classList.add('hidden'); fb.innerHTML='';
  if(q.type==='num' || q.type==='ent'){
    const kp=$('sg-keypad');
    kp.classList.remove('hidden'); $('sg-mcq').classList.add('hidden');
    kp.classList.toggle('sg-ext', q.type==='ent');          // 第 12–20 關先有小數／分數／% 一行掣
    if(q.type==='ent') state.ent={mode:q.sol.mode0||'dec', dec:'', whole:'', num:'', den:'', pct:false, focus:'whole', hints:0};
    updateAbox();
  } else {
    $('sg-keypad').classList.add('hidden'); $('sg-mcq').classList.remove('hidden');
    $('sg-mcq').classList.toggle('sg-mcq-read', q.topic===17);      // 第 17 關（讀法）選項文字長：一行一個
    document.querySelectorAll('#sg-mcq .sg-opt').forEach((b,i)=>{
      b.className=`sg-opt sg-opt-${i}`; b.disabled=false;
      b.querySelector('.sg-opt-t').innerHTML=toHtml(q.opts[i]);
    });
  }
  startQTimer();
  updateHeader();
  toTop();
}

/* 輸入格（第 12–20 關）嘅畫面：小數模式＝一個格；分數模式＝整數格＋直式分數（分子格／橫線／分母格） */
function entInner(e, locked){
  const pm='<span class="sg-pctmark">%</span>';
  if(e.mode==='dec') return `<span class="sg-cell sg-c-dec" data-ph="？">${e.dec}${e.pct?pm:''}</span>`;
  const cell=(k,ph)=>`<span class="sg-cell sg-c-${k}${(e.focus===k && !locked)?' foc':''}" data-cell="${k}" data-ph="${ph}">${e[k]}</span>`;
  /* 答完（locked）：冇填嘅整數格／分數部分唔再顯示，睇落乾淨啲 */
  const whole = (locked && e.whole==='') ? '' : cell('whole','整數');
  const frac  = (locked && e.num==='' && e.den==='') ? '' : `<span class="sg-fr">${cell('num','分子')}<span class="sg-fr-bar"></span>${cell('den','分母')}</span>`;
  return `${whole}${frac}${e.pct?pm:''}`;
}
function updateModeKeys(){
  const e=state.ent; if(!e) return;
  const on=(sel,v)=>{ const b=document.querySelector('#sg-keypad '+sel); if(b) b.classList.toggle('on',!!v); };
  on('.sg-k-mdec', e.mode==='dec'); on('.sg-k-mfrac', e.mode==='frac'); on('.sg-k-pct', e.pct);
  const nx=document.querySelector('#sg-keypad .sg-k-nxt'); if(nx) nx.disabled = e.mode!=='frac';
}
function updateAbox(cls){
  const el=$('sg-abox'); if(!el) return;
  const q=cur();
  if(q && q.type==='ent' && state.ent){
    const e=state.ent;
    const emptyDec = e.mode==='dec' && e.dec==='' && !e.pct;
    el.className='sg-abox sg-aent'+(cls?' '+cls:'')+((emptyDec && !cls)?' empty':'');
    el.innerHTML=entInner(e, !!cls);
    updateModeKeys();
    return;
  }
  el.className='sg-abox'+(cls?' '+cls:'')+(state.input===''?' empty':'');
  el.textContent = state.input===''?'？':state.input;
}
function shakeAbox(){
  const el=$('sg-abox'); if(el){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
}
function showHint(msg){
  const el=$('sg-hint'); if(!el) return;
  el.innerHTML='<span>💡 '+toHtml(msg)+'</span>';
  el.classList.remove('pop'); el.classList.add('on'); void el.offsetWidth; el.classList.add('pop');
  shakeAbox();
  try{ if(typeof gs!=='undefined' && gs.sfx && typeof playBeep==='function') playBeep(520,0.1,'triangle'); }catch(e){}
}
function hideHint(){
  const el=$('sg-hint'); if(!el) return;
  el.classList.remove('on','pop'); el.innerHTML='';
}

const NEXT_CELL={whole:'num', num:'den', den:'whole'}, PREV_CELL={whole:'den', num:'whole', den:'num'};
function pressEnt(k){
  const e=state.ent; if(!e) return;
  hideHint();
  if(k==='ok'){ submitEnt(); return; }
  if(k==='mdec') e.mode='dec';
  else if(k==='mfrac') e.mode='frac';
  else if(k==='pct') e.pct=!e.pct;
  else if(k==='nxt'){ if(e.mode==='frac') e.focus=NEXT_CELL[e.focus]; }
  else if(k==='prv'){ if(e.mode==='frac') e.focus=PREV_CELL[e.focus]; }
  else if(k==='clr'){ e.dec=''; e.whole=''; e.num=''; e.den=''; e.pct=false; e.focus='whole'; }
  else if(k==='del'){
    if(e.mode==='dec'){ if(e.pct) e.pct=false; else e.dec=e.dec.slice(0,-1); }
    else if(e[e.focus]!=='') e[e.focus]=e[e.focus].slice(0,-1);
    else if(e.focus!=='whole') e.focus=PREV_CELL[e.focus];
    else e.pct=false;
  }
  else if(k==='.'){
    if(e.mode==='dec'){
      if(e.dec.indexOf('.')>=0 || e.dec.length>=ENT_MAX.dec) return;
      e.dec = e.dec==='' ? '0.' : e.dec+'.';
    } else {
      /* 分數模式只有分子格可以打小數點（打咗會提示：分子唔可以有小數） */
      if(e.focus!=='num' || e.num.indexOf('.')>=0 || e.num.length>=ENT_MAX.num){ shakeAbox(); return; }
      e.num = e.num==='' ? '0.' : e.num+'.';
    }
  }
  else if(/^[0-9]$/.test(k)){
    if(e.mode==='dec'){
      if(e.dec.length>=ENT_MAX.dec) return;
      e.dec = e.dec==='0' ? k : e.dec+k;
    } else {
      const f=e.focus;
      if(e[f].length>=ENT_MAX[f]) return;
      e[f] = e[f]==='0' ? k : e[f]+k;
    }
  }
  else return;
  updateAbox();
}
function tapCell(c){
  const q=cur(), e=state.ent;
  if(state.answered || !q || q.type!=='ent' || !e || e.mode!=='frac' || !NEXT_CELL[c]) return;
  hideHint(); e.focus=c; updateAbox();
}
function submitEnt(){
  const q=cur(), e=state.ent;
  const j=judgeEnt(q,e);
  if(j.res==='empty'){ shakeAbox(); return; }
  if(j.res==='hint'){ e.hints=(e.hints||0)+1; (e.hintLog=e.hintLog||[]).push({msg:j.msg, user:{mode:e.mode, dec:e.dec, whole:e.whole, num:e.num, den:e.den, pct:e.pct}}); showHint(j.msg); return; }
  finish(j.res==='ok', {mode:e.mode, dec:e.dec, whole:e.whole, num:e.num, den:e.den, pct:e.pct});
}

function pressKey(k){
  const q=cur();
  if(state.answered || !q) return;
  if(q.type==='ent'){ pressEnt(k); return; }
  if(q.type!=='num') return;
  if(k==='ok'){ submitNum(); return; }
  if(k==='del') state.input=state.input.slice(0,-1);
  else if(k==='clr') state.input='';
  else if(k==='.'){
    if(state.input.indexOf('.')>=0) return;
    state.input = state.input===''?'0.':state.input+'.';
  } else if(/^[0-9]$/.test(k)){
    if(state.input.length>=9) return;
    state.input = state.input==='0'? k : state.input+k;
  } else return;
  updateAbox();
}

function submitNum(){
  const q=cur();
  const u=normInput(state.input);
  if(u===null){
    const el=$('sg-abox'); if(el){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
    return;
  }
  finish(u===q.ans, state.input);
}
function chooseOpt(i){
  const q=cur();
  if(state.answered || !q || q.type!=='mcq') return;
  finish(i===q.correct, i);
}

function finish(ok, userVal){
  const q=cur();
  state.answered=true;
  const dt=qElapsed(); pauseQTimer(); state.timeDone+=dt;
  let gain=0;
  if(ok){
    state.combo++; state.correct++;
    state.bestCombo=Math.max(state.bestCombo,state.combo);
    gain=COIN_PER_CORRECT;
    state.score+=gain; data.coins+=gain; data.earned+=gain;
    unlock('first');
    if(state.combo>=5) unlock('combo5');
  } else {
    state.combo=0;
  }
  if(q.meta && q.meta.pair){
    const w=data.weak[q.meta.pair]||0;
    const nw = ok ? Math.max(0,w-1) : w+1;
    if(nw>0) data.weak[q.meta.pair]=nw; else delete data.weak[q.meta.pair];
  }
  if(q.sub2==='times'){ state.timesTotal++; if(ok) state.timesOk++; }
  state.log.push({q, ok, user:userVal, dt, hints:(state.ent && state.ent.hints)||0});
  rememberQ(q); saveSeen();      // 做過嘅題（啱同錯都記），之後盡量唔再出
  save();
  try{ if(root.MISTAKES) root.MISTAKES.record(q, ok, userVal, {secs:dt, hints:state.ent && state.ent.hintLog}); }catch(e){}   // 家長專區「錯題記錄」：只係記低，唔影響遊戲
  sfx(ok);

  setPos(state.correct);
  if(!ok){
    const r=document.querySelector('#sg-scene-wrap .sg-rocket');
    if(r){ r.classList.remove('wobble'); void r.offsetWidth; r.classList.add('wobble'); }
  }
  if(q.type==='num' || q.type==='ent'){
    hideHint();
    { const h=$('sg-hint'); if(h && h.parentElement) h.parentElement.classList.remove('sg-has-hint'); }   // 答完：唔使再留提示位
    updateAbox(ok?'good':'bad');
  } else {
    document.querySelectorAll('#sg-mcq .sg-opt').forEach((b,i)=>{
      b.disabled=true;
      if(i===q.correct) b.classList.add('is-right');
      else if(i===userVal) b.classList.add('is-wrong');
      else b.classList.add('is-dim');
    });
  }
  updateHeader();
  renderFeedback(q, ok, userVal, dt, gain);
}

function userShown(q, v){
  if(q.type==='mcq') return toHtml(q.opts[v]);
  if(q.type==='ent') return toHtml(entStatic(v));
  return `${v}${q.unit||''}`;
}
function ansShown(q){
  if(q.type==='mcq') return toHtml(q.ans);
  if(q.type==='ent') return toHtml(q.ansHtml);
  return `${q.ans}${q.unit||''}`;
}

function renderFeedback(q, ok, userVal, dt, gain){
  const last=state.idx>=state.qs.length-1;
  const secs=dt.toFixed(1);
  const praise=['好叻！','正確！','好嘢！','繼續保持！'];
  let head,body='';
  if(ok){
    let msg;
    if(q.fast) msg = dt<=6 ? '⚡ 又快又準，好叻！' : '答啱咗！下次再快啲就更厲害！';
    else msg = pick(praise);
    head=`<div class="sg-fb-head"><span class="sg-fb-ico">✅</span><b>答啱咗！</b><span class="sg-fb-time">⏱ 用咗 ${secs} 秒</span></div>`;
    body=`<div class="sg-fb-reward">+${gain} 🪙</div>`+
         (state.combo>=3?`<div class="sg-fb-combo">🔥 ${state.combo} 連擊！</div>`:'')+
         `<div class="sg-fb-msg">${msg}</div>`;
  } else {
    let note='';
    if(q.userNote && q.type==='num'){ const u=normInput(String(userVal)); note=u?q.userNote(u):''; }
    head=`<div class="sg-fb-head"><span class="sg-fb-ico">❌</span><b>答錯咗，唔緊要！</b><span class="sg-fb-time">⏱ 用咗 ${secs} 秒</span></div>`;
    body=`<div class="sg-fb-ans">你嘅答案：<b class="bad">${userShown(q,userVal)}</b>　正確答案：<b class="good">${ansShown(q)}</b></div>`+
         `<div class="sg-fb-expl"><div class="sg-fb-how">點樣計？</div>${toHtml(q.expl)}${note?`<br>${note}`:''}</div>`+
         `<div class="sg-fb-msg">${q.fast?'睇下點計，下次又快又準！':'睇下點計，下次一定得！'}</div>`;
  }
  const fb=$('sg-fb');
  fb.className='sg-fb '+(ok?'is-good':'is-bad');
  fb.innerHTML=`${head}${body}<button type="button" class="sg-btn sg-btn-green sg-next" data-act="next">${last?'完成 🚀':'下一題 ▶'}</button>`;
  if(q.type==='num' || q.type==='ent') $('sg-keypad').classList.add('hidden');
  try{ fb.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){}
}

function next(){
  if(!state.answered) return;
  state.idx++;
  if(state.idx>=state.qs.length) finishLevel(); else renderQuestion();
}

function finishLevel(){
  clearInterval(tick); tick=null;
  state.screen='result';
  const L=LEVELS[state.level], n=state.correct, perfect=n===10;
  const time=Math.round(state.timeDone*10)/10;
  const prev=data.best[state.level] || {score:0, time:null};
  const rec={score:false, time:false};
  const nb={score:prev.score, time:(typeof prev.time==='number'?prev.time:null)};
  if(state.score>prev.score){ nb.score=state.score; rec.score=prev.score>0; }
  if(perfect){
    data.landed[state.level]=true;
    if(nb.time===null || time<nb.time){ rec.time=nb.time!==null; nb.time=time; }
  }
  data.best[state.level]=nb;
  if(perfect) unlock('perfect');
  if(state.level===2 && state.timesTotal>=3 && state.timesOk===state.timesTotal) unlock('table');
  if(data.earned>=500) unlock('rich');   // 累積賺到 500（用咗去扭蛋都計）
  if([1,2,3,4,5,6,7,8,9,10,11].every(i=>data.landed[i])) unlock('explorer');             // 原本 11 關（照舊）
  if([12,13,14,15,16,17,18,19,20].every(i=>data.landed[i])) unlock('percent');           // 新加 9 關
  if(LEVELS.slice(1).every(L=>data.landed[L.id])) unlock('master');                       // 全部 20 關
  save(); refreshCard();
  try{ if(typeof logSession==='function') logSession('太空數學：'+L.name,'🚀',10,n,state.startTs); }catch(e){}
  renderResult(L, n, perfect, time, nb, rec);
  showScreen('screen-sg-result');
  toTop();
}

function renderResult(L, n, perfect, time, best, rec){
  $('sg-res-title').textContent = perfect ? `🎉 成功登陸${L.planet}！` : (n>=7 ? '🚀 差少少就登陸！' : '🌠 繼續加油！');
  const sc=$('sg-res-scene');
  sc.innerHTML=sceneHtml(L);
  const el=sc.querySelector('.sg-scene');
  /* 畫面顯示咗之後，火箭先飛去佢到達嘅格數；全對就降落 */
  setTimeout(()=>{
    el.style.setProperty('--pos', n);
    if(perfect) setTimeout(()=>el.classList.add('landed'), 900);
  }, 450);
  $('sg-res-msg').textContent = perfect
    ? '10 題全部答啱，火箭穩穩降落，你真係太叻啦！'
    : `火箭飛咗 ${n} 格，仲差 ${10-n} 格就登陸${L.planet}。睇下下面嘅錯題，再試一次！`;
  $('sg-res-stats').innerHTML=
    `<div><small>答啱</small><b>${n} / 10</b></div>`+
    `<div><small>用時</small><b>${fmtSecs(time)}</b></div>`+
    `<div><small>本關分數</small><b>${state.score}</b></div>`+
    `<div><small>最高分</small><b>${best.score}</b></div>`;
  const notes=[];
  const bonus=state.newBadges.length*BADGE_BONUS;
  notes.push(`<div class="sg-rec">🪙 今次賺咗 <b>${state.score+bonus}</b> 金幣${bonus?`（答題 ${state.score} ＋ 成就 ${bonus}）`:''}，共有 <b>${data.coins}</b> 金幣</div>`);
  if(rec.score) notes.push('<div class="sg-rec good">🏆 新紀錄！最高分</div>');
  if(rec.time) notes.push('<div class="sg-rec good">⚡ 新紀錄！全對最快用時</div>');
  if(perfect && !rec.time && best.time===time) notes.push(`<div class="sg-rec">⚡ 全對用時 ${fmtSecs(time)}</div>`);
  if(!perfect) notes.push('<div class="sg-rec">💡 全對先可以登陸，亦先會記錄最快用時</div>');
  state.newBadges.forEach(id=>{
    const b=BADGES.find(x=>x.id===id);
    if(b) notes.push(`<div class="sg-rec gold">${b.icon} 新成就：<b>${b.name}</b>　+${BADGE_BONUS} 🪙</div>`);
  });
  $('sg-res-records').innerHTML=notes.join('');
  renderReview();
}

function renderReview(){
  const wrong=state.log.map((r,i)=>({r,i})).filter(x=>!x.r.ok);
  const box=$('sg-review');
  if(!wrong.length){
    box.innerHTML='<h2>📝 錯題重溫</h2><div class="sg-rv-empty">冇錯題，全部答啱！🎉</div>';
    return;
  }
  box.innerHTML='<h2>📝 錯題重溫</h2>'+wrong.map(({r,i})=>{
    const q=r.q;
    let note='';
    if(q.userNote && q.type==='num'){ const u=normInput(String(r.user)); note=u?q.userNote(u):''; }
    return `<article class="sg-rv">
      <div class="sg-rv-no">第 ${i+1} 題 · ${q.tag}</div>
      <div class="sg-rv-q">${toHtml(q.html).replace('{A}','<span class="sg-blank">？</span>')}${q.sub?`<span class="sg-rv-sub">${toHtml(q.sub)}</span>`:''}</div>
      <div class="sg-rv-row"><span>你嘅答案</span><b class="bad">${userShown(q,r.user)}</b></div>
      <div class="sg-rv-row"><span>正確答案</span><b class="good">${ansShown(q)}</b></div>
      <div class="sg-rv-ex"><div class="sg-fb-how">點樣計？</div>${toHtml(q.expl)}${note?`<br>${note}`:''}</div>
    </article>`;
  }).join('');
}

function quit(){
  if(!confirm('確定離開？今次嘅成績唔會記錄（已經賺到嘅金幣會保留）。')) return;
  clearInterval(tick); tick=null; pauseQTimer();
  open();
}

function onClick(e){
  const t=e.target.closest('[data-act],[data-k],[data-opt],[data-cell]'); if(!t) return;
  if(t.dataset.k!==undefined){ pressKey(t.dataset.k); }
  else if(t.dataset.cell!==undefined){ tapCell(t.dataset.cell); }
  else if(t.dataset.opt!==undefined){ chooseOpt(+t.dataset.opt); }
  else {
    const act=t.dataset.act;
    if(act==='level') startLevel(+t.dataset.level);
    else if(act==='back'){ state.screen='none'; showScreen('screen-dashboard'); }
    else if(act==='badges'){ renderBadges(); state.screen='badges'; showScreen('screen-sg-badges'); }
    else if(act==='hub') open();
    else if(act==='again') startLevel(state.level);
    else if(act==='next') next();
    else if(act==='quit') quit();
  }
  if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function onKey(e){
  if(state.screen!=='quiz' || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const k=e.key, q=cur();
  if(!q) return;
  if(state.answered){
    if(k==='Enter' || k===' '){ e.preventDefault(); next(); }
    return;
  }
  if(q.type==='num'){
    if(/^[0-9]$/.test(k)){ e.preventDefault(); pressKey(k); }
    else if(k==='.'){ e.preventDefault(); pressKey('.'); }
    else if(k==='Backspace'){ e.preventDefault(); pressKey('del'); }
    else if(k==='Delete' || k==='Escape'){ e.preventDefault(); pressKey('clr'); }
    else if(k==='Enter'){ e.preventDefault(); pressKey('ok'); }
  } else if(q.type==='ent'){
    const frac = state.ent && state.ent.mode==='frac';
    if(/^[0-9]$/.test(k) || k==='.'){ e.preventDefault(); pressKey(k); }
    else if(k==='%'){ e.preventDefault(); pressKey('pct'); }
    else if(k==='Backspace'){ e.preventDefault(); pressKey('del'); }
    else if(k==='Delete' || k==='Escape'){ e.preventDefault(); pressKey('clr'); }
    else if(k==='Enter'){ e.preventDefault(); pressKey('ok'); }
    /* 實體鍵盤：打「2 空格 3 / 4」就係 2 又 3 分之 4 */
    else if(frac && (k==='/' || k===' ' || k==='Tab' || k==='ArrowRight')){ e.preventDefault(); pressKey('nxt'); }
    else if(frac && k==='ArrowLeft'){ e.preventDefault(); pressKey('prv'); }
  } else {
    if(/^[1-4]$/.test(k)){ e.preventDefault(); chooseOpt(+k-1); }
    else if(/^[a-dA-D]$/.test(k)){ e.preventDefault(); chooseOpt(k.toLowerCase().charCodeAt(0)-97); }
  }
}

/* ───────── 9. 對外介面 ───────── */
const SG = {
  open, refreshCard, LEVELS, BADGES,
  buildLevel, makeQuestion, normInput, toHtml,
  getCoins, spendCoins, reset:resetAll, COIN_PER_CORRECT, BADGE_BONUS,
  _data:()=>data, _state:()=>state,
  _seen:()=>seenData, _remember:rememberQ, _saveSeen:saveSeen, _key:qKey, SEEN_CAP,   // 測試用
  _judge:judgeEnt, _parse:entParse, _static:entStatic, _hints:HINTS, _cn:{cnInt, cnNum, readPct, chengOf},
  _gen:{12:genL12, 13:genL13, 14:genL14, 15:genL15, 16:genL16, 17:genL17, 18:genL18, 19:genL19}
};
root.SG = SG;
if(typeof document!=='undefined') refreshCard();

})(typeof window!=='undefined' ? window : globalThis);
