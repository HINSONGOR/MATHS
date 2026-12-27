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
const EXPORT_WRONG = 80, EXPORT_PER = 10, EXPORT_OLD = 30;   // 匯出最多幾多條錯題（全部／每類／舊題庫），太長 AI 會唔收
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

/* ───────── 4. 儲存（一律 try/catch；讀入時逐項清洗） ───────── */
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
    d.wrong.push({ d:r.d, k:TYPES[r.k]?r.k:'oth', p:SPEC_RE.test(r.p)?r.p:'',
      q:cut(r.q,120), a:cut(r.a==null?'':r.a,60), u:cut(r.u==null?'':r.u,60), s:cnt(r.s) });
  });
  return d;
}
let mem=null;                                    // 存唔到（例如私密瀏覽）嗰陣，起碼今次開住個 app 嗰陣仲喺度
function load(){
  try{
    const s=localStorage.getItem(KEY);
    if(s) return clean(JSON.parse(s));
  }catch(e){}
  return mem ? clean(mem) : fresh();
}
function save(d){
  mem=d;
  try{ localStorage.setItem(KEY, JSON.stringify(d)); }catch(e){}
}
function reset(){ mem=null; try{ localStorage.removeItem(KEY); }catch(e){} }

/* ───────── 5. 記錄（space.js 每答一題叫一次） ───────── */
function record(q, ok, userVal, opt){
  if(!q) return;
  opt=opt||{};
  const d=load(), day=today(), c=classify(q);
  const D=d.days[day] || (d.days[day]={s:{},h:{}});
  [c.k, c.p].forEach(k=>{ if(!k) return; const v=D.s[k]||(D.s[k]=[0,0]); v[0]++; if(!ok) v[1]++; });
  const got={};
  (opt.hints||[]).forEach(msg=>{ const h=HINT_KINDS.find(x=>x[1].test(msg)); if(h) got[h[0]]=true; });
  Object.keys(got).forEach(k=>{ D.h[k]=(D.h[k]||0)+1; });      // 同一題彈幾多次同一個提示都係計一次
  if(!ok) d.wrong.push({d:day, k:c.k, p:c.p, q:qText(q), a:ansText(q), u:userText(q,userVal), s:Math.max(1,Math.round(opt.secs||0))});
  if(d.wrong.length>MAX_WRONG) d.wrong=d.wrong.slice(-MAX_WRONG);
  const ks=Object.keys(d.days).sort();
  while(ks.length>MAX_DAYS) delete d.days[ks.shift()];
  save(d);
}

/* ───────── 6. 統計 ─────────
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
  const wrong=d.wrong.filter(r=>r.d>=since);
  const last=(f,k)=>{ for(let i=wrong.length-1;i>=0;i--) if(wrong[i][f]===k) return wrong[i]; return null; };
  const rows=(keep,f)=>Object.keys(sum).filter(keep).map(k=>({k, n:sum[k][0], w:sum[k][1], ex:last(f,k)})).sort(byScore);
  const types=rows(k=>k.indexOf(':')<0,'k'), specs=rows(k=>SPEC_RE.test(k),'p');
  return {
    from:used[0]||'', to:used[used.length-1]||'',
    n:types.reduce((s,r)=>s+r.n,0), w:types.reduce((s,r)=>s+r.w,0),
    types, specs, wrong,
    hints:Object.keys(hs).map(k=>({k, n:hs[k]})).sort((a,b)=>b.n-a.n),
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
      const src=(typeof QB!=='undefined' && Array.isArray(QB[m])) ? QB[m].find(x=>x && x.id===w.id) : null;
      out[m].items.push({q:cut(plain((src && src.context ? src.context+' ' : '')+w.q),200), a:cut(plain(w.ans),60)});
    });
    return {total:list.length, mods:order.map(m=>out[m])};
  }catch(e){ return {total:0, mods:[]}; }
}
const hasData = r => r.n>0 || r.old.total>0;

/* ───────── 7. 匯出文字 ─────────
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
  L.push('2. 對比「正確」同「佢答」，搵出錯嘅規律同原因，例如漏咗進位、記錯某組乘法、小數點擺錯位。每個規律舉 1 至 2 條佢真係做錯嘅題。');
  L.push('3. 用小朋友睇得明嘅廣東話，寫 3 至 5 句「小心提示」，等佢下次見到呢類題會小心啲。');
  L.push('數據太少、睇唔出規律嘅，直接講數據唔夠，唔好估。');
  L.push(FRAC_NOTE);

  if(r.n){
    L.push('', '【各類題做過幾多、錯幾多】');
    r.types.filter(t=>t.w).forEach(t=>L.push(`- ${typeName(t.k)}：做 ${t.n} 題，錯 ${t.w} 題（${pct(t.w,t.n)}%）`));
    const allOk=r.types.filter(t=>!t.w).map(t=>`${typeName(t.k)} ${t.n} 題`);
    if(allOk.length) L.push(`- 全部啱：${allOk.join('、')}`);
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
    L.push('', '【數值啱，但寫法唔啱】（遊戲有提示佢再試，冇計入錯題）');
    r.hints.forEach(h=>L.push(`- ${hintName(h.k)}：${h.n} 題`));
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
      xs.forEach(x=>L.push(`- ${x.q}｜正確：${x.a}｜佢答：${x.u}｜用 ${x.s} 秒｜${x.d.slice(5)}`));
    });
  }
  if(r.old.total){
    const shown=r.old.mods.reduce((s,m)=>s+m.items.length,0);
    L.push('', `【另一個題庫嘅錯題】（${r.old.total>shown?`最近 ${shown} 條，共 ${r.old.total} 條；`:''}冇記低佢答咗乜，亦冇日期）`);
    r.old.mods.forEach(m=>{
      L.push(`〈${m.name}〉${m.done?`做過 ${m.done} 題，啱 ${m.correct} 題`:''}`);
      m.items.forEach(x=>L.push(`- ${x.q}｜正確：${x.a}`));
    });
  }
  return L.join('\n');
}

/* ───────── 8. 家長專區畫面 ───────── */
let win=30, msgTimer=null;
const $ = id => document.getElementById(id);
const WINS=[[7,'最近 7 日'],[30,'最近 30 日'],[0,'全部']];

function rowHtml(name, r, lv){
  const p=pct(r.w,r.n), tone=p>=40?'hi':(p>=20?'mid':'lo');
  return `<div class="mk-row">
    <div class="mk-row-top"><b class="mk-name">${esc(name)}${lv?`<small>第 ${lv} 關</small>`:''}</b><span class="mk-num">做 ${r.n} 題，錯 <b>${r.w}</b> 題</span></div>
    <div class="mk-bar"><i class="mk-${tone}" style="width:${p}%"></i></div>
    ${r.ex?`<div class="mk-ex">例：${fracHtml(r.ex.q)}　佢答 <b class="mk-bad">${fracHtml(r.ex.u)}</b>，正確 <b class="mk-good">${fracHtml(r.ex.a)}</b></div>`:''}
  </div>`;
}
function listHtml(rows, nameOf, lvOf){
  const top=rows.filter(r=>r.w>=MIN_WRONG).slice(0,TOP);
  if(!top.length) return `<div class="act-empty">暫時未有。同一類錯夠 ${MIN_WRONG} 次就會列喺度。</div>`;
  return top.map(r=>rowHtml(nameOf(r.k), r, lvOf?lvOf(r.k):0)).join('');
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
    <div class="act-section mk-sec">
      <div class="act-section-hd">📌 最常錯嘅題型</div>
      ${listHtml(r.types, typeName, typeLevel)}
    </div>
    <div class="act-section mk-sec">
      <div class="act-section-hd">🔎 最常錯嘅數字組合</div>
      ${listHtml(r.specs, k=>specName(k))}
      ${r.weak.length?`<div class="mk-weak">九因歌未熟：${r.weak.slice(0,8).map(esc).join('、')}</div>`:''}
    </div>
    ${r.hints.length?`<div class="act-section mk-sec">
      <div class="act-section-hd">✏️ 數值啱，但寫法唔啱（冇計入錯題）</div>
      ${r.hints.map(h=>`<div class="mk-hint"><span>${esc(hintName(h.k))}</span><b>${h.n} 題</b></div>`).join('')}
    </div>`:''}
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

/* ───────── 9. 對外介面 ───────── */
root.MISTAKES = {
  record, reset, renderParent, setWin, copy, share, clearAll, exportText,
  _report:report, _load:load, _clean:clean, _classify:classify, _plain:plain, _frac:fracHtml, _preview:previewHtml,   // 測試用
  _types:TYPES, _specName:specName, _qText:qText, _KEY:KEY
};

})(typeof window!=='undefined' ? window : globalThis);
