/* ═══════════════════════════════════════════════════════════════
   錯題記錄＋匯出（家長專區「📝 錯題記錄」）
   • 太空數學特訓每答一題，space.js 嘅 finish() 會叫 MISTAKES.record()；呢度只係靜靜雞記低，
     唔會改變遊戲、金幣或者成就
   • 記乜：每日每類題「做過幾多／錯幾多」；最近 400 條錯題（題目、正確答案、佢答咗乜、日期、用時）
   • 匯出：出一份純文字俾家長自己複製去貼。呢個 app 唔會連去任何 AI，亦唔會自己送出任何資料
   • 只存喺呢部機（localStorage key：hinson_mistakes_v1）
   • 載入時唔掂 DOM（Node vm 可以直接載入測試）
   ═══════════════════════════════════════════════════════════════ */
(function(root){
'use strict';

/* ───────── 1. 常數 ───────── */
const KEY = 'hinson_mistakes_v1';
const MAX_DAYS = 120, MAX_WRONG = 400;          // 最多留 120 日統計、400 條錯題
const EXPORT_WRONG = 80, EXPORT_PER = 10, EXPORT_HINT = 5, EXPORT_OLD = 30;   // 匯出最多幾多條（錯題／每類錯題／每類提示／舊題庫），太長 AI 會唔收
const TOP = 5, MIN_WRONG = 2;                   // 畫面列頭 5 類；同一類錯夠 2 次先列

/* 題型：key → [第幾關, 名稱]。key 會存入記錄，唔好改；名稱可以改 */
const TYPES = {
  add2:[1,'兩位數加法（要進位）'],   add3:[1,'三位數加法（要進位）'],
  sub2:[1,'兩位數減法（要借位）'],   sub3:[1,'三位數減法（要借位）'],
  tab:[2,'九因歌'],                  m21:[2,'兩位數 × 一位數'],
  m31:[2,'三位數 × 一位數'],         m22:[2,'兩位數 × 兩位數'],
  'o+':[3,'個位快估：加法'],         'o-':[3,'個位快估：減法'],      ox:[3,'個位快估：乘法'],
  dm1:[4,'小數 × 整數'],             dm2:[4,'小數 × 小數'],
  dd1:[5,'小數除法（除數有 1 位小數）'], dd2:[5,'小數除法（除數有 2 位小數）'],
  mixn:[6,'先乘除後加減（冇括號）'], mixb:[6,'先乘除後加減（有括號）'],
  est:[7,'估算小數點位置'],
  'f+':[8,'分數加法'], 'f-':[8,'分數減法'], fx:[8,'分數乘法'], 'f/':[8,'分數除法'],
  'u+':[9,'單位換算：大單位轉細單位'], 'u-':[9,'單位換算：細單位轉大單位'], u0:[9,'單位換算：mL 同 cm³'],
  r1:[10,'除法取近似值（1 位小數）'], r2:[10,'除法取近似值（2 位小數）'],
  df1:[12,'小數化最簡分數（1 位小數）'], df2:[12,'小數化最簡分數（2 位小數）'], df3:[12,'小數化最簡分數（3 位小數）'],
  fd:[13,'分數化小數（除得盡）'], fd1:[13,'分數化小數（取至 1 位小數）'], fd2:[13,'分數化小數（取至 2 位小數）'],
  pfi:[14,'百分數化最簡分數（整數 %）'], pfd:[14,'百分數化最簡分數（% 有小數）'], pfo:[14,'百分數化最簡分數（大過 100%）'],
  pdi:[15,'百分數化小數（整數 %）'], pdd:[15,'百分數化小數（% 有小數）'], pdf:[15,'百分數化小數（% 有分數）'],
  d2p:[16,'小數化百分數'], f2p:[16,'分數化百分數（除得盡）'], f2pn:[16,'分數化百分數（除唔盡，要用帶分數）'],
  rd:[17,'百分數讀法'], box:[17,'百分數即係 100 分之幾'], chg:[17,'成數同百分數'],
  g10:[18,'方格圖（10×10）'], g5:[18,'方格圖（5×5）'],
  ps:[19,'估百分數大細'],
  oth:[0,'其他']
};
const typeName = k => (TYPES[k]||TYPES.oth)[1];
const typeLevel = k => (TYPES[k]||TYPES.oth)[0];

/* 第 12–20 關「提示再試」（冇計錯）嘅原因：[代號, 認句子, 名稱]；淨係漏填格嗰啲唔記 */
const HINT_KINDS = [
  ['simp',  /未化至最簡/,            '未化至最簡'],
  ['impr',  /假分數要化成帶分數/,    '假分數冇化成帶分數'],
  ['pct',   /記得加 %/,              '漏咗寫 %'],
  ['nopct', /唔使加 %/,              '唔使寫 % 但寫咗'],
  ['tofr',  /要寫成最簡分數，撳/,    '要寫分數但寫咗小數'],
  ['todec', /要寫成小數，撳/,        '要寫小數但寫咗分數'],
  ['mixp',  /要用帶分數表示/,        '除唔盡要用帶分數，但寫咗小數'],
  ['ndec',  /分子唔可以有小數/,      '分子有小數，冇上下一齊乘'],
  ['dp',    /呢題要取至/,            '取近似值嘅小數位數唔啱'],
  ['g25',   /總共係 25 格/,          '5×5 方格圖當咗做 100 格']
];
const hintName = c => { const h=HINT_KINDS.find(x=>x[0]===c); return h?h[2]:''; };

/* ───────── 2. 小工具 ───────── */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad2 = n => String(n).padStart(2,'0');
const dayStr = d => d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const today = () => dayStr(new Date());
function daysAgo(n){ const d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()-n); return dayStr(d); }
const pct = (w,n) => n ? Math.round(w/n*100) : 0;
const cut = (s,n) => { const a=Array.from(String(s)); return a.length>n ? a.slice(0,n-1).join('')+'…' : a.join(''); };

/* 題目 HTML → 純文字：分數寫成 3/4，帶分數寫成 2又1/3（畫面顯示時會變返上下分數，見 fracHtml） */
function plain(html){
  return String(html==null?'':html)
    .replace(/(\d?)<sup>([^<]+)<\/sup>\/<sub>([^<]+)<\/sub>([a-zA-Zπ]?)/g, (m,w,n,d,v)=>
      w ? `${w}又${n}/${d}${v}` : (v ? `(${n}/${d})${v}` : `${n}/${d}`))
    .replace(/<br\s*\/?>/gi,' ').replace(/<[^>]*>/g,'')
    .replace(/&(lt|gt|amp|quot|#39|nbsp);/g, (m,e)=>({lt:'<',gt:'>',amp:'&',quot:'"','#39':"'",nbsp:' '}[e]))
    .replace(/\{A\}/g,'？').replace(/\?/g,'？')
    .replace(/\s+/g,' ').trim();
}
/* 純文字 → 畫面 HTML：分數一律上下分數（橫線）。舊題庫有啲分數上下格係 x、2x、24÷12；km/h、$12/kg 唔係分數，照舊 */
function fracHtml(text){
  return esc(text).replace(/(?:(\d+)又)?([\d.□？x÷ND]+)\/([\d.□？x÷ND]+)(%?)/g, (m,w,n,d,p)=>
    `<span class="mk-nb">${w||''}<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>${p}</span>`);   // mk-nb：帶分數唔會喺換行位拆開
}

/* ───────── 3. 分類：每題一個題型（k），部分有「組合」（p） ─────────
   組合：a:8+9＝個位 9 + 8；s:3-8＝個位 3 − 8；t:7x9＝7 × 9；u:m3>L＝m³ → L */
function onesKey(op,a,b){
  const x=a%10, y=b%10;
  if(op==='+') return `a:${Math.min(x,y)}+${Math.max(x,y)}`;
  if(op==='−') return `s:${x}-${y}`;
  return `t:${Math.min(x,y)}x${Math.max(x,y)}`;
}
const UNIT_E = {m3:6, L:3, mL:0, cm3:0}, UNIT_T = {m3:'m³', L:'L', mL:'mL', cm3:'cm³'};
function classify(q){
  const m=q.meta||{}, h=String(q.html||'');
  let k='', p='', x;
  switch(q.topic){
    case 1:
      if((x=/^(\d+) ([+−]) (\d+)/.exec(h))){
        const add=x[2]==='+', three=+x[1]>=100 || +x[3]>=100;
        k=(add?'add':'sub')+(three?3:2); p=onesKey(x[2],+x[1],+x[3]);
      } break;
    case 2:
      k={times:'tab','2x1':'m21','3x1':'m31','2x2':'m22'}[q.sub2];
      if(k==='tab' && m.pair) p='t:'+m.pair;
      break;
    case 3:
      if((x=/^(\d+) ([+−×]) (\d+)/.exec(h))){ k={'+':'o+','−':'o-','×':'ox'}[x[2]]; p=onesKey(x[2],+x[1],+x[3]); }
      break;
    case 4: if((x=/^([\d.]+) × ([\d.]+)/.exec(h))) k=(x[1].indexOf('.')>=0 && x[2].indexOf('.')>=0)?'dm2':'dm1'; break;
    case 5: if((x=/÷ \d+\.(\d+)/.exec(h))) k=x[1].length===1?'dd1':'dd2'; break;
    case 6: k=h.indexOf('(')>=0?'mixb':'mixn'; break;
    case 7: k='est'; break;
    case 8: k={'+':'f+','−':'f-','×':'fx','÷':'f/'}[q.fracOp]; break;
    case 9:
      if(m.from in UNIT_E && m.to in UNIT_E){
        const d=UNIT_E[m.from]-UNIT_E[m.to];
        k=d>0?'u+':(d<0?'u-':'u0'); p=`u:${m.from}>${m.to}`;
      } break;
    case 10: k='r'+m.k; break;
    case 12: k='df'+((String(m.dec||'').split('.')[1]||'').length); break;
    case 13: k=m.k?'fd'+m.k:'fd'; break;
    case 14: k={int:'pfi',dec1:'pfd',dec2:'pfd',over:'pfo'}[m.kind]; break;
    case 15: k={pint:'pdi',pdec:'pdd',pmix:'pdf',pfrac:'pdf'}[m.kind]; break;
    case 16: k={dec:'d2p',term:'f2p',nt:'f2pn'}[m.kind]; break;
    case 17: k=h.indexOf('讀作')>=0?'rd':(h.indexOf('□')>=0?'box':'chg'); break;
    case 18: k=m.N===5?'g5':'g10'; break;
    case 19: k='ps'; break;
  }
  if(!TYPES[k]) k='oth';
  return {k, p};
}
const SPEC_RE = /^(?:a:(\d)\+(\d)|s:(\d)-(\d)|t:(\d)x(\d)|u:(m3|L|mL|cm3)>(m3|L|mL|cm3))$/;
function specName(key, short){
  const x=SPEC_RE.exec(key); if(!x) return '';
  if(x[1]!==undefined) return short ? `${x[2]}+${x[1]}` : `個位 ${x[2]} + ${x[1]}`;            // 大嘅行先：9 + 8
  if(x[3]!==undefined) return short ? `${x[3]}−${x[4]}` : `個位 ${x[3]} − ${x[4]}${+x[3]<+x[4]?'（要借位）':''}`;
  if(x[5]!==undefined) return short ? `${x[5]}×${x[6]}` : `${x[5]} × ${x[6]}`;
  return short ? `${UNIT_T[x[7]]}→${UNIT_T[x[8]]}` : `${UNIT_T[x[7]]} → ${UNIT_T[x[8]]}`;
}

/* 題目／正確答案／佢嘅答案（純文字） */
function qText(q){
  if(q.topic===18 && q.meta){
    const N=q.meta.N;
    return `${N}×${N} 方格圖（共 ${N*N} 格），著色 ${q.meta.s} 格，佔全圖幾多？（用${q.meta.asPct?'百分數':'最簡分數'}答）`;
  }
  const t=plain(q.html);
  return q.topic===3 ? t.replace(/ = ？$/,' 嘅個位 = ？') : t;
}
function ansText(q){
  if(q.type==='ent') return plain(q.ansHtml);
  return plain(q.ans)+(q.type==='mcq'?'':(q.unit||''));
}
function userText(q,v){
  if(q.type==='mcq') return plain(q.opts[v]);
  if(q.type==='ent') return plain(root.SG && root.SG._static ? root.SG._static(v) : '');
  return String(v==null?'':v).replace(/\.$/,'')+(q.unit||'');
}

/* ───────── 4. 錯誤類型 ─────────
   做法：用佢答嘅數，同「犯咗呢個錯會計到嘅數」逐個對；對得上先寫，對唔上就係「未能判斷」，唔估。
   只係睇記錄入面嘅文字（題目、正確答案、佢答），所以唔使另外儲存，舊記錄都判斷到。
   所有數用整數分數計，冇浮點誤差。 */
const ERRS = {
  carry:'漏咗進位', carry2:'進位進多咗', borrow:'借咗位，但漏咗減 1', borrow2:'借位減多咗', flip:'冇借位，調轉咗用大減細', borrowx:'借位做錯',
  sign:'用錯咗加減乘除', table:'九因歌記錯', shift:'第二行冇移位', part:'乘漏咗一部分', zero:'多咗或者漏咗 0',
  ones:'個位計錯', tens:'十位計錯', hund:'百位計錯', swap:'數字倒轉咗', tensdig:'寫咗十位，冇寫個位',
  dp:'小數點位置錯', calc:'小數點啱，數字計錯',
  order:'冇先乘除，由左至右計', paren:'冇理括號', step:'漏咗最後一步',
  addfrac:'冇通分，分子分母直接加減', fracnum:'通分後分子冇跟住乘', inv:'除法冇倒轉', inv1:'倒轉錯咗第一個分數',
  invx:'乘法唔使倒轉，但倒轉咗', mden:'分母冇相乘', num:'分子計錯', den:'分母計錯', whole:'整數部分計錯', whole0:'漏咗整數部分',
  unone:'冇換算', udir:'換算方向錯（乘除調轉咗）', ufac:'換算倍數錯', u0:'mL 同 cm³ 一樣，唔使換算',
  round:'四捨五入錯', dpn:'取錯小數位數',
  no100:'漏咗 ÷100', x100:'漏咗 ×100', den10:'分母 10、100、1000 搞錯', numonly:'分子乘咗，分母冇跟住乘',
  reduce:'約簡錯，上下冇除同一個數', updown:'分子分母倒轉咗', glue:'直接將分子分母寫成小數', divrev:'除調轉咗（分母 ÷ 分子）',
  whole100:'整數部分漏咗 ×100', numpct:'分母未變 100，就當分子係百分之幾', rem:'餘數嗰部分寫錯',
  nobf:'漏咗讀「百分之」', rdrev:'讀倒轉咗', rdfrac:'當咗分數咁讀', rddec:'小數點後面冇逐個數字讀', cheng:'1 成＝10% 搞錯',
  unshaded:'數咗冇著色嘅格', partpart:'分母用咗冇著色嘅格數', count:'數錯格數'
};
const errName = c => ERRS[c] || '未能判斷';

/* 分數運算：數太大、除以 0 就回 null（即係對唔上） */
const gcd = (a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b){ const t=a%b; a=b; b=t; } return a||1; };
const safe = Number.isSafeInteger;
const fr   = (n,d)=>{ if(!d || !safe(n) || !safe(d)) return null; if(d<0){ n=-n; d=-d; } const g=gcd(n,d); return {n:n/g, d:d/g}; };
const f1   = n => fr(n,1);
const fadd = (a,b)=> a&&b ? fr(a.n*b.d+b.n*a.d, a.d*b.d) : null;
const fsub = (a,b)=> a&&b ? fr(a.n*b.d-b.n*a.d, a.d*b.d) : null;
const fmul = (a,b)=> a&&b ? fr(a.n*b.n, a.d*b.d) : null;
const fdiv = (a,b)=> a&&b&&b.n ? fr(a.n*b.d, a.d*b.n) : null;
const same = (a,b)=> !!a && !!b && a.n===b.n && a.d===b.d;
const ten  = k => k>=0 ? f1(Math.pow(10,k)) : fr(1,Math.pow(10,-k));
const floorAt = (r,k)=> r ? fr(Math.floor(r.n*Math.pow(10,k)/r.d), Math.pow(10,k)) : null;           // 截到 k 位小數
const roundAt = (r,k)=> r ? fr(Math.floor((2*r.n*Math.pow(10,k)+r.d)/(2*r.d)), Math.pow(10,k)) : null; // 四捨五入到 k 位小數
const tenPow = (u,a)=>{                                              // u＝a × 10^k → k；唔係就 0
  const r=a&&a.n ? fdiv(u,a) : null; if(!r || r.n<=0) return 0;
  for(let k=1,p=10;k<=9;k++,p*=10){ if(r.n===p && r.d===1) return k; if(r.n===1 && r.d===p) return -k; }
  return 0;
};
const dpOf = s => (String(s).split('.')[1]||'').length;
function dec(s){ const x=/^(\d*)\.?(\d*)$/.exec(s); return x && (x[1]||x[2]) ? fr(+(x[1]+x[2]), Math.pow(10,x[2].length)) : null; }
function parts(t){ const x=/^(?:(\d+)又)?(\d+)\/(\d+)$/.exec(t); return x ? {w:+(x[1]||0), n:+x[2], d:+x[3]} : null; }   // '2又1/3'
function val(t){ const x=/^(?:(\d+)又)?([\d.]+)\/(\d+)$/.exec(t); return x ? fadd(f1(+(x[1]||0)), fdiv(dec(x[2]), f1(+x[3]))) : dec(t); }
/* 佢打嘅小數係咪等於 r（除唔盡就對佢打咗嗰幾個位） */
const typed = (ut,r)=> same(val(ut),r) || (dpOf(ut)>0 && (same(val(ut),floorAt(r,dpOf(ut))) || same(val(ut),roundAt(r,dpOf(ut)))));

/* 直式：digs(47)＝[7,4]（個位行先） */
const digs = (n,len)=>{ const a=String(n).split('').reverse().map(Number); while(a.length<(len||0)) a.push(0); return a; };
/* 每個直行嘅數 → 漏咗一次或以上進位會計到嘅所有結果；keepLast＝最後一行照寫晒 */
function dropCarry(cols, keepLast){
  const out=new Set(), n=cols.length-(keepLast?1:0);
  for(let mask=1;mask<(1<<n);mask++){
    let c=0, r=0, p=1, lost=false;
    cols.forEach((v,i)=>{ const t=v+c; r+=(t%10)*p; p*=10; c=Math.floor(t/10); if(c && i<n && (mask>>i&1)){ c=0; lost=true; } });
    if(lost) out.add(r+c*p);
  }
  return out;
}
/* 位數一樣，只係一個位唔同；或者兩個位調轉咗 */
function digitErr(u,a){
  const U=digs(u), A=digs(a); if(U.length!==A.length) return '';
  const df=A.map((x,i)=>x!==U[i]?i:-1).filter(i=>i>=0);
  if(df.length===1) return ['ones','tens','hund'][df[0]]||'';
  return df.length===2 && U[df[0]]===A[df[1]] && U[df[1]]===A[df[0]] ? 'swap' : '';
}
/* 小數：小數位數同整數位數都一樣，只係數字唔同 */
function closeErr(ut,at){
  if(dpOf(ut)===0 && dpOf(at)===0) return /^\d+$/.test(ut) && /^\d+$/.test(at) ? digitErr(+ut,+at) : '';
  return dpOf(ut)===dpOf(at) && ut.split('.')[0].length===at.split('.')[0].length ? 'calc' : '';
}
function addErr(a,b,u){
  const n=Math.max(digs(a).length,digs(b).length), B=digs(b,n), cols=digs(a,n).map((x,i)=>x+B[i]);
  if(dropCarry(cols).has(u) || String(u)===cols.slice().reverse().join('')) return 'carry';      // 28+69：87；或者 17 成個寫晒落去 → 817
  if(u===Math.abs(a-b)) return 'sign';
  return u===a+b+10 || u===a+b+100 ? 'carry2' : digitErr(u,a+b);
}
function subErr(a,b,u){
  const A=digs(a), B=digs(b,A.length);
  const sim=(mask,flip)=>{                                            // mask 入面嗰啲位犯錯，其他位照正常借
    let bor=0, r=0, p=1, hit=false;
    A.forEach((x,i)=>{ let t=x-bor-B[i]; bor=0; if(t<0){ if(mask>>i&1){ hit=true; t=flip?-t:t+10; } else { t+=10; bor=1; } } r+=t*p; p*=10; });
    return hit && !bor ? r : null;
  };
  const hit=flip=>{ for(let m=1;m<(1<<A.length);m++) if(sim(m,flip)===u) return true; return false; }, h1=hit(false), h2=hit(true);
  if(h1 || h2) return h1&&h2 ? 'borrowx' : (h1?'borrow':'flip');          // 例如 31−26 答 15：兩種錯法計到同一個數，分唔到
  if(u===a+b) return 'sign';
  return u===a-b-10 || u===a-b-100 ? 'borrow2' : digitErr(u,a-b);
}
/* 直式乘：b 係一位或者兩位數 */
function mulErr(a,b,u){
  if(u===a+b) return 'sign';
  const A=digs(a), B=digs(b), ok=a*b, rows=B.map(m=>[a*m].concat([...dropCarry(A.map(x=>x*m), true)]));   // 每一行：[啱嘅積, 漏咗進位嘅積…]
  if(B.length===1){
    if(rows[0].indexOf(u)>0) return 'carry';
    if(A.some((x,i)=>x && u===ok-x*b*Math.pow(10,i)) || u===a-A[0]+A[0]*b || u===A[0]*b) return 'part';
  } else {
    const [r0,r1]=rows;
    if(u===r0[0]+r1[0]) return 'shift';
    if(r0.some((x,i)=>r1.some((y,j)=>(i||j) && x+10*y===u))) return 'carry';
    const n=digs(r1[0]).length+1, P=digs(r0[0],n);
    if(dropCarry(P.map((x,i)=>x+(i?digs(r1[0],n)[i-1]:0))).has(u)) return 'carry';
    if([r0[0], r1[0], r1[0]*10, A[0]*B[0]+100*(A[1]||0)*B[1]].indexOf(u)>=0) return 'part';
  }
  /* 其中一句九因歌記咗隔籬嗰句（例如 7×9 當咗 7×8） */
  for(let i=0;i<A.length;i++) for(let j=0;j<B.length;j++){
    const p=Math.pow(10,i+j), d=Math.abs(u-ok);
    if(A[i]>1 && B[j]>1 && (d===A[i]*p || d===B[j]*p)) return 'table';
  }
  return '';
}
const OPS={'+':fadd, '−':fsub, '×':fmul, '÷':fdiv};
const leftRight = t => { let r=t[0]; for(let i=1;i<t.length;i+=2) r=OPS[t[i]](r,t[i+1]); return r; };      // 由左至右
const mulFirst  = t => { t=t.slice(); for(let i=1;i<t.length;){ if(t[i]==='×'||t[i]==='÷') t.splice(i-1,3,OPS[t[i]](t[i-1],t[i+1])); else i+=2; } return leftRight(t); };
function mixErr(q, ut, at, k10){
  const paren=q[0]==='(', hasDp=q.indexOf('.')>=0, U=val(ut);          // 有括號嘅題目，括號一定喺最前，所以由左至右計就啱
  const t=q.replace(' = ？','').replace(/[()]/g,'').split(' ').map((x,i)=>i%2?x:val(x));
  const right=paren?leftRight:mulFirst, wrong=paren?mulFirst:leftRight;
  if(typed(ut, wrong(t))) return paren?'paren':'order';
  const i=paren?1:t.findIndex(x=>x==='×'||x==='÷'), first=OPS[t[i]](t[i-1],t[i+1]);      // 第一步計到嘅數
  if(same(U,first) || (t.length>5 && same(U,mulFirst(t.slice(0,5))))) return 'step';
  if(k10) return hasDp?'dp':'zero';
  if(hasDp && !paren) for(const k of [-2,-1,1,2]){ const s=t.slice(); s.splice(i-1,3,fmul(first,ten(k))); if(same(U,leftRight(s))) return 'dp'; }
  for(let j=1;j<t.length;j+=2) for(const op of '+−×÷') if(op!==t[j]){ const s=t.slice(); s[j]=op; if(typed(ut, right(s))) return 'sign'; }
  return closeErr(ut,at);
}
function fracErr(q, U, A){
  const m=/^(\S+) ([+−×÷]) (\S+) = /.exec(q), X=parts(m[1]), Y=parts(m[3]), op=m[2];
  const a=X.w*X.d+X.n, b=X.d, c=Y.w*Y.d+Y.n, d=Y.d, L=b*d/gcd(b,d), s=op==='−'?-1:1, is=(n,m2)=>same(U,fr(n,m2));
  if(op==='+' || op==='−'){
    if(is(a+s*c, b+s*d)) return 'addfrac';
    if(is(a+s*c, L) || is(a*d+s*c, b*d) || is(a+s*c*b, b*d)) return 'fracnum';
    if(is(a*d-s*c*b, b*d)) return 'sign';
    if(is(a*d+s*c*b+b, b*d)) return 'num';
  } else if(op==='×'){
    if(is(a*d, b*c)) return 'invx';
    if(is(a*d+c*b, b*d)) return 'sign';
    if(is(a*c, b) || is(a*c, d) || is(a*c, b+d)) return 'mden';
  } else {
    if(is(a*c, b*d)) return 'inv';
    if(is(b*c, a*d)) return 'inv1';
    if(is(a*d+1, b*c)) return 'num';
    if(is(a*d, b*c+1)) return 'den';
  }
  if(same(U,fadd(A,f1(1))) || same(U,fsub(A,f1(1)))) return 'whole';
  if([1,-1,2].some(x=>is(A.n+x, A.d))) return 'num';
  return [1,-1].some(x=>is(A.n, A.d+x)) ? 'den' : '';
}
/* 約簡：一邊啱（或者冇郁過），另一邊除錯咗數 */
const reduceErr = (n,d,top,bot)=>{ const g=gcd(top,bot); return ((n===top||n===top/g) && bot%d===0) || ((d===bot||d===bot/g) && n>1 && top%n===0); };
/* 分子分母直接當小數寫：3/4 → 3.4、0.34、0.3；1又3/4 → 1.34、1.3 */
const glued = (U,F)=> (F.w ? [`${F.w}.${F.n}${F.d}`,`${F.w}.${F.n}`,`${F.w}.${F.d}`] : [`${F.n}.${F.d}`,`0.${F.n}${F.d}`,`0.${F.n}`,`0.${F.d}`]).some(s=>same(U,dec(s)));
const CN='零一二三四五六七八九';
function readErr(q,u){
  if(u.indexOf('分之')<0) return 'nobf';
  if(/分之一百$/.test(u)) return 'rdrev';
  if(u.indexOf('百分之')!==0) return 'rdfrac';
  const [it,ft]=u.slice(3).split('點'); if(ft && /[十百]/.test(ft)) return 'rddec';
  let v=0, c=0; for(const ch of it){ const i=CN.indexOf(ch); if(i>=0) c=i; else { v+=(c||1)*(ch==='百'?100:10); c=0; } }
  const P=q.split('%')[0], V=dec((v+c)+'.'+(ft||'').split('').map(ch=>CN.indexOf(ch)).join(''));
  if(tenPow(V,dec(P))) return 'dp';
  return dpOf(P)===0 && same(V,f1(+digs(P).join(''))) ? 'swap' : '';
}
const UNIT_K = {'m³':6, 'L':3, 'mL':0, 'cm³':0};
function diagnose(x){
  const k=x.k, q=x.q, strip=t=>String(t).replace(/%$/,'').replace(/ (?:m³|cm³|mL|L)$/,'');
  if(k==='rd') return readErr(q,x.u);
  const at=strip(x.a), ut=strip(x.u), A=val(at), U=val(ut);
  if(!A || !U || same(A,U)) return '';
  const k10=tenPow(U,A), ui=U.d===1?U.n:-1, H=f1(100);
  let m, F, e;
  switch(k){
    case 'add2': case 'add3': case 'sub2': case 'sub3': case 'tab': case 'm21': case 'm31': case 'm22': {
      if(ui<0) return k10?'dp':'';
      m=/^(\d+) ([+−×]) (\d+)/.exec(q); const a=+m[1], b=+m[3];
      if(k==='tab') return ui===a+b ? 'sign' : (digitErr(ui,A.n)==='swap' && Math.abs(ui-A.n)!==a && Math.abs(ui-A.n)!==b ? 'swap' : 'table');
      return (m[2]==='+'?addErr:m[2]==='−'?subErr:mulErr)(a,b,ui) || (k==='m22' && mulErr(b,a,ui)) || digitErr(ui,A.n) || (k10?'zero':'');
    }
    case 'o+': case 'o-': case 'ox': {
      m=/^(\d+) . (\d+)/.exec(q); const a=+m[1]%10, b=+m[2]%10, r=k==='o+'?a+b:a*b;
      if(k==='o-') return a<b && ui===b-a ? 'flip' : (ui===(a+b)%10 ? 'sign' : 'ones');
      if(r>=10 && ui===Math.floor(r/10)) return 'tensdig';
      return ui===(k==='ox' ? (a+b)%10 : Math.abs(a-b)) ? 'sign' : 'ones';
    }
    case 'dm1': case 'dm2': case 'est': {
      if(k10) return 'dp';
      m=/^([\d.]+) × ([\d.]+)/.exec(q); if(same(U,fadd(dec(m[1]),dec(m[2])))) return 'sign';
      const a=+m[1].replace('.',''), b=+m[2].replace('.',''), up=fmul(U,ten(dpOf(m[1])+dpOf(m[2])));      // 當整數乘嚟睇
      if(up && up.d===1){ e=mulErr(Math.max(a,b),Math.min(a,b),up.n) || (Math.min(a,b)>9 ? mulErr(Math.min(a,b),Math.max(a,b),up.n) : ''); if(e && e!=='sign') return e; }
      return closeErr(ut,at);
    }
    case 'dd1': case 'dd2':
      if(k10) return 'dp';
      m=/^([\d.]+) ÷ ([\d.]+)/.exec(q);
      return same(U,fmul(dec(m[1]),dec(m[2]))) ? 'sign' : closeErr(ut,at);
    case 'mixn': case 'mixb': return mixErr(q,ut,at,k10);
    case 'f+': case 'f-': case 'fx': case 'f/': return fracErr(q,U,A);
    case 'u+': case 'u-': case 'u0': {
      m=/^([\d.]+) (\S+) = ？ (\S+)$/.exec(q); const src=dec(m[1]), K=UNIT_K[m[2]]-UNIT_K[m[3]];
      if(K===0) return k10 ? 'u0' : closeErr(ut,at);
      if(same(U,src)) return 'unone';
      return same(U,fmul(src,ten(-K))) ? 'udir' : (k10 ? 'ufac' : closeErr(ut,at));
    }
    case 'r1': case 'r2': {
      m=/^([\d.]+) ÷ (\d+)/.exec(q); const r=fdiv(dec(m[1]),dec(m[2])), kk=+k[1], cutv=floorAt(r,kk);
      if(dpOf(ut)<kk && same(U,roundAt(r,dpOf(ut)))) return 'dpn';
      if(same(U,cutv) || same(U,fadd(cutv,ten(-kk)))) return 'round';
      if([0,1,2,3,4].some(i=>i!==kk && (same(U,floorAt(r,i)) || same(U,roundAt(r,i))))) return 'dpn';
      return k10 ? 'dp' : closeErr(ut,at);
    }
    case 'df1': case 'df2': case 'df3': {                              // 小數 → 分數
      const s=q.split(' ')[0], v=dec(s), bot=Math.pow(10,dpOf(s)), w=Math.floor(v.n/v.d), top=+s.split('.')[1], fp=fr(top,bot);
      if(w && same(U,fp)) return 'whole0';
      if(k10 || (w && tenPow(fsub(U,f1(w)),fp))) return 'den10';
      if(same(U,fdiv(f1(1),A)) || (w && same(U,fadd(f1(w),fdiv(f1(1),fp))))) return 'updown';
      F=parts(ut); return F && F.d>1 && (!F.w || F.w===w) && reduceErr(F.n,F.d,F.w?top:w*bot+top,bot) ? 'reduce' : '';
    }
    case 'fd': case 'fd1': case 'fd2': {                               // 分數 → 小數
      F=parts(q.split(' ')[0]); const W=f1(F.w), fp=fr(F.n,F.d), kk=+(k[2]||0), good=fsub(A,W);
      if(F.w && same(U,good)) return 'whole0';
      if(kk){ const c=floorAt(fadd(W,fp),kk); if(same(U,c) || same(U,fadd(c,ten(-kk)))) return 'round'; }
      if(k10 || (F.w && tenPow(fsub(U,W),good))) return 'dp';
      if(glued(U,F)) return 'glue';
      return typed(ut,fadd(W,fr(F.d,F.n))) ? 'divrev' : closeErr(ut,at);
    }
    case 'pfi': case 'pfd': case 'pfo': {                              // 百分數 → 分數
      const s=q.split('%')[0], sp=dpOf(s), bot=100*Math.pow(10,sp), top=+s.replace('.',''), w=Math.floor(top/bot);
      F=parts(ut);
      if(sp && k10===sp && (sp<2 || (F && !F.w && F.d===100))) return 'numonly';
      if(k10===2) return 'no100';
      if(k10) return 'den10';
      if(w && same(U,fsub(A,f1(w)))) return 'whole0';
      if(same(U,fdiv(f1(1),A))) return 'updown';
      return F && F.d>1 && (!F.w || F.w===w) && reduceErr(F.n,F.d,F.w?top-w*bot:top,bot) ? 'reduce' : '';
    }
    case 'pdi': case 'pdd': case 'pdf': {                              // 百分數 → 小數
      if(k10===2) return 'no100';
      F=parts(q.split('%')[0]);
      if(F){ const fp=fr(F.n,F.d);
        if(F.w && (same(U,fadd(fr(F.w,100),fp)) || same(U,fadd(f1(F.w),fdiv(fp,H))))) return 'no100';
        if(glued(U,F) || glued(fmul(U,H),F)) return 'glue'; }
      return k10 ? 'dp' : closeErr(ut,at);
    }
    case 'd2p': return k10===-2 ? 'x100' : (k10 ? 'dp' : closeErr(ut,at));
    case 'f2p': case 'f2pn': {                                         // 分數 → 百分數
      F=parts(q.split(' ')[0]); const W=f1(F.w), fp=fmul(fr(F.n,F.d),H);
      if(same(U,fdiv(A,H))) return 'x100';
      if(F.w && same(U,fp)) return 'whole0';
      if(F.w && same(U,fadd(W,fp))) return 'whole100';
      if(same(U,f1(100*F.w+F.n))) return 'numpct';
      if(k10) return 'dp';
      if(k==='f2pn') return same(floorAt(U,0),floorAt(A,0)) ? 'rem' : '';
      return glued(U,F) || (!F.w && same(U,f1(+`${F.n}${F.d}`))) ? 'glue' : closeErr(ut,at);
    }
    case 'box': case 'ps': return k10 ? 'dp' : '';
    case 'chg': return k10 ? 'cheng' : (A.d===1 && ui===+digs(A.n).join('') ? 'swap' : '');
    case 'g10': case 'g5': {
      m=/共 (\d+) 格），著色 (\d+) 格/.exec(q); const tot=+m[1], s=+m[2], pc=q.indexOf('用百分數答')>=0, c=pc?fdiv(U,H):U, cells=fmul(c,f1(tot));
      if(cells && cells.d===1 && Math.abs(cells.n-s)<=3) return 'count';
      if(same(c,fr(tot-s,tot))) return 'unshaded';
      if(same(c,fr(s,tot-s))) return 'partpart';
      if(pc && same(U,fr(s,tot))) return 'x100';
      if(k10) return 'dp';
      if(same(U,fdiv(f1(1),A))) return 'updown';
      F=parts(ut); return F && F.d>1 && !F.w && !pc && reduceErr(F.n,F.d,s,tot) ? 'reduce' : '';
    }
  }
  return '';
}
function whyWrong(x){ try{ return diagnose(x) || ''; }catch(e){ return ''; } }

/* ───────── 5. 儲存（一律 try/catch；讀入時逐項清洗） ───────── */
const DAY_RE=/^\d{4}-\d{2}-\d{2}$/, KEY_RE=/^[a-zA-Z0-9:+\-\/>]{1,14}$/;
const fresh = () => ({v:1, days:{}, wrong:[]});
const cnt = x => { x=Math.floor(Number(x)); return x>0 && x<1e7 ? x : 0; };
const isObj = o => !!o && typeof o==='object' && !Array.isArray(o);
function clean(o){
  const d=fresh();
  if(!isObj(o)) return d;
  if(isObj(o.days)) Object.keys(o.days).filter(x=>DAY_RE.test(x)).sort().slice(-MAX_DAYS).forEach(day=>{
    const src=o.days[day], s={}, h={};
    if(!isObj(src)) return;
    if(isObj(src.s)) Object.keys(src.s).forEach(k=>{
      const v=src.s[k]; if(!KEY_RE.test(k) || !Array.isArray(v)) return;
      const n=cnt(v[0]); if(n) s[k]=[n, Math.min(n,cnt(v[1]))];
    });
    if(isObj(src.h)) Object.keys(src.h).forEach(k=>{ const n=cnt(src.h[k]); if(n && hintName(k)) h[k]=n; });
    if(Object.keys(s).length || Object.keys(h).length) d.days[day]={s,h};
  });
  if(Array.isArray(o.wrong)) o.wrong.slice(-MAX_WRONG).forEach(r=>{
    if(!isObj(r) || !DAY_RE.test(r.d) || typeof r.q!=='string' || !r.q) return;
    const it={ d:r.d, k:TYPES[r.k]?r.k:'oth', p:SPEC_RE.test(r.p)?r.p:'',
      q:cut(r.q,120), a:cut(r.a==null?'':r.a,60), u:cut(r.u==null?'':r.u,60), s:cnt(r.s) };
    if(hintName(r.h)) it.h=r.h;                    // 有 h＝數值啱但寫法唔啱，遊戲提示過，冇計入錯題
    d.wrong.push(it);
  });
  return d;
}
let mem=null;                                    // 只係存唔到（私密瀏覽、空間滿咗）先用：起碼今次開住個 app 嗰陣仲喺度
function load(){
  if(mem) return clean(mem);
  try{
    const s=localStorage.getItem(KEY);
    if(s) return clean(JSON.parse(s));
  }catch(e){}
  return fresh();
}
function save(d){
  try{ localStorage.setItem(KEY, JSON.stringify(d)); mem=null; }catch(e){ mem=d; }
}
function reset(){ mem=null; try{ localStorage.removeItem(KEY); }catch(e){} }

/* ───────── 6. 記錄（space.js 每答一題叫一次） ───────── */
function record(q, ok, userVal, opt){
  if(!q) return;
  opt=opt||{};
  const d=load(), day=today(), c=classify(q);
  const D=d.days[day] || (d.days[day]={s:{},h:{}});
  [c.k, c.p].forEach(k=>{ if(!k) return; const v=D.s[k]||(D.s[k]=[0,0]); v[0]++; if(!ok) v[1]++; });
  const got={}, item=v=>({d:day, k:c.k, p:c.p, q:qText(q), a:ansText(q), u:userText(q,v), s:Math.max(1,Math.round(opt.secs||0))});
  (opt.hints||[]).forEach(x=>{                                  // 同一題彈幾多次同一個提示都係計一次
    const h=HINT_KINDS.find(y=>y[1].test(x.msg)); if(!h || got[h[0]]) return;
    got[h[0]]=true; D.h[h[0]]=(D.h[h[0]]||0)+1;
    d.wrong.push(Object.assign(item(x.user), {h:h[0]}));
  });
  if(!ok) d.wrong.push(item(userVal));
  if(d.wrong.length>MAX_WRONG) d.wrong=d.wrong.slice(-MAX_WRONG);
  const ks=Object.keys(d.days).sort();
  if(ks.length>MAX_DAYS){
    while(ks.length>MAX_DAYS) delete d.days[ks.shift()];
    d.wrong=d.wrong.filter(r=>r.d>=ks[0]);         // 嗰日嘅統計清走咗，錯題都一齊清，數目先對得上
  }
  save(d);
}

/* ───────── 7. 統計 ─────────
   排名：錯題數 ÷（做過＋3）。咁做「6 題錯 5 題」會排喺「50 題錯 5 題」前面，做得好少嘅亦唔會無端端排第一 */
const score = r => r.w/(r.n+3);
const byScore = (a,b) => score(b)-score(a) || b.w-a.w || b.n-a.n || (a.k<b.k?-1:1);
function report(win){
  const d=load(), since=win?daysAgo(win-1):'', sum={}, hs={};
  const used=Object.keys(d.days).filter(x=>x>=since).sort();
  used.forEach(day=>{
    const D=d.days[day];
    Object.keys(D.s).forEach(k=>{ const v=sum[k]||(sum[k]=[0,0]); v[0]+=D.s[k][0]; v[1]+=D.s[k][1]; });
    Object.keys(D.h).forEach(k=>{ hs[k]=(hs[k]||0)+D.h[k]; });
  });
  const inWin=d.wrong.filter(r=>r.d>=since);
  const wrong=inWin.filter(r=>!r.h).map(r=>Object.assign({e:whyWrong(r)}, r));      // e＝錯誤類型
  const errs={}; wrong.forEach(r=>{ errs[r.e]=(errs[r.e]||0)+1; });
  const last=(f,k)=>{ for(let i=wrong.length-1;i>=0;i--) if(wrong[i][f]===k) return wrong[i]; return null; };
  const rows=(keep,f)=>Object.keys(sum).filter(keep).map(k=>({k, n:sum[k][0], w:sum[k][1], ex:last(f,k)})).sort(byScore);
  const types=rows(k=>k.indexOf(':')<0,'k'), specs=rows(k=>SPEC_RE.test(k),'p');
  return {
    from:used[0]||'', to:used[used.length-1]||'',
    n:types.reduce((s,r)=>s+r.n,0), w:types.reduce((s,r)=>s+r.w,0),
    types, specs, wrong,
    errs:Object.keys(errs).map(k=>({k, n:errs[k]})).sort((a,b)=>(a.k?0:1)-(b.k?0:1) || b.n-a.n),      // 未能判斷排最尾
    hints:Object.keys(hs).map(k=>({k, n:hs[k], ex:inWin.filter(r=>r.h===k).slice(-EXPORT_HINT).reverse()})).sort((a,b)=>b.n-a.n),
    weak:weakTimes(), old:oldWrong(),
    first:Object.keys(d.days).sort()[0]||''
  };
}
/* 太空特訓一直有記住「九因歌未熟嘅組合」（答錯加一、答啱減一） */
function weakTimes(){
  try{
    const w=root.SG._data().weak;
    return Object.keys(w).filter(k=>/^\d+x\d+$/.test(k) && w[k]>0).sort((a,b)=>w[b]-w[a]).map(k=>k.replace('x','×'));
  }catch(e){ return []; }
}
/* 舊題庫（錯題重溫礁）：只有題目同正確答案 */
function oldWrong(){
  try{
    /* global gs, MOD_NAMES, QB */
    const list=(typeof gs!=='undefined' && Array.isArray(gs.wrongQ)) ? gs.wrongQ : [];
    const out={}, order=[];
    list.slice(-EXPORT_OLD).reverse().forEach(w=>{
      if(!w || !w.q) return;
      const m=String(w.mod||'');
      if(!out[m]){
        const p=(gs.progress||{})[m]||{};
        out[m]={name:(typeof MOD_NAMES!=='undefined' && MOD_NAMES[m])||'其他', done:cnt(p.done), correct:cnt(p.correct), items:[]};
        order.push(m);
      }
      /* 有啲題目前面有一段資料（context），錯題冇存到，喺題庫搵返，唔係就睇唔明條題 */
      const src=(typeof QB!=='undefined') ? [].concat(QB[m]||[], QB.custom||[]).find(x=>x && x.id===w.id) : null;
      /* 題庫之後改正過嘅題目，用返而家嘅題目同答案；搵唔到先用當時存低嗰份 */
      const q=src ? (src.context ? src.context+' ' : '')+src.text : w.q;
      const a=src ? (src.type==='input' || !src.opts ? src.ans : src.opts[src.ans]) : w.ans;
      out[m].items.push({q:cut(plain(q),200), a:cut(plain(a),60)});
    });
    return {total:list.length, mods:order.map(m=>out[m])};
  }catch(e){ return {total:0, mods:[]}; }
}
const hasData = r => r.n>0 || r.old.total>0;

/* ───────── 8. 匯出文字 ─────────
   複製出去係純文字，打唔到直式，所以分數寫成 3/4；畫面預覽（previewHtml）照用直式 */
const FRAC_NOTE = '（分數寫成 3/4，帶分數寫成 2又1/3。）';
const previewHtml = t => t.split('\n').map(x=>x===FRAC_NOTE ? esc(x) : fracHtml(x)).join('\n');
function exportText(win){
  const r=report(win), L=[];
  const range=r.from ? (r.from===r.to?r.from:`${r.from} 至 ${r.to}`) : '';
  L.push('以下係一個小學生做數學練習嘅記錄'+(r.n?`（${range}），共做 ${r.n} 題，錯 ${r.w} 題。`:'。'));
  L.push('');
  L.push('請你：');
  L.push('1. 講出佢最常錯邊 3 至 5 類題。要睇錯嘅比率，唔好淨係睇錯幾多題。');
  L.push('2. 搵出錯嘅規律同原因。每條錯題後面嘅「錯誤類型」係個 app 用佢答嘅數推算出嚟，請你對比「正確」同「佢答」核對；寫住「未能判斷」嗰啲，請你自己分析。每個規律舉 1 至 2 條佢真係做錯嘅題。');
  L.push('3. 用小朋友睇得明嘅廣東話，寫 3 至 5 句「小心提示」，等佢下次見到呢類題會小心啲。');
  L.push('數據太少、睇唔出規律嘅，直接講數據唔夠，唔好估。');
  L.push(FRAC_NOTE);

  if(r.n){
    L.push('', '【各類題做過幾多、錯幾多】');
    r.types.filter(t=>t.w).forEach(t=>L.push(`- ${typeName(t.k)}：做 ${t.n} 題，錯 ${t.w} 題（${pct(t.w,t.n)}%）`));
    const allOk=r.types.filter(t=>!t.w).map(t=>`${typeName(t.k)} ${t.n} 題`);
    if(allOk.length) L.push(`- 全部啱：${allOk.join('、')}`);
  }
  if(r.errs.length){
    L.push('', `【錯誤類型】${r.w>r.wrong.length?`（只計最近 ${r.wrong.length} 條錯題）`:''}`);
    r.errs.forEach(x=>L.push(`- ${errName(x.k)}：${x.n} 題`));
  }
  const groups=[['a:','加法（睇兩個數嘅個位）'],['s:','減法（睇兩個數嘅個位）'],['t:','乘法（九因歌）'],['u:','單位換算']].map(([pre,name])=>{
    const rs=r.specs.filter(x=>x.k.indexOf(pre)===0); if(!rs.length) return '';
    const bad=rs.filter(x=>x.w).map(x=>`${specName(x.k,true)}（做 ${x.n} 錯 ${x.w}）`);
    if(!bad.length) return `- ${name}：未錯過`;
    return `- ${name}：${bad.join('、')}${bad.length<rs.length?'；其他組合未錯過':''}`;
  }).filter(Boolean);
  if(r.weak.length) groups.push(`- 九因歌未熟嘅組合（遊戲一直有記）：${r.weak.join('、')}`);
  if(groups.length) L.push('', '【個別數字組合】', ...groups);

  if(r.hints.length){
    L.push('', `【遊戲提示過再試】（冇計入錯題，每類最多列最近 ${EXPORT_HINT} 條）`);
    r.hints.forEach(h=>{
      L.push(`〈${hintName(h.k)}〉${h.n} 題`);
      h.ex.forEach(x=>L.push(`- ${x.q}｜正確：${x.a}｜佢答：${x.u}｜錯誤類型：${hintName(h.k)}｜${x.d.slice(5)}`));
    });
  }
  if(r.wrong.length){
    /* 由最新開始揀：每類最多 10 條，唔會俾一類題霸晒 */
    const per={}, list=[];
    for(let i=r.wrong.length-1;i>=0 && list.length<EXPORT_WRONG;i--){
      const x=r.wrong[i]; per[x.k]=(per[x.k]||0)+1;
      if(per[x.k]<=EXPORT_PER) list.push(x);
    }
    L.push('', `【錯題】（共 ${r.wrong.length} 條${r.wrong.length>list.length?`，下面列最近 ${list.length} 條，每類最多 ${EXPORT_PER} 條`:''}）`);
    r.types.forEach(t=>{
      const xs=list.filter(x=>x.k===t.k); if(!xs.length) return;
      L.push(`〈${typeName(t.k)}〉`);
      xs.forEach(x=>L.push(`- ${x.q}｜正確：${x.a}｜佢答：${x.u}｜錯誤類型：${errName(x.e)}｜用 ${x.s} 秒｜${x.d.slice(5)}`));
    });
  }
  if(r.old.total){
    const shown=r.old.mods.reduce((s,m)=>s+m.items.length,0);
    L.push('', `【另一個題庫嘅錯題】（${r.old.total>shown?`最近 ${shown} 條，共 ${r.old.total} 條；`:''}冇記低佢答咗乜同日期，所以冇錯誤類型）`);
    r.old.mods.forEach(m=>{
      L.push(`〈${m.name}〉${m.done?`做過 ${m.done} 題，啱 ${m.correct} 題`:''}`);
      m.items.forEach(x=>L.push(`- ${x.q}｜正確：${x.a}`));
    });
  }
  return L.join('\n');
}

/* ───────── 9. 家長專區畫面 ───────── */
let win=30, msgTimer=null;
const $ = id => document.getElementById(id);
const WINS=[[7,'最近 7 日'],[30,'最近 30 日'],[0,'全部']];

function rowHtml(name, r, lv){
  const p=pct(r.w,r.n), tone=p>=40?'hi':(p>=20?'mid':'lo');
  return `<div class="mk-row">
    <div class="mk-row-top"><b class="mk-name">${esc(name)}${lv?`<small>第 ${lv} 關</small>`:''}</b><span class="mk-num">做 ${r.n} 題，錯 <b>${r.w}</b> 題</span></div>
    <div class="mk-bar"><i class="mk-${tone}" style="width:${p}%"></i></div>
    ${r.ex?`<div class="mk-ex">例：${fracHtml(r.ex.q)}　佢答 <b class="mk-bad">${fracHtml(r.ex.u)}</b>，正確 <b class="mk-good">${fracHtml(r.ex.a)}</b> <span class="mk-tag${r.ex.e?'':' dim'}">${esc(errName(r.ex.e))}</span></div>`:''}
  </div>`;
}
function listHtml(rows, nameOf, lvOf){
  const top=rows.filter(r=>r.w>=MIN_WRONG).slice(0,TOP);
  if(!top.length) return `<div class="act-empty">暫時未有。同一類錯夠 ${MIN_WRONG} 次就會列喺度。</div>`;
  return top.map(r=>rowHtml(nameOf(r.k), r, lvOf?lvOf(r.k):0)).join('');
}
/* 錯誤類型：畫面最多列 8 種，其餘加埋（份文字會列晒） */
function topErrs(errs){
  const all=errs.map(x=>[errName(x.k),x.n]); if(all.length<=8) return all;
  const rest=all.slice(7); return all.slice(0,7).concat([[`其餘 ${rest.length} 種`, rest.reduce((s,x)=>s+x[1],0)]]);
}
function renderParent(){
  const box=$('parent-mistake-body'); if(!box) return;
  const r=report(win), any=hasData(r);
  const canShare=typeof navigator!=='undefined' && typeof navigator.share==='function';
  box.innerHTML=`
    <div class="act-section mk-sec">
      <div class="act-section-hd">📤 匯出錯題</div>
      <div class="mk-chips">${WINS.map(([v,t])=>`<button type="button" class="mk-chip${v===win?' on':''}" onclick="MISTAKES.setWin(${v})">${t}</button>`).join('')}</div>
      <div class="mk-sum">${r.n
        ? `太空數學特訓做過 <b>${r.n}</b> 題，錯 <b>${r.w}</b> 題（${pct(r.w,r.n)}%）`
        : (r.first ? '呢段時間冇做過太空數學特訓。' : '仲未有記錄。佢下次玩太空數學特訓，每答一題就會自動記低。')}${r.old.total?`<br>舊題庫錯題 <b>${r.old.total}</b> 條，會一齊匯出`:''}</div>
      <div class="mk-btns">
        <button type="button" class="mk-btn mk-copy" onclick="MISTAKES.copy()"${any?'':' disabled'}>📋 複製文字</button>
        ${canShare?`<button type="button" class="mk-btn mk-share" onclick="MISTAKES.share()"${any?'':' disabled'}>📤 傳去其他機</button>`:''}
      </div>
      <div class="mk-msg" id="mk-msg" role="status" aria-live="polite"></div>
      <textarea class="mk-raw hidden" id="mk-text" readonly spellcheck="false"></textarea>
      <div class="mk-note">複製之後，自己貼去 ChatGPT、Claude 或者其他 AI 就得。份文字冇佢個名，呢個 app 亦唔會自己送出任何資料。</div>
      ${any?`<details class="mk-prev" id="mk-prev"><summary>睇下份文字</summary>
        <div class="mk-note">呢度嘅分數用直式。複製出去係純文字，分數會寫成 3/4，AI 睇得明。</div>
        <div class="mk-view" id="mk-view">${previewHtml(exportText(win))}</div>
      </details>`:''}
    </div>
    ${r.errs.length||r.hints.length?`<div class="act-section mk-sec">
      <div class="act-section-hd">🧩 錯誤類型</div>
      ${topErrs(r.errs).map(([t,n])=>`<div class="mk-hint"><span>${esc(t)}</span><b>${n} 題</b></div>`).join('')}
      ${r.hints.length?`<div class="mk-sub">遊戲提示過再試（冇計入錯題）</div>
      ${r.hints.map(h=>`<div class="mk-hint"><span>${esc(hintName(h.k))}</span><b>${h.n} 題</b></div>`).join('')}`:''}
    </div>`:''}
    <div class="act-section mk-sec">
      <div class="act-section-hd">📌 最常錯嘅題型</div>
      ${listHtml(r.types, typeName, typeLevel)}
    </div>
    <div class="act-section mk-sec">
      <div class="act-section-hd">🔎 最常錯嘅數字組合</div>
      ${listHtml(r.specs, k=>specName(k))}
      ${r.weak.length?`<div class="mk-weak">九因歌未熟：${r.weak.slice(0,8).map(esc).join('、')}</div>`:''}
    </div>
    <div class="mk-foot">
      <span>記錄只存喺呢部機。佢用 iPad 做題，就要喺嗰部 iPad 匯出。</span>
      ${r.first?'<button type="button" class="mk-clear" onclick="MISTAKES.clearAll()">🗑 清除記錄</button>':''}
    </div>`;
}
function setWin(v){ win=WINS.some(w=>w[0]===v)?v:30; renderParent(); }
function say(t, bad){
  const el=$('mk-msg'); if(!el) return;
  el.textContent=t; el.className='mk-msg on'+(bad?' bad':'');
  clearTimeout(msgTimer); if(!bad) msgTimer=setTimeout(()=>{ el.className='mk-msg'; el.textContent=''; }, 6000);
}
/* 舊方法複製（唔係 https，或者新方法俾瀏覽器擋咗） */
function legacyCopy(t){
  try{
    const ta=document.createElement('textarea');
    ta.value=t; ta.setAttribute('readonly','');
    ta.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;font-size:16px';
    document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0,t.length);
    const ok=document.execCommand('copy'); ta.remove();
    return ok;
  }catch(e){ return false; }
}
function manualCopy(t){                           // 兩個方法都唔得：顯示份純文字等佢自己揀
  const ta=$('mk-text');
  if(ta){ ta.classList.remove('hidden'); ta.value=t; ta.focus(); ta.select(); }
  say('自動複製唔到。撳住下面份文字，揀「全選」再「拷貝」。', true);
}
function copy(){
  const t=exportText(win), done=()=>say('已經複製 ✓ 去 AI 嗰度貼上就得。');
  let p=null;
  try{ if(navigator.clipboard && navigator.clipboard.writeText) p=navigator.clipboard.writeText(t); }catch(e){}
  if(p && p.then) return p.then(done, ()=>{ if(legacyCopy(t)) done(); else manualCopy(t); });
  if(legacyCopy(t)) done(); else manualCopy(t);
}
function share(){
  try{
    const p=navigator.share({title:'數學錯題記錄', text:exportText(win)});
    if(p && p.catch) p.catch(e=>{ if(!e || e.name!=='AbortError') say('傳送唔到，試下用「複製文字」。', true); });
  }catch(e){ say('傳送唔到，試下用「複製文字」。', true); }
}
function clearAll(){
  if(!confirm('確定清除錯題記錄？金幣、關卡進度同「錯題重溫礁」唔會受影響。')) return;
  reset(); renderParent();
}

/* ───────── 10. 對外介面 ───────── */
root.MISTAKES = {
  record, reset, renderParent, setWin, copy, share, clearAll, exportText,
  _report:report, _load:load, _clean:clean, _classify:classify, _plain:plain, _frac:fracHtml, _preview:previewHtml,   // 測試用
  _types:TYPES, _specName:specName, _qText:qText, _why:whyWrong, _errs:ERRS, _KEY:KEY
};

})(typeof window!=='undefined' ? window : globalThis);
