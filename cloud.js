/* ═══════════════════════════════════════════════════════════════
   登入＋雲端記錄（Firebase）
   • 入口跟「中文冒險王國」：選擇你的冒險者 → 撳頭像 → 4 位登入密碼 → 入去。每部機第一次要家長入一次雲端密碼（入咗先見到啲名）
   • 每個玩家一份記錄：Firestore  maths/{玩家 id}/data/{gs,custom,log,space,seen,gacha,mistakes,best,aname}
     名單同家長密碼：maths/family；遊戲排行榜（全家共用）：maths/family/data/lb
   • app.js、space.js、gacha.js、mistakes.js、arcade.js 照舊讀寫 localStorage，唔使知有雲端。
     呢度只係睇住嗰幾個 key：有變就上傳；第二部機改過就喺主頁攞返落嚟再重新載入一次
   • 兩部機都改過：用「上次同步嗰份」做底，逐項加返兩邊嘅增減（三方合併），唔會少計，亦唔會計兩次
   • cloud-config.js 未填、斷網、或者撳咗「唔登入住」：同以前一樣，記錄留喺部機，之後先補傳
   • 載入時唔掂 DOM、唔連網（Node vm 可以直接載入測試）
   ═══════════════════════════════════════════════════════════════ */
(function(root){
'use strict';

const CFG = root.CLOUD_CFG || {};
const ON  = !!(CFG.projectId && CFG.apiKey && CFG.email);

/* ───────── 1. 記錄清單 ───────── */
const KEYS = {                                   // 每個玩家一份
  gs:'hinson_math_gs', custom:'hinson_math_custom', log:'hinson_daily_log',
  space:'hinson_space_math_v1', seen:'hinson_space_seen_v1', gacha:'hinson_gacha_v1',
  mistakes:'hinson_mistakes_v1', best:'hinson_arcade_best', aname:'hinson_arcade_name'
};
const SHARED = { lb:'hinson_arcade_lb' };        // 全家共用
const ALL    = Object.assign({}, KEYS, SHARED);
const TRACK  = {}; Object.keys(ALL).forEach(k => { TRACK[ALL[k]] = k; });
const IN_MEM = { gs:1, custom:1, space:1, seen:1, gacha:1 };   // 呢幾樣其他檔案開頁嗰陣已經讀咗入記憶體，改完要重新載入
const NO_BASE = { seen:1 };                      // 太大，唔留底；兩邊都改過就取聯集

/* ───────── 2. 三方合併（b＝上次同步嗰份，l＝呢部機，r＝雲端） ───────── */
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const O = v => isObj(v) ? v : {};
const A = v => Array.isArray(v) ? v : [];
const N = v => (typeof v === 'number' && isFinite(v)) ? v : 0;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const add = (b, l, r) => Math.max(0, N(r) + N(l) - N(b));
/* 排好 key 先比較，唔會因為次序唔同就當係改過 */
function canon(v){
  if(Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if(isObj(v)) return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}
const same = (x, y) => x === y || canon(x) === canon(y);
const pick = (b, l, r) => (l === undefined || same(l, b)) ? (r === undefined ? l : r) : l;    // 兩邊都改過：以呢部機為準
/* 逐個 key 合併；一邊刪咗而另一邊冇郁過＝刪 */
function map3(b, l, r, f){
  b = O(b); l = O(l); r = O(r);
  const o = {};
  new Set([...Object.keys(l), ...Object.keys(r)]).forEach(k => {
    const B = has(b, k), L = has(l, k), R = has(r, k);
    if(B && !L && same(r[k], b[k])) return;
    if(B && !R && same(l[k], b[k])) return;
    const v = f(b[k], l[k], r[k]);
    if(v !== undefined) o[k] = v;
  });
  return o;
}
/* 清單：雲端嗰份，減走呢部機刪咗嘅，加返呢部機新加嘅（一模一樣嘅項目逐個計數） */
function list3(b, l, r, key, uniq){
  b = A(b); l = A(l); r = A(r);
  const count = a => { const m = new Map(); a.forEach(x => { const k = key(x); m.set(k, (m.get(k)||0) + 1); }); return m; };
  const B = count(b), L = count(l), gone = new Map(), old = new Map(B), out = [];
  B.forEach((n, k) => { const d = n - (L.get(k)||0); if(d > 0) gone.set(k, d); });
  r.forEach(x => { const k = key(x), d = gone.get(k)||0; if(d > 0) gone.set(k, d-1); else out.push(x); });
  l.forEach(x => { const k = key(x), n = old.get(k)||0; if(n > 0) old.set(k, n-1); else out.push(x); });
  if(!uniq) return out;
  const seen = new Set();
  return out.filter(x => { const k = key(x); if(seen.has(k)) return false; seen.add(k); return true; });
}
const byKey = o => { const s = {}; Object.keys(o).sort().forEach(k => { s[k] = o[k]; }); return s; };
const lastKeys = (o, n) => { const s = {}; Object.keys(o).sort().slice(-n).forEach(k => { s[k] = o[k]; }); return s; };
const counter = (x, y, z) => { const n = add(x, y, z); return n > 0 ? n : undefined; };

const LV = [0,100,250,450,700,1000,1400,1900,2500,3200,4000];      // 同 app.js 嘅 LV_THRESHOLDS 一樣
const levelOf = xp => { let v = 1; while(v < LV.length && xp >= LV[v]) v++; return v; };
const dayNo = s => { const d = new Date(s || NaN); return isNaN(d) ? -1 : Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())/864e5); };
/* 太空數學舊格式（每題 +10）要先換算，同 space.js load() 一樣 */
function normSpace(o){
  if(!isObj(o)) return {};
  const c = Object.assign({}, o);
  c.coins = N(c.coins);
  c.earned = (typeof c.earned === 'number' && isFinite(c.earned)) ? Math.max(c.earned, c.coins) : c.coins;
  if(c.rate !== 4){
    c.best = map3({}, O(c.best), {}, (x, y) => isObj(y) ? Object.assign({}, y, {score: Math.min(40, Math.max(0, Math.round(N(y.score)*4/10)))}) : y);
    c.rate = 4;
  }
  return c;
}
const MERGE = {
  gs(b, l, r){
    b = O(b); l = O(l); r = O(r);
    const o = {};
    new Set([...Object.keys(l), ...Object.keys(r)]).forEach(k => { const v = pick(b[k], l[k], r[k]); if(v !== undefined) o[k] = v; });
    o.xp = add(b.xp, l.xp, r.xp);
    o.coins = add(b.coins, l.coins, r.coins);
    o.level = o.xp >= Math.max(N(l.xp), N(r.xp)) ? Math.max(levelOf(o.xp), N(l.level), N(r.level)) : levelOf(o.xp);
    o.progress = map3(b.progress, l.progress, r.progress, (x, y, z) => {
      x = O(x); y = O(y); z = O(z);
      const done = add(x.done, y.done, z.done);
      return { done, correct: Math.min(done, add(x.correct, y.correct, z.correct)) };
    });
    o.wrongQ = list3(b.wrongQ, l.wrongQ, r.wrongQ, q => String(q && q.id), true).slice(-100);
    /* 連續登入：以較近嗰日為準；同一日取較大；啱啱係第二日就接落去 */
    const dl = dayNo(l.lastLoginDate), dr = dayNo(r.lastLoginDate), late = dl >= dr ? l : r, early = dl >= dr ? r : l;
    o.lastLoginDate = late.lastLoginDate || '';
    o.streak = dl === dr ? Math.max(N(l.streak), N(r.streak))
             : Math.abs(dl-dr) === 1 && Math.min(dl, dr) >= 0 ? Math.max(N(late.streak), N(early.streak)+1) : N(late.streak);
    o.dailyClaimed = dl === dr ? !!(l.dailyClaimed || r.dailyClaimed) : !!late.dailyClaimed;
    return o;
  },
  custom(b, l, r){                               // 家長自訂題：逐條睇 id，可以刪
    const id = q => String(q && q.id), M = a => new Map(A(a).map(q => [id(q), q])), B = M(b), L = M(l), R = M(r), out = [];
    R.forEach((q, k) => { if(B.has(k) && !L.has(k) && same(q, B.get(k))) return; out.push(pick(B.get(k), L.get(k), q)); });
    L.forEach((q, k) => { if(!R.has(k) && !(B.has(k) && same(q, B.get(k)))) out.push(q); });
    return out;
  },
  log(b, l, r){                                  // 每日練習記錄：最多 30 日
    return lastKeys(map3(b, l, r, (x, y, z) => {
      x = O(x); y = O(y); z = O(z);
      const t = s => String((s && s.time) || '');
      return { sessions: list3(x.sessions, y.sessions, z.sessions, canon).sort((p, q) => t(p) < t(q) ? -1 : t(p) > t(q) ? 1 : 0),
               appMins: add(x.appMins, y.appMins, z.appMins) };
    }), 30);
  },
  space(b, l, r){
    b = normSpace(b); l = normSpace(l); r = normSpace(r);
    const o = {};
    new Set([...Object.keys(l), ...Object.keys(r)]).forEach(k => { const v = pick(b[k], l[k], r[k]); if(v !== undefined) o[k] = v; });
    o.coins = add(b.coins, l.coins, r.coins);
    o.earned = Math.max(o.coins, add(b.earned, l.earned, r.earned));
    o.best = map3(b.best, l.best, r.best, (x, y, z) => {
      y = O(y); z = O(z);
      const t = [y.time, z.time].filter(v => typeof v === 'number' && isFinite(v));
      return { score: Math.max(N(y.score), N(z.score)), time: t.length ? Math.min(...t) : null };
    });
    o.landed = map3(b.landed, l.landed, r.landed, (x, y, z) => y || z);
    o.badges = map3(b.badges, l.badges, r.badges, (x, y, z) => { const t = [y, z].filter(v => typeof v === 'number'); return t.length ? Math.min(...t) : (y || z); });
    o.weak = map3(b.weak, l.weak, r.weak, counter);
    o.rate = 4;
    return o;
  },
  seen(b, l, r){                                 // 做過嘅題：聯集，每類最多 1000 條
    const o = {};
    l = O(l); r = O(r);
    new Set([...Object.keys(l), ...Object.keys(r)]).forEach(t => { o[t] = [...new Set([...A(r[t]), ...A(l[t])])].slice(-1000); });
    return byKey(o);
  },
  gacha(b, l, r){
    b = O(b); l = O(l); r = O(r);
    const o = {};
    new Set([...Object.keys(l), ...Object.keys(r)]).forEach(k => { const v = pick(b[k], l[k], r[k]); if(v !== undefined) o[k] = v; });
    const t = h => String((h && h.date) || '') + ' ' + String((h && h.time) || '');
    o.history = list3(b.history, l.history, r.history, canon).sort((p, q) => t(p) < t(q) ? 1 : t(p) > t(q) ? -1 : 0).slice(0, 50);   // 新嘅排先
    return o;
  },
  mistakes(b, l, r){
    b = O(b); l = O(l); r = O(r);
    const o = {};
    new Set([...Object.keys(l), ...Object.keys(r)]).forEach(k => { const v = pick(b[k], l[k], r[k]); if(v !== undefined) o[k] = v; });
    o.days = lastKeys(map3(b.days, l.days, r.days, (x, y, z) => {
      x = O(x); y = O(y); z = O(z);
      return {
        s: map3(x.s, y.s, z.s, (p, q, w) => { const n = add(A(p)[0], A(q)[0], A(w)[0]); return n > 0 ? [n, Math.min(n, add(A(p)[1], A(q)[1], A(w)[1]))] : undefined; }),
        h: map3(x.h, y.h, z.h, counter)
      };
    }), 120);
    const d = q => String((q && q.d) || '');
    o.wrong = list3(b.wrong, l.wrong, r.wrong, canon).sort((p, q) => d(p) < d(q) ? -1 : d(p) > d(q) ? 1 : 0).slice(-400);
    return o;
  },
  best(b, l, r){ return map3(b, l, r, (x, y, z) => Math.max(N(y), N(z))); },
  lb(b, l, r){ return list3(b, l, r, canon).sort((p, q) => N(q && q.score) - N(p && p.score)).slice(0, 100); }
};
const BAD = {};                                  // 讀唔到嘅 JSON
const parse = s => { if(s == null || s === '') return null; try{ return JSON.parse(s); }catch(e){ return BAD; } };
/* 三份都係字串（null＝冇）；出返字串或者 null */
function merge(k, bs, ls, rs){
  if(rs === bs) return ls;
  if(ls === bs) return rs;                       // 唔好加「ls === rs 就收工」：兩部機啱啱好加咗一樣嘅數，都係兩次
  if(k === 'aname') return ls == null ? rs : ls;
  const b = parse(bs), l = parse(ls), r = parse(rs);
  if(l === BAD) return rs;
  if(r === BAD) return ls;
  const m = MERGE[k](b === BAD ? null : b, l, r);
  if(ls != null && same(m, l)) return ls;
  if(rs != null && same(m, r)) return rs;
  return JSON.stringify(m);
}
function hash(s){
  if(s == null) return '';
  let h = 0x811c9dc5;
  for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h>>>0).toString(36) + '.' + s.length;
}

/* ───────── 3. 同步引擎 ─────────
   每份記錄喺部機留住：上次同步嗰份（_b_）、雲端版本時間 u、每部機最後一次寫入嘅編號 d。
   寫入一定帶住「雲端仲係我上次見到嗰個版本先好寫」嘅條件，所以唔會蓋過第二部機啱啱寫嘅嘢。
   寫咗但收唔到回覆（例如啱啱合埋 iPad）：靠寫入編號認返，唔會再加多一次。 */
const MK = 'hinson_cloud_m', BK = 'hinson_cloud_b_', PK = 'hinson_cloud_p_', XK = 'hinson_cloud_x_';
const docPath = (pid, k) => has(SHARED, k) ? `maths/family/data/${k}` : `maths/${pid}/data/${k}`;
function fail(kind, msg){ const e = new Error(msg || kind); e.kind = kind; return e; }
/* env：get/set/del（部機）、read(paths, 淨係版本?)、commit(writes, opt)、id()、dev()、
   changed(keys)＝部機嘅記錄俾雲端版本改咗（記憶體入面嗰份過咗時，重新載入之前唔可以再寫） */
function makeEngine(env){
  const box = s => s == null ? '-' : '=' + s, unbox = s => s == null ? undefined : s[0] === '=' ? s.slice(1) : null;
  const put = (k, v) => { if(v == null) env.del(k); else env.set(k, v); };
  function load(){ const m = parse(env.get(MK)); return isObj(m) && isObj(m.k) && isObj(m.s) ? m : { pid:'', k:{}, s:{} }; }
  const save = m => env.set(MK, JSON.stringify(m));
  const mk = (m, k) => { const g = has(SHARED, k) ? m.s : m.k; return g[k] || (g[k] = {}); };
  const cur = k => env.get(ALL[k]);
  function setBase(x, k, v){ if(NO_BASE[k]) x.h = hash(v); else put(BK + k, v); }
  function isDirty(m, k){
    const x = mk(m, k), c = cur(k);
    if(x.p) return true;
    if(x.u === undefined) return c != null;
    return NO_BASE[k] ? hash(c) !== (x.h || '') : c !== env.get(BK + k);
  }
  const dirty = () => { const m = load(); return Object.keys(ALL).filter(k => isDirty(m, k)); };

  /* 將雲端版本併入呢部機。由頭到尾冇 await，唔會俾人插隊 */
  function absorb(m, ks, docs){
    const changed = [];
    ks.forEach(k => {
      const x = mk(m, k), R = docs[docPath(m.pid, k)] || null, rv = R && R.v ? R.v : null, c = cur(k);
      let b = env.get(BK + k), out;
      if(x.p){                                   // 上次寫入唔知成功未：雲端有我嗰個編號＝已經計咗
        if(R && R.d[env.dev()] === x.p){ const s = unbox(env.get(PK + k)); if(s !== undefined) b = s; else if(R.w === x.p) b = rv; }
        x.p = null; env.del(PK + k);
      }
      if(NO_BASE[k]){
        const mine = x.u === undefined ? c != null : hash(c) !== (x.h || ''), theirs = (R ? R.u : '') !== x.u;
        out = !mine ? rv : !theirs ? c : merge(k, undefined, c, rv);
      } else out = merge(k, b, c, rv);
      if(out !== c){ put(ALL[k], out); changed.push(k); }
      x.u = R ? R.u : ''; x.d = R ? R.d : {};
      setBase(x, k, rv);
    });
    save(m);
    if(changed.length) env.changed(changed);
    return changed;
  }
  /* 有冇第二部機改過；apply＝即刻併入。傳 function 入嚟就等資料到手嗰刻先問「而家改得未」（等緊網絡期間佢可能已經入咗去玩） */
  async function pull(apply){
    let m = load();
    const ks = Object.keys(ALL), heads = await env.read(ks.map(k => docPath(m.pid, k)), true);
    const need = ks.filter(k => { const x = mk(m, k), h = heads[docPath(m.pid, k)]; return x.p || x.u === undefined || (h ? h.u : '') !== x.u; });
    if(!need.length) return { changed:[], behind:false };
    if(!apply) return { changed:[], behind:true };
    const docs = await env.read(need.map(k => docPath(m.pid, k)));
    const m2 = load(); if(m2.pid !== m.pid) throw fail('moved');
    if(typeof apply === 'function' && !apply()) return { changed:[], behind:true };
    return { changed: absorb(m2, need, docs), behind:false };
  }
  /* 對返「唔知成功未」嘅寫入，唔改玩緊嘅記錄 */
  async function settle(){
    let m = load();
    const ks = Object.keys(ALL).filter(k => mk(m, k).p); if(!ks.length) return;
    const docs = await env.read(ks.map(k => docPath(m.pid, k)));
    const pid = m.pid; m = load(); if(m.pid !== pid) throw fail('moved');
    ks.forEach(k => {
      const x = mk(m, k), R = docs[docPath(m.pid, k)], rv = R && R.v ? R.v : null;
      if(x.p && R && R.d[env.dev()] === x.p){
        let s = unbox(env.get(PK + k)); if(s === undefined && R.w === x.p) s = rv;
        if(s !== undefined){ setBase(x, k, s); if(rv === s){ x.u = R.u; x.d = R.d; } }      // 之後有人再改過：版本留返舊嘅，等返到主頁先合併
        else return;                             // 認唔到自己寫咗乜：留返等 absorb 處理
      }
      x.p = null; env.del(PK + k);
    });
    save(m);
  }
  /* 上傳有改過嘅。回覆 clean／ok／pull（要先攞返雲端版本） */
  async function push(opt){
    opt = opt || {};
    const m = load(), ks = Object.keys(ALL).filter(k => isDirty(m, k) && (!opt.only || opt.only(k)));
    if(!ks.length) return 'clean';
    if(ks.some(k => mk(m, k).p || mk(m, k).u === undefined)) return 'pull';
    const w = env.id(), snap = {};
    ks.forEach(k => { snap[k] = cur(k); mk(m, k).p = w; try{ env.set(PK + k, box(snap[k])); }catch(e){ env.del(PK + k); } });
    save(m);
    const writes = ks.map(k => { const x = mk(m, k); return { path: docPath(m.pid, k), v: snap[k] == null ? '' : snap[k], w, d: trimDev(Object.assign({}, x.d), env.dev(), w), u: x.u }; });
    let times;
    /* 失敗都唔可以當「一定冇寫入」：回覆跌咗嗰陣瀏覽器會自動再送，第二次先俾人拒絕，其實第一次已經寫咗。
       所以一律留住編號，下次睇雲端有冇呢個編號先知 */
    try{ times = await env.commit(writes, opt); }
    catch(e){ if(e.kind === 'conflict') return 'pull'; throw e; }
    const z = load(); if(z.pid !== m.pid) return 'ok';
    ks.forEach((k, i) => { const x = mk(z, k); if(x.p !== w) return; x.u = times[i]; x.d = writes[i].d; x.p = null; setBase(x, k, snap[k]); env.del(PK + k); });
    save(z);
    return 'ok';
  }
  function trimDev(d, dev, w){ delete d[dev]; const ks = Object.keys(d); ks.slice(0, Math.max(0, ks.length - 30)).forEach(k => { delete d[k]; }); d[dev] = w; return d; }
  /* 玩緊嗰陣用：只上傳，唔改部機。回覆 true＝要等返到主頁先合併 */
  async function upload(opt){
    let r = await push(opt);
    if(r === 'pull'){ await settle(); r = await push(opt); }
    return r === 'pull';
  }
  /* 安全嘅時候用：落載＋合併＋上傳。stop＝一有落載就停（等版面重新載入咗先上傳）；when＝仲係咪安全。回覆 true＝全部搞掂 */
  async function sync(opt){
    for(let i = 0; i < 6; i++){
      const r = await pull(opt && opt.when || true); if(r.behind) return false;
      if(opt && opt.stop && r.changed.some(k => IN_MEM[k])) return false;
      if(await push(opt) !== 'pull') return true;
    }
    throw fail('busy');
  }

  /* 換玩家：docs 要先攞好，呢度一次過換晒（冇 await） */
  const PK_LIST = Object.keys(KEYS);
  function stash(pid){                           // 仲有未上傳嘅：收埋喺部機，佢下次入嚟先補傳
    const m = load(); if(!m.pid || m.pid !== pid) return;
    if(!PK_LIST.some(k => isDirty(m, k))){ env.del(XK + m.pid); return; }
    const s = { w:{}, b:{}, p:{}, m:m.k };
    PK_LIST.forEach(k => { s.w[k] = cur(k); s.b[k] = env.get(BK + k); s.p[k] = env.get(PK + k); });
    env.set(XK + m.pid, JSON.stringify(s));
  }
  function clearPlayer(m){ PK_LIST.forEach(k => { env.del(ALL[k]); env.del(BK + k); env.del(PK + k); }); m.k = {}; }
  function wipe(){                               // 部機唔再屬於任何玩家（底稿一定要一齊清，唔係會誤當「佢刪晒啲記錄」）
    const m = load(); clearPlayer(m); m.pid = ''; save(m);
  }
  function install(pid, docs, guest){            // guest＝未登入之前喺呢部機做嘅舊記錄，加入呢位玩家
    const m = load();
    clearPlayer(m); m.pid = pid;
    const s = parse(env.get(XK + pid));
    if(isObj(s) && isObj(s.w)){
      m.k = O(s.m);
      PK_LIST.forEach(k => { put(ALL[k], s.w[k]); put(BK + k, O(s.b)[k]); put(PK + k, O(s.p)[k]); });
    }
    if(guest) PK_LIST.forEach(k => { put(ALL[k], merge(k, null, cur(k), guest[k] == null ? null : guest[k])); });
    save(m);
    const ch = absorb(m, PK_LIST, docs);
    env.del(XK + pid);
    return ch;
  }
  const playerPaths = pid => PK_LIST.map(k => docPath(pid, k));
  return { load, save, dirty, pull, push, settle, upload, sync, stash, install, wipe, playerPaths };
}

root.CLOUD_CORE = { merge, makeEngine, KEYS, SHARED, ALL, TRACK, docPath, hash, levelOf, fail, parse, normSpace, IN_MEM, ON, CFG };
})(typeof window !== 'undefined' ? window : globalThis);
