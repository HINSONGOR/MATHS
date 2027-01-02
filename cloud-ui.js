/* ═══════════════════════════════════════════════════════════════
   登入畫面＋揀人＋家長專區「👥 玩家」（同步核心喺 cloud.js）
   • 入口跟「中文冒險王國」：選擇你的冒險者 → 撳頭像 → 入 4 位登入密碼 → 入去；「＋ 新增玩家」要家長密碼
   • 三個密碼：雲端密碼（Firebase 帳號，每部機第一次由家長入一次，入咗先見到啲名）、
     登入密碼（4 位，全家共用，預設 1234）、家長密碼（4 位，全家共用）。後面兩個只係擋小朋友，真正守門嘅係雲端密碼
   • 網絡部分直接用 Firebase 嘅 REST（Authentication＋Firestore），唔使載入任何外來程式
   • app.js 只會叫 CLOUD.start / quick / paint / renderParent / pinChanged / afterReset
   ═══════════════════════════════════════════════════════════════ */
(function(root){
'use strict';
const C = root.CLOUD_CORE, doc = root.document;
if(!C || !C.ON || !doc) return;                  // 未設定：乜都唔做，網站同以前一樣
let LS, SS;
try{ LS = root.localStorage; SS = root.sessionStorage; LS.getItem('x'); SS.getItem('x'); }catch(e){ return; }

/* ───────── 1. 部機 ───────── */
const CFG = C.CFG, P = root.Storage.prototype, get0 = P.getItem, set0 = P.setItem, del0 = P.removeItem;
const get = k => get0.call(LS, k), set = (k, v) => set0.call(LS, k, String(v)), del = k => del0.call(LS, k);
const ses = { get: k => { try{ return get0.call(SS, k); }catch(e){ return null; } }, set: (k, v) => { try{ set0.call(SS, k, v); }catch(e){} }, del: k => { try{ del0.call(SS, k); }catch(e){} } };
const obj = s => { const v = C.parse(s); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; };      // 讀唔到嘅 JSON 會變空物件
const AUTH='hinson_cloud_auth', DEV='hinson_cloud_dev', OWN='hinson_cloud_owner', FAM='hinson_cloud_family', OLD='hinson_cloud_old', NEWPIN='hinson_cloud_newpin', BKD='hinson_cloud_bkday';
const IN='hinson_cloud_in', TOK='hinson_cloud_tok', QUICK='hinson_cloud_quick';      // 呢三個只喺今次開住嘅視窗
const PKEYS = Object.keys(C.KEYS);
const rid = n => { const a = new Uint32Array(n), c = 'abcdefghijkmnpqrstuvwxyz23456789'; try{ root.crypto.getRandomValues(a); }catch(e){ for(let i=0;i<n;i++) a[i] = Math.random()*4294967296; } return Array.from(a, x => c[x % c.length]).join(''); };
const devId = () => { let d = get(DEV); if(!d){ d = 'd' + rid(8); set(DEV, d); } return d; };
const $ = id => doc.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const signedIn = () => { const a = obj(get(AUTH)); return !!(a && a.r); };
const fmt = n => String(Math.round(Number(n)||0)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

let me = get(OWN) || '';                         // 呢一頁載入嗰陣，部機嘅記錄係邊個嘅（''＝未登入做嘅）
let frozen = false;                              // true＝記憶體入面嗰份已經過時，重新載入之前唔可以再寫
let closed = false;                              // true＝呢部機嘅記錄已經收起，乜都唔好再寫
let started = false, goFn = null, dirtyAt = 0, firstAt = 0, usedAt = Date.now();
/* 其他檔案寫記錄嗰陣經過呢度：記低「有嘢要上傳」；另一個視窗轉咗人就唔可以再寫，費事撈亂 */
const mayWrite = k => !closed && (get(OWN) || '') === me && !(frozen && C.IN_MEM[C.TRACK[k]]);      // 練習時間、錯題記錄等每次都係讀最新嗰份再加，冇過時問題
function touched(){ const n = Date.now(); dirtyAt = n; if(!firstAt) firstAt = n; }
P.setItem = function(k, v){
  if(this !== LS || !C.TRACK[k]) return set0.call(this, k, v);
  if(!mayWrite(k)) return;
  if(get(k) === String(v)) return;
  set0.call(this, k, v); touched();
};
P.removeItem = function(k){
  if(this !== LS || !C.TRACK[k]) return del0.call(this, k);
  if(!mayWrite(k)) return;
  del0.call(this, k); touched();
};
const clearKeys = () => PKEYS.forEach(k => del(C.KEYS[k]));
function flushTime(){ try{ _flushAppTime(); }catch(e){} }      // app.js：將使用時間寫低先
function reload(){ flushTime(); frozen = true; root.location.reload(); }
function quickReload(){ ses.set(QUICK, '1'); reload(); }

/* ───────── 2. Firebase（REST） ───────── */
const ID = (CFG.authHost || 'https://identitytoolkit.googleapis.com') + '/v1/accounts:', STS = (CFG.tokenHost || 'https://securetoken.googleapis.com') + '/v1/token';
const DOCS = `projects/${CFG.projectId}/databases/(default)/documents`, FS = (CFG.fsHost || 'https://firestore.googleapis.com') + '/v1/' + DOCS;
const KEY = '?key=' + encodeURIComponent(CFG.apiKey);
async function call(url, body, opt){
  opt = opt || {};
  const ac = root.AbortController ? new AbortController() : null, t = setTimeout(() => { if(ac) ac.abort(); }, opt.ms || 15000);
  const form = typeof body === 'string', text = form ? body : JSON.stringify(body);
  const head = { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' };
  if(opt.token) head.Authorization = 'Bearer ' + opt.token;
  try{
    const r = await root.fetch(url, { method:'POST', headers:head, body:text, signal: ac ? ac.signal : undefined, keepalive: !!opt.keepalive && text.length < 20000, cache:'no-store' });
    const j = await r.json();
    return { ok:r.ok, status:r.status, j };
  }catch(e){ throw C.fail('net'); }
  finally{ clearTimeout(t); }
}
const errMsg = j => { const e = (Array.isArray(j) ? (j[0]||{}) : (j||{})).error; return e ? { m:String(e.message||''), s:String(e.status||'') } : { m:'', s:'' }; };
let tok = obj(ses.get(TOK)), tokP = null;
function keepTok(id, refresh, secs){
  tok = { t:id, e: Date.now() + (Number(secs)||3600)*1000 }; ses.set(TOK, JSON.stringify(tok));
  set(AUTH, JSON.stringify({ r:refresh }));
}
function dropAuth(){ tok = null; ses.del(TOK); del(AUTH); }
async function token(force){
  if(!force && tok && tok.t && tok.e > Date.now() + 60000) return tok.t;
  const a = obj(get(AUTH)); if(!a || !a.r) throw C.fail('auth');
  if(!tokP) tokP = (async () => {
    const r = await call(STS + KEY, 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.r));
    if(r.ok && r.j.id_token){ keepTok(r.j.id_token, r.j.refresh_token || a.r, r.j.expires_in); return tok.t; }
    if(r.status >= 500) throw C.fail('net');
    if(r.status === 429) throw C.fail('quota');
    if(/API.?KEY|PERMISSION|blocked/i.test(errMsg(r.j).m)) throw C.fail('setup');
    dropAuth(); throw C.fail('auth');            // 改過密碼／帳號停用：要重新入密碼
  })().finally(() => { tokP = null; });
  return tokP;
}
async function signIn(pw){
  const r = await call(ID + 'signInWithPassword' + KEY, { email:CFG.email, password:pw, returnSecureToken:true });
  if(r.ok && r.j.refreshToken){ keepTok(r.j.idToken, r.j.refreshToken, r.j.expiresIn); return; }
  const m = errMsg(r.j).m;
  throw C.fail(/^(INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|MISSING_PASSWORD)/.test(m) ? 'pw' : /^TOO_MANY/.test(m) ? 'many' : r.status >= 500 ? 'net' : 'setup', m);
}
async function newPassword(oldPw, pw){
  await signIn(oldPw);
  const r = await call(ID + 'update' + KEY, { idToken: tok.t, password:pw, returnSecureToken:true });
  if(!r.ok) throw C.fail(/^WEAK/.test(errMsg(r.j).m) ? 'weak' : r.status >= 500 ? 'net' : 'setup', errMsg(r.j).m);
  if(r.j.idToken && r.j.refreshToken) keepTok(r.j.idToken, r.j.refreshToken, r.j.expiresIn); else await signIn(pw);
}
async function fs(method, body, opt){
  for(let i = 0; ; i++){
    const r = await call(FS + (opt && opt.at ? '/' + opt.at : '') + ':' + method, body, Object.assign({}, opt, { token: await token(i > 0) })), e = errMsg(r.j);
    if(r.ok && !e.s && !e.m) return r.j;
    if(r.status === 401 && i === 0) continue;
    if(r.status === 401) throw C.fail('auth');
    if(r.status === 403) throw C.fail('denied', e.m);
    if(r.status === 429 || e.s === 'RESOURCE_EXHAUSTED') throw C.fail('quota', e.m);
    if(method === 'commit' && (r.status === 409 || r.status === 404 || e.s === 'FAILED_PRECONDITION')) throw C.fail('conflict');
    throw C.fail(r.status >= 500 ? 'net' : 'setup', e.m);
  }
}
const sv = (f, k) => f && f[k] && typeof f[k].stringValue === 'string' ? f[k].stringValue : '';
async function fsRead(paths, head){
  const o = {}; paths.forEach(p => { o[p] = null; });
  const j = await fs('batchGet', Object.assign({ documents: paths.map(p => DOCS + '/' + p) }, head ? { mask:{ fieldPaths:['t'] } } : {}));
  (Array.isArray(j) ? j : []).forEach(x => {
    if(!x.found) return;
    const f = x.found.fields || {};
    o[pathOf(x.found.name)] = { u:x.found.updateTime, v:sv(f, 'v'), w:sv(f, 'w'), d:obj(sv(f, 'd')) || {}, t:Number(f.t && f.t.integerValue) || 0 };
  });
  return o;
}
async function fsCommit(ws, opt){
  const s = v => ({ stringValue:String(v) });
  const j = await fs('commit', { writes: ws.map(w => w.gone ? { delete: DOCS + '/' + w.path } : {
    update: { name: DOCS + '/' + w.path, fields: { v:s(w.v), w:s(w.w || ''), d:s(JSON.stringify(w.d || {})), t:{ integerValue:String(Date.now()) } } },
    currentDocument: w.u ? { updateTime:w.u } : { exists:false } }) }, opt);
  return (j.writeResults || []).map(r => r.updateTime || j.commitTime);
}
const pathOf = name => name.slice(name.indexOf('/documents/') + 11);
async function fsBackups(pid){                   // 一位玩家所有留底嘅位置
  const j = await fs('runQuery', { structuredQuery:{ select:{ fields:[{ fieldPath:'__name__' }] }, from:[{ collectionId:'backup' }] } }, { at:'maths/' + pid });
  return (Array.isArray(j) ? j : []).filter(x => x.document).map(x => pathOf(x.document.name));
}
const E = C.makeEngine({ get, set, del, read:fsRead, commit:fsCommit, id:() => rid(10), dev:devId, changed: ks => { if(ks.some(k => C.IN_MEM[k])) frozen = true; } });
/* 一次只可以一個喺度同步（同一部機開兩個視窗都係）。舊系統冇 navigator.locks：起碼同一頁入面逐個嚟 */
const LOCKS = root.navigator.locks && root.navigator.locks.request ? root.navigator.locks : null;
let queue = Promise.resolve();
const solo = fn => { const p = queue.then(fn); queue = p.catch(() => {}); return p; };
const locked = fn => LOCKS ? LOCKS.request('hinson_cloud', fn) : solo(fn);

/* ───────── 3. 玩家名單（maths/family） ───────── */
const AV = ['🧒','🦁','🐯','🐼','🐻','🐸','🐱','🐶','🦊','🐰','🐨','🐮','🦄','🐙','🦋','🌟','🚀','⚽','🎮','🎯','👑'];
const FP = 'maths/family', cutName = s => Array.from(String(s || '').replace(/\s+/g, ' ').trim()).slice(0, 8).join('');
function cleanFam(o){
  o = o || {};
  const seen = {}, ps = (Array.isArray(o.players) ? o.players : []).filter(p => p && /^p[a-z0-9]{4,20}$/.test(p.id) && !seen[p.id] && (seen[p.id] = 1))
    .map(p => ({ id:p.id, name:cutName(p.name) || '玩家', av: AV.includes(p.av) ? p.av : '🧒' }));
  const four = v => /^\d{4}$/.test(v) ? v : '';
  return { players:ps, pin:four(o.pin), app:four(o.app) };
}
let fam = cleanFam(obj(get(FAM))), famOk = false;
function keepFam(x){ fam = cleanFam(x); try{ set(FAM, JSON.stringify(fam)); }catch(e){} }
async function loadFam(){
  const R = (await fsRead([FP]))[FP]; keepFam(R ? obj(R.v) : null); famOk = true;
  return R;
}
/* 改名單：攞最新嗰份嚟改，撞正第二部機都改就由頭嚟過 */
async function editFam(fn){
  for(let i = 0; i < 6; i++){
    const R = await loadFam(), x = JSON.parse(JSON.stringify(fam));
    if(fn(x) === false) return;
    try{ await fsCommit([{ path:FP, v:JSON.stringify(cleanFam(x)), w:rid(10), u: R ? R.u : '' }]); keepFam(x); return; }
    catch(e){ if(e.kind !== 'conflict') throw e; }
  }
  throw C.fail('busy');
}
const player = id => fam.players.find(p => p.id === id) || null;
/* 揀完頭像要入嘅登入密碼（4 位）全家共用；未改過就同中文平台一樣係 1234 */
const appPin = () => fam.app || '1234';
/* 家長密碼（4 位）全家共用 */
function famPin(){
  const o = obj(get(OLD)), pin = s => { const g = obj(s); return g && /^\d{4}$/.test(g.pin) ? g.pin : ''; };
  return get(NEWPIN) || fam.pin || (o && o.w && pin(o.w.gs)) || pin(get(C.KEYS.gs)) || '1234';
}

/* ───────── 4. 未登入之前喺呢部機做嘅舊記錄 ───────── */
const sumDone = g => { const p = g && g.progress; return p && typeof p === 'object' ? Object.values(p).reduce((s, x) => s + (Number(x && x.done) || 0), 0) : 0; };
function digest(w){                              // 一份記錄嘅重點（俾家長認得係邊個嘅）
  const g = obj(w.gs) || {}, s = obj(w.space) || {}, l = obj(w.log) || {}, n = k => { const v = C.parse(w[k]); return Array.isArray(v) ? v.length : 0; };
  const days = Object.keys(l).filter(d => l[d] && ((l[d].sessions || []).length || l[d].appMins)).sort();
  const correct = g.progress && typeof g.progress === 'object' ? Object.values(g.progress).reduce((a, x) => a + (Number(x && x.correct) || 0), 0) : 0;
  const mk = obj(w.mistakes) || {}, ga = obj(w.gacha) || {};
  let sgN = 0; Object.values(mk.days || {}).forEach(d => Object.keys((d && d.s) || {}).forEach(k => { if(k.indexOf(':') < 0) sgN += Number(d.s[k][0]) || 0; }));
  return { xp:Number(g.xp)||0, lv:Number(g.level)||1, done:sumDone(g), correct, coins:Number(s.coins)||0, earned:Math.max(Number(s.earned)||0, Number(s.coins)||0), last:days[days.length-1] || '', sg:sgN,
           any: (Number(g.xp)||0) > 0 || (Number(g.coins)||0) > 0 || (Array.isArray(g.wrongQ) && g.wrongQ.length > 0) || Object.keys(obj(w.best) || {}).length > 0 || sumDone(g) > 0 || (Number(s.coins)||0) > 0 || (Number(s.earned)||0) > 0 || Object.keys(s.best||{}).length > 0 || n('custom') > 0 || days.length > 0 || sgN > 0 || (ga.prizes||[]).length > 0 || (ga.history||[]).length > 0 };
}
function setAside(){                             // 登入成功：舊記錄先放埋一邊，等揀返係邊個嘅
  if(get(OWN)) return;
  const w = {}; PKEYS.forEach(k => { w[k] = get(C.KEYS[k]); });
  if(digest(w).any){
    const o = obj(get(OLD));
    if(o && o.w) PKEYS.forEach(k => { w[k] = C.merge(k, null, o.w[k] == null ? null : o.w[k], w[k]); });
    set(OLD, JSON.stringify({ w, at:Date.now() }));
  }
  frozen = closed = true; clearKeys();
}
const oldRec = () => { const o = obj(get(OLD)); return o && o.w ? o : null; };
/* 上次換人換到一半（例如啱啱冇電）：嗰份唔完整，唔可以用；之前嗰位嘅記錄已經上傳咗或者收埋咗 */
if(me === '!'){ E.wipe(); del(OWN); reload(); }
{ const o = oldRec(); if(o && o.to){ if(o.to === me) del(OLD); else { delete o.to; try{ set(OLD, JSON.stringify(o)); }catch(e){} } } }

/* ───────── 5. 入去／轉人 ───────── */
function usePin(){                               // 第二部機改咗家長密碼：呢部都跟
  if(get(NEWPIN) || !fam.pin || frozen || typeof gs === 'undefined' || gs.pin === fam.pin) return;
  gs.pin = fam.pin; if(typeof saveState === 'function') saveState();
}
function fixPlayer(p){                           // 家長密碼跟全家；排行榜嘅名預設用佢個名
  const g = obj(get(C.KEYS.gs)), pin = get(NEWPIN) || fam.pin;
  if(pin && (g ? g.pin : '1234') !== pin){ set(C.KEYS.gs, JSON.stringify(Object.assign(g || {}, { pin }))); frozen = true; }
  if(get(C.KEYS.aname) == null) set(C.KEYS.aname, p.name);
}
async function enter(p, guest){
  const own = get(OWN) || '';
  const mine = own && E.load().pid === own;
  if(own === p.id && mine && !guest){            // 同上次一樣嗰位：對一對有冇第二部機做過
    try{ await locked(() => E.sync()); setState('ok'); lastPull = Date.now(); }
    catch(e){ if(e.kind === 'auth') throw e; setState(e.kind); }        // 連唔到都入得：記錄留喺部機，之後補傳
    fixPlayer(p); ses.set(IN, p.id + '|' + Date.now());
    return frozen ? quickReload() : begin();
  }
  if(mine){ try{ await locked(() => E.sync()); }catch(e){ if(e.kind === 'auth') throw e; } }      // 先幫上一位補傳
  const docs = await fsRead(E.playerPaths(p.id));
  if(guest){                                     // 舊記錄原封不動留底一份，萬一要查返
    try{ let v = JSON.stringify(guest); if(v.length > 300000) v = JSON.stringify(Object.assign({}, guest, { seen:null })); await fsCommit([{ path:`maths/${p.id}/backup/old-${devId()}-${Date.now()}`, v, u:'' }]); }catch(e){ if(e.kind === 'auth' || e.kind === 'denied') throw e; }
  }
  await locked(() => {                           // 由呢度開始冇 await：一次過換晒
    const now = get(OWN);
    if(now && E.load().pid === now) E.stash(now);
    frozen = true;
    if(guest){ const o = oldRec(); o.to = p.id; set(OLD, JSON.stringify(o)); }
    set(OWN, '!');
    try{
      E.install(p.id, docs, guest);
      if(guest){ const g = obj(guest.gs); if(g && /^\d{4}$/.test(g.pin) && g.pin !== '1234' && (!fam.pin || fam.pin === '1234')) set(NEWPIN, g.pin); }
      fixPlayer(p); set(OWN, p.id);
      if(guest) del(OLD);
    }catch(e){ E.wipe(); del(OWN); throw C.fail('full'); }
  });
  ses.set(IN, p.id + '|' + Date.now()); quickReload();
}
const AWAY = 30*60*1000;                         // 離開超過 30 分鐘就要再揀人（費事第二個小朋友用錯）
let seenAt = Date.now(), markAt = 0;
function mark(t){ markAt = t; ses.set(IN, (me || 'guest') + '|' + t); }
function awake(){                                // 每次醒返／返嚟都睇下離開咗幾耐；玩到一半就唔打斷
  const t = Date.now(), away = t - seenAt; seenAt = t;
  if(away > AWAY && started && me && signedIn() && idle()){ leave(); return true; }
  if(started && t - markAt > 30000) mark(t);
  return false;
}
function begin(){                                // 入主頁（app.js 俾嘅 go）
  started = true;
  mark(Date.now()); seenAt = markAt;
  try{ if(typeof _appOpenTs !== 'undefined' && !doc.hidden) _appOpenTs = Date.now(); }catch(e){}     // 揀人嗰陣唔計練習時間
  goFn(); if(me) usePin(); paint();
}
function start(go){                              // 開場動畫完咗，app.js 就會叫
  goFn = go;
  if(frozen) return;
  const [was, at] = String(ses.get(IN) || '').split('|');
  if(!(Date.now() - at < AWAY)) ses.del(IN);
  else if(me ? was === me && (player(me) || !signedIn()) : was === 'guest' && !signedIn()) return begin();     // 網站更新／重新整理：唔使再揀
  signedIn() ? showPick() : showLogin();
}

/* ───────── 6. 背後同步 ───────── */
let state = 'ok', staleAt = 0, lastPull = 0, behind = false, running = false, retryAt = 0, fails = 0;
const big = {};
function setState(s){ state = s; paintLine(); }
/* 喺主頁又冇開視窗＝安全，可以換新記錄；玩緊就一定唔郁 */
const idle = () => { const h = $('screen-dashboard'); return !!h && h.classList.contains('active') && !doc.querySelector('.overlay:not(.hidden)'); };
async function run(fn){
  if(running) return; running = true;
  try{
    if(await (LOCKS ? LOCKS.request('hinson_cloud', { ifAvailable:true }, l => l ? fn().then(() => 1) : 0) : solo(fn).then(() => 1))){ fails = 0; retryAt = 0; setState('ok'); }
  }catch(e){
    if(e.kind !== 'moved'){ fails++; retryAt = Date.now() + Math.min(60000, 2000 * Math.pow(2, fails)); setState(e.kind || 'net'); }
  }finally{ running = false; }
}
const upload = opt => run(async () => {
  const t = Date.now(), calm = idle(), all = !!(opt && opt.all);
  dirtyAt = firstAt = 0;
  try{
    behind = await E.upload({ keepalive: all, only: k => { const n = (get(C.ALL[k]) || '').length; if(all || calm || n < 30000 || t - (big[k]||0) > 30000){ if(n >= 30000) big[k] = t; return true; } return false; } });
  }catch(e){ touched(); throw e; }
  if(!behind && E.dirty().length) touched();     // 大份嗰啲遲少少先傳
});
const refresh = when => run(async () => {
  lastPull = Date.now(); dirtyAt = firstAt = 0;
  try{
    if(get(NEWPIN)){ const v = get(NEWPIN); await editFam(x => { if(x.pin === v) return false; x.pin = v; }); if(get(NEWPIN) === v) del(NEWPIN); }
    else await loadFam();
    if(!fam.players.length) throw C.fail('setup');        // 成份名單唔見咗：唔好亂郁部機嘅記錄
    if(!player(me)) return gone();
    usePin();
    behind = !(await E.sync({ stop:true, when: when || idle }));
    if(frozen) return quickReload();             // 有新記錄落咗嚟：即刻重新載入，唔好等佢撳咗入去玩先
  }catch(e){ touched(); throw e; }
  if(!behind) backup().catch(() => {});
});
function gone(){                                 // 第二部機刪咗呢位玩家
  const w = {}; PKEYS.forEach(k => { w[k] = get(C.KEYS[k]); });
  frozen = true; E.wipe(); del(OWN); ses.del(IN);
  try{ set('hinson_cloud_gone', JSON.stringify({ id:me, at:Date.now(), w })); }catch(e){}      // 留底一份，萬一刪錯
  reload();
}
function tick(){
  if(!started) return;
  if((get(OWN) || '') !== me) return reload();   // 另一個視窗轉咗人
  if(!doc.hidden && awake()) return;
  if(!me || !signedIn() || doc.hidden || running) return;
  const t = Date.now();
  const calm = idle();
  if(frozen){ if(calm && t - staleAt > 4000) quickReload(); return; }
  if(t < retryAt) return;
  if(calm && (behind || t - lastPull > (t - usedAt < 300000 ? 120000 : 1800000))) return void refresh();      // 冇人用就半個鐘先睇一次，慳返免費額
  if(!behind && dirtyAt && (calm ? t - dirtyAt > 2000 || t - firstAt > 8000 : t - firstAt > 20000)) upload();      // 玩緊每 20 秒傳一次，返到主頁即刻傳
}
setInterval(tick, 1000);
doc.addEventListener('visibilitychange', () => {
  if(doc.hidden){ if(started && me && signedIn() && !frozen && dirtyAt && !behind) upload({ all:true }); return; }
  lastPull = 0; retryAt = 0;
  if(started && (get(OWN) || '') !== me) reload(); else awake();
});
root.addEventListener('online', () => { retryAt = 0; });
root.addEventListener('storage', e => {          // 同一部機另一個視窗寫咗新記錄：呢個視窗停喺主頁就重新載入，唔好用舊數蓋過佢
  if(started && e.storageArea === LS && e.key && C.IN_MEM[C.TRACK[e.key]] && idle()){ frozen = true; staleAt = Date.now(); }
});
/* 記錄過時嗰陣撳任何嘢：先重新載入（半秒），費事佢玩咗一輪先發現寫唔入 */
doc.addEventListener('click', e => {
  usedAt = Date.now();
  if(frozen && started){ e.stopPropagation(); e.preventDefault(); quickReload(); }
}, true);

/* 每日第一次入嚟留底一份（星期日至六，最多 7 日），唔小心清咗可以還原 */
const dayStr = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bkPath = (pid, n) => `maths/${pid}/backup/day${n}`;
async function backup(){
  const now = new Date(), day = dayStr(now), tag = me + '|' + day; if(get(BKD) === tag) return;
  const w = {}; PKEYS.forEach(k => { if(k !== 'seen') w[k] = get(C.KEYS[k]); });
  if(!digest(w).any) return;
  const path = bkPath(me, now.getDay()), R = (await fsRead([path], true))[path];
  if(!R || dayStr(new Date(R.t)) !== day){ try{ await fsCommit([{ path, v:JSON.stringify({ day, w }), u: R ? R.u : '' }]); }catch(e){ if(e.kind !== 'conflict') throw e; } }
  set(BKD, tag);
}

/* ───────── 7. 畫面 ───────── */
const WHY = { net:'連唔到網絡，請再試一次。', pw:'密碼錯誤，請重試。', many:'試得太多次，請等幾分鐘再試。', auth:'要重新入一次雲端密碼。', denied:'Firebase 嘅保安規則未設定好。', setup:'Firebase 未設定好。', quota:'今日雲端用量已滿，聽日會自動補傳。', full:'部機儲存空間唔夠。', weak:'密碼太短，最少要 6 個字。', busy:'第二部機啱啱改緊，請再試一次。', moved:'另一個視窗轉咗玩家，請重新整理。' };
const why = e => WHY[e && e.kind] || (/quota/i.test(e && e.name || '') ? WHY.full : '出錯：' + (e && e.message || e));
const bg = '<div class="ocean-bg-load"><div class="light-ray lr1"></div><div class="light-ray lr2"></div><div class="light-ray lr3"></div></div>';
let busy = '', addId = '', editId = '', pinOkAt = 0, pinThen = null, askThen = null;
function mount(){
  if($('screen-cloud-pick')) return;
  const h = doc.createElement('div'); h.id = 'cloud-root';
  h.innerHTML = `
  <div id="screen-cloud-login" class="screen entry">${bg}
    <form class="entry-in" id="cl-form" autocomplete="on">
      <div class="entry-ic">🌊</div>
      <h1 class="game-main-title">數學深海王國</h1>
      <p class="entry-sub" id="cl-sub"></p>
      <input id="cl-pw" class="entry-pw" type="password" maxlength="40" autocomplete="current-password" placeholder="● ● ● ● ● ●" aria-label="雲端密碼">
      <button type="submit" class="big-btn green-btn entry-btn" id="cl-go">進入 →</button>
      <p class="entry-err" id="cl-err" role="alert"></p>
      <button type="button" class="entry-link" id="cl-skip"></button>
    </form>
  </div>
  <div id="screen-cloud-pick" class="screen entry">${bg}
    <div class="entry-in">
      <div class="entry-ic">🌊</div>
      <h1 class="game-main-title">數學深海王國</h1>
      <p class="entry-sub">選擇你的冒險者</p>
      <div id="cp-old" class="entry-old hidden"></div>
      <div id="cp-grid" class="player-grid"></div>
      <p class="entry-err" id="cp-err" role="alert"></p>
    </div>
  </div>
  <div id="screen-cloud-gate" class="screen entry">${bg}
    <form class="entry-in" id="cg-form" autocomplete="off">
      <div class="entry-ic">🌊</div>
      <h1 class="game-main-title">數學深海王國</h1>
      <p class="entry-sub" id="cg-sub"></p>
      <input id="cg-in" class="entry-pw four" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="● ● ● ●" aria-label="登入密碼（4 位數字）">
      <button type="submit" class="big-btn green-btn entry-btn four" id="cg-go">進入 →</button>
      <p class="entry-err" id="cg-err" role="alert"></p>
      <button type="button" class="entry-link" id="cg-back">← 返回選擇</button>
      <button type="button" class="entry-link low" id="cg-forgot">唔記得密碼（家長用）</button>
    </form>
  </div>
  <div class="overlay hidden" id="modal-cloud-pin"><form class="modal-box" id="cpin-form">
    <button type="button" class="modal-x" data-close="modal-cloud-pin">✕</button>
    <h2 class="modal-title" id="cpin-title"></h2><p class="modal-hint" id="cpin-hint">請先輸入家長密碼</p>
    <input id="cpin-in" class="pin-box" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="● ● ● ●" aria-label="家長密碼">
    <button type="submit" class="big-btn green-btn">確認</button>
  </form></div>
  <div class="overlay hidden" id="modal-cloud-edit"><form class="modal-box" id="ce-form">
    <button type="button" class="modal-x" data-close="modal-cloud-edit">✕</button>
    <h2 class="modal-title" id="ce-title"></h2><p class="modal-hint">選圖案，輸入名稱</p>
    <div class="ce-row"><span id="ce-av" class="ce-av"></span><input id="ce-name" class="set-input" type="text" maxlength="16" autocomplete="off" placeholder="玩家名稱（最多 8 個字）" aria-label="玩家名稱"></div>
    <div id="ce-grid" class="ce-grid"></div>
    <p class="entry-err" id="ce-err" role="alert"></p>
    <button type="submit" class="big-btn green-btn" id="ce-go"></button>
  </form></div>
  <div class="overlay hidden" id="modal-cloud-ask"><div class="modal-box">
    <h2 class="modal-title" id="ca-title"></h2><p class="confirm-txt" id="ca-txt"></p>
    <button type="button" class="big-btn green-btn" id="ca-yes"></button>
    <button type="button" class="big-btn grey-btn mt8" id="ca-no"></button>
    <button type="button" class="entry-link" id="ca-back">← 返回</button>
  </div></div>
  <div class="overlay hidden" id="modal-cloud-pw"><form class="modal-box" id="cw-form" autocomplete="off">
    <button type="button" class="modal-x" data-close="modal-cloud-pw">✕</button>
    <h2 class="modal-title">☁️ 更改雲端密碼</h2><p class="modal-hint">改完之後，其他裝置要用新密碼再登入一次</p>
    <input id="cw-old" class="set-input cw-in" type="password" maxlength="40" autocomplete="current-password" placeholder="而家嘅密碼" aria-label="而家嘅密碼">
    <input id="cw-new" class="set-input cw-in" type="password" maxlength="40" autocomplete="new-password" placeholder="新密碼（最少 6 個字）" aria-label="新密碼">
    <input id="cw-two" class="set-input cw-in" type="password" maxlength="40" autocomplete="new-password" placeholder="再輸入一次新密碼" aria-label="再輸入一次新密碼">
    <p class="entry-err" id="cw-err" role="alert"></p>
    <button type="submit" class="big-btn green-btn" id="cw-go">✓ 儲存</button>
  </form></div>
  <div class="overlay hidden" id="modal-cloud-app"><form class="modal-box" id="ap-form" autocomplete="off">
    <button type="button" class="modal-x" data-close="modal-cloud-app">✕</button>
    <h2 class="modal-title">🔒 更改登入密碼</h2><p class="modal-hint">揀完頭像要入嘅 4 位數字，全家共用</p>
    <input id="ap-new" class="pin-box" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="● ● ● ●" aria-label="新登入密碼（4 位數字）">
    <p class="modal-hint">再輸入一次</p>
    <input id="ap-two" class="pin-box" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="● ● ● ●" aria-label="再輸入一次新登入密碼">
    <p class="entry-err" id="ap-err" role="alert"></p>
    <button type="submit" class="big-btn green-btn" id="ap-go">✓ 儲存</button>
  </form></div>`;
  doc.body.appendChild(h);
  h.addEventListener('click', e => { const b = e.target.closest('[data-close]'); if(b) hide(b.dataset.close); });
  $('cl-form').addEventListener('submit', e => { e.preventDefault(); doLogin(); });
  $('cl-skip').addEventListener('click', () => { if(frozen) return quickReload(); begin(); });
  $('cp-grid').addEventListener('click', e => { const b = e.target.closest('[data-pid],[data-add]'); if(!b || busy) return; b.dataset.add ? askPin('➕ 新增玩家', () => openEdit('')) : gate(b.dataset.pid); });
  $('cg-form').addEventListener('submit', e => { e.preventDefault(); passGate(); });
  $('cg-in').addEventListener('input', () => { $('cg-err').textContent = ''; });
  $('cg-back').addEventListener('click', () => showPick());
  $('cg-forgot').addEventListener('click', () => { pinOkAt = 0; askPin('🔒 更改登入密碼', openApp); });
  $('ap-form').addEventListener('submit', e => { e.preventDefault(); saveApp(); });
  $('cp-old').addEventListener('click', e => { if(e.target.closest('[data-drop]')) dropOld(); });
  $('cpin-form').addEventListener('submit', e => { e.preventDefault(); checkPin(); });
  $('ce-form').addEventListener('submit', e => { e.preventDefault(); saveEdit(); });
  $('ce-av').addEventListener('click', () => $('ce-grid').classList.toggle('hidden'));
  $('ce-grid').addEventListener('click', e => { const b = e.target.closest('[data-av]'); if(b){ $('ce-av').textContent = b.dataset.av; $('ce-grid').classList.add('hidden'); } });
  ['yes','no','back'].forEach(x => $('ca-' + x).addEventListener('click', () => { hide('modal-cloud-ask'); const f = askThen; askThen = null; if(f) f(x); }));
  $('cw-form').addEventListener('submit', e => { e.preventDefault(); savePw(); });
}
const show = id => $(id).classList.remove('hidden'), hide = id => $(id).classList.add('hidden');
const screen = id => root.showScreen(id);

/* 7a. 第一次用呢部機：入密碼 */
function showLogin(msg){
  mount();
  const p = me && player(me);
  $('cl-sub').textContent = p ? `${p.av} ${p.name}：請家長再輸入一次雲端密碼` : '呢部機第一次用，請家長輸入雲端密碼';
  $('cl-skip').textContent = me ? '唔登入住，繼續玩（記錄留喺呢部機，登入後先上傳）' : '唔登入住，淨係喺呢部機玩';
  $('cl-err').textContent = msg || ''; $('cl-pw').value = '';
  screen('screen-cloud-login');
}
async function doLogin(){
  const pw = $('cl-pw').value.trim(), b = $('cl-go'); if(!pw || b.disabled) return;
  b.disabled = true; b.textContent = '登入中…'; $('cl-err').textContent = '';
  try{ await signIn(pw); await loadFam(); setAside(); $('cl-pw').value = ''; showPick(); }
  catch(e){ if(e.kind !== 'pw' && e.kind !== 'many') dropAuth(); $('cl-err').textContent = why(e); $('cl-pw').value = ''; }
  finally{ b.disabled = false; b.textContent = '進入 →'; }
}

/* 7b. 選擇你的冒險者 */
function showPick(msg){
  mount(); busy = ''; drawPick(); $('cp-err').textContent = msg || '';
  screen('screen-cloud-pick');
  loadFam().then(() => { if(!busy) drawPick(); }, e => { if(e.kind === 'auth') return showLogin(why(e)); if(!busy) $('cp-err').textContent = fam.players.length ? '' : why(e); });
}
function drawPick(){
  const o = oldRec(), box = $('cp-old');
  box.classList.toggle('hidden', !o);
  if(o){ const d = digest(o.w); box.innerHTML = `<b>呢部機有一份舊記錄</b><br>💎 ${fmt(d.xp)} XP · 🪙 ${fmt(d.coins)} · 答過 ${fmt(d.done + d.sg)} 題${d.last ? ` · 最後練習 ${esc(d.last)}` : ''}<br>${fam.players.length ? '係邊個嘅？撳佢個頭像加返俾佢。' : '先撳「新增玩家」，之後撳佢個頭像，就可以加返俾佢。'} <button type="button" class="entry-link in" data-drop="1">唔要呢份</button>`; }
  $('cp-grid').innerHTML = (fam.players.length || famOk ? '' : '<p class="player-none">載入中…</p>') + (fam.players.length || !famOk ? '' : '<p class="player-none">未有玩家，撳「新增玩家」開始</p>')
    + fam.players.map(p => `<button type="button" class="player-btn${busy === p.id ? ' busy' : ''}" data-pid="${esc(p.id)}"${busy ? ' disabled' : ''}><span class="player-btn-avatar">${p.av}</span><span class="player-btn-name">${busy === p.id ? '載入中…' : esc(p.name)}</span></button>`).join('')
    + `<button type="button" class="player-btn player-add-btn" data-add="1"${busy ? ' disabled' : ''}><span class="player-btn-avatar plus">＋</span><span class="player-btn-name">新增玩家</span></button>`;
}
function ask(title, html, yes, no){ $('ca-title').textContent = title; $('ca-txt').innerHTML = html; $('ca-yes').textContent = yes; $('ca-no').textContent = no; show('modal-cloud-ask'); return new Promise(r => { askThen = r; }); }
/* 揀完頭像：入 4 位登入密碼（版面、字眼同中文平台一樣） */
let gateId = '';
function gate(id){
  const p = player(id); if(!p || busy) return;
  gateId = id; $('cg-sub').textContent = `歡迎，${p.av} ${p.name}！請輸入密碼`; $('cg-in').value = ''; $('cg-err').textContent = '';
  screen('screen-cloud-gate'); $('cg-in').focus();         // 要即刻 focus，iPad 先會彈個鍵盤出嚟
}
const atGate = id => gateId === id && $('screen-cloud-gate').classList.contains('active');
async function passGate(){
  const box = $('cg-in'), v = box.value.trim(), b = $('cg-go'), id = gateId; if(b.disabled) return;
  if(v !== appPin() && /^\d{4}$/.test(v)){       // 可能第二部機啱啱改過：攞最新嗰個再對一次
    b.disabled = true;
    try{ await loadFam(); }catch(e){ if(e.kind === 'auth' && atGate(id)){ b.disabled = false; return showLogin(why(e)); } }
    b.disabled = false; if(!atGate(id)) return;
  }
  if(v !== appPin()){
    box.value = ''; box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
    $('cg-err').textContent = '密碼錯誤，請再試'; box.focus(); return;
  }
  box.value = ''; box.blur(); drawPick(); $('cp-err').textContent = ''; screen('screen-cloud-pick'); choose(id);
}
function openApp(){
  ['ap-new','ap-two'].forEach(i => { $(i).value = ''; }); $('ap-err').textContent = '';
  show('modal-cloud-app'); setTimeout(() => $('ap-new').focus(), 80);
}
async function saveApp(){
  const v = $('ap-new').value.trim(), b = $('ap-go'), bad = t => { $('ap-err').textContent = t; };
  if(!/^\d{4}$/.test(v)) return bad('請輸入 4 位數字');
  if(v !== $('ap-two').value.trim()) return bad('兩次輸入嘅密碼唔同');
  if(b.disabled) return; b.disabled = true; bad('');
  try{
    await editFam(x => { if(x.app === v) return false; x.app = v; });
    hide('modal-cloud-app');
    if($('screen-cloud-gate').classList.contains('active')){ $('cg-err').textContent = ''; $('cg-sub').textContent = '登入密碼已更改，請輸入新密碼'; $('cg-in').value = ''; $('cg-in').focus(); }
    else renderParent('登入密碼已更改，所有裝置一齊生效。');
  }catch(e){ bad(why(e)); }
  finally{ b.disabled = false; }
}
async function choose(id){
  const p = player(id); if(!p || busy) return;
  let guest = null; const o = oldRec();
  if(o){
    const d = digest(o.w), a = await ask('呢部機有一份舊記錄', `💎 ${fmt(d.xp)} XP · 🪙 ${fmt(d.coins)} · 答過 ${fmt(d.done + d.sg)} 題<br>係咪「${p.av} ${esc(p.name)}」嘅？`, '係，加入佢嘅記錄', '唔係，直接入去');
    if(a === 'back') return;
    if(a === 'yes') guest = o.w;
  }
  busy = id; $('cp-err').textContent = ''; drawPick();
  try{ await enter(p, guest); }
  catch(e){ busy = ''; if(e.kind === 'auth') return showLogin(why(e)); drawPick(); $('cp-err').textContent = e.kind === 'net' ? '連唔到網絡，暫時轉唔到玩家，請再試。' : why(e); }
}
function dropOld(){
  askPin('刪除舊記錄', async () => {
    const d = digest((oldRec() || { w:{} }).w), a = await ask('確定唔要呢份舊記錄？', `💎 ${fmt(d.xp)} XP · 🪙 ${fmt(d.coins)} · 答過 ${fmt(d.done + d.sg)} 題<br>刪除咗就搵唔返。`, '留返住', '刪除');
    if(a === 'no'){ del(OLD); drawPick(); }
  });
}

/* 7c. 家長密碼、新增／更改玩家 */
function askPin(title, then){
  if(Date.now() - pinOkAt < 5*60*1000) return then();
  pinThen = then; $('cpin-title').textContent = title; $('cpin-hint').textContent = '請先輸入家長密碼'; $('cpin-in').value = '';
  show('modal-cloud-pin'); setTimeout(() => $('cpin-in').focus(), 80);
}
function checkPin(){
  if($('cpin-in').value.trim() !== famPin()){ $('cpin-in').value = ''; $('cpin-hint').textContent = '密碼錯誤，請再試'; return; }
  pinOkAt = Date.now(); hide('modal-cloud-pin'); const f = pinThen; pinThen = null; if(f) f();
}
function openEdit(id){
  const p = id && player(id);
  editId = id || ''; addId = 'p' + rid(8);       // 新玩家個編號開視窗嗰陣就定咗：斷線再撳都唔會加咗兩個
  $('ce-title').textContent = p ? '✏️ 更改玩家' : '➕ 新增玩家'; $('ce-go').textContent = p ? '✓ 儲存' : '新增';
  $('ce-av').textContent = p ? p.av : '🧒'; $('ce-name').value = p ? p.name : ''; $('ce-err').textContent = '';
  $('ce-grid').innerHTML = AV.map(a => `<button type="button" data-av="${a}">${a}</button>`).join('');
  $('ce-grid').classList.toggle('hidden', !!p);
  show('modal-cloud-edit'); setTimeout(() => $('ce-name').focus(), 80);
}
async function saveEdit(){
  const name = cutName($('ce-name').value), av = $('ce-av').textContent, b = $('ce-go'), id = editId || addId;
  if(!name){ $('ce-err').textContent = '請輸入玩家名稱'; return; }
  if(fam.players.some(p => p.id !== id && p.name === name)){ $('ce-err').textContent = '已經有人用緊呢個名'; return; }
  if(b.disabled) return; b.disabled = true; $('ce-err').textContent = '';
  try{
    const pin = famPin();
    await editFam(x => {
      const p = x.players.find(q => q.id === id);
      if(p){ p.name = name; p.av = av; } else if(!editId){ if(x.players.length >= 20) throw new Error('最多 20 位玩家'); x.players.push({ id, name, av }); } else return false;
      if(!x.pin) x.pin = pin;                    // 第一次：家長密碼跟呢部機而家嗰個
    });
    hide('modal-cloud-edit');
    if(id === me && !frozen && typeof gs !== 'undefined' && gs.name){ gs.name = ''; if(typeof saveState === 'function') saveState(); }
    if($('screen-cloud-pick').classList.contains('active')) drawPick(); else { paint(); renderParent(); }
  }catch(e){ $('ce-err').textContent = why(e); }
  finally{ b.disabled = false; }
}

/* 7d. 主頁：頭像、名、轉玩家 */
const LINE = { ok:'☁️ 已上傳', net:'☁️ 等緊網絡，記錄喺呢部機', auth:'☁️ 要重新登入', denied:'☁️ 未設定好', setup:'☁️ 未設定好', quota:'☁️ 聽日補傳', busy:'☁️ 等陣再傳' };
function paintLine(){
  const el = $('cloud-line'); if(!el) return;
  el.classList.remove('hidden');
  const on = signedIn();
  el.innerHTML = `<button type="button" id="cloud-switch">${on ? '🔄 轉玩家' : '🔑 登入'}</button><span id="cloud-state">${on ? (LINE[state] || '☁️ 等陣再傳') : '☁️ 未登入，記錄淨係喺呢部機'}</span>`;
  $('cloud-switch').onclick = () => { if(!idle()) return; if(!signedIn()){ flushTime(); started = false; return showLogin(); } leave(); };
}
function paint(){                                // app.js 嘅 updateUI() 每次都會叫
  if(!started) return;
  const p = me && player(me), a = $('player-avatar'), n = $('player-name-display');
  if(a) a.textContent = p ? p.av : '🤿';
  if(n && p && typeof gs !== 'undefined') n.textContent = gs.name || p.name;
  const c = $('clear-txt');
  if(c && p) c.innerHTML = `確定要清除「${p.av} ${esc(p.name)}」嘅所有學習記錄嗎？<br>iPad、電腦、手機都會一齊清除，無法撤銷！`;
  paintLine();
}
function leave(){                                // 轉玩家：先停咗背後同步，返去揀人畫面
  flushTime();
  if(dirtyAt && !behind && !frozen) upload({ all:true });
  try{ if(typeof _appOpenTs !== 'undefined') _appOpenTs = 0; }catch(e){}        // 揀人嗰陣唔計練習時間
  started = false; ses.del(IN); showPick();
}

/* 7e. 家長專區「👥 玩家」 */
let sums = {}, sumAt = 0;
async function loadSums(){
  const ks = ['gs','space','log','mistakes'], ps = fam.players.filter(p => p.id !== me), docs = ps.length ? await fsRead([].concat(...ps.map(p => ks.map(k => C.docPath(p.id, k))))) : {};
  sums = {}; ps.forEach(p => { const w = {}; ks.forEach(k => { const R = docs[C.docPath(p.id, k)]; w[k] = R && R.v ? R.v : null; }); sums[p.id] = digest(w); });
  sumAt = Date.now();
}
function renderParent(msg){
  const el = $('parent-cloud-body'); if(!el) return;
  mount();                                       // 啱啱換完人會直接入主頁，啲視窗可能未整
  if(!signedIn()){ el.innerHTML = '<div class="act-section">☁️ 呢部機未登入，記錄淨係喺呢部機度。返主頁撳「🔑 登入」就可以放上雲端。</div>'; return; }
  const mine = {}; PKEYS.forEach(k => { mine[k] = get(C.KEYS[k]); });
  const info = p => {
    const d = p.id === me ? digest(mine) : sums[p.id];
    return !d ? '載入中…' : !d.any ? '未開始練習' : `Lv.${d.lv} · 💎 ${fmt(d.xp)} · 🪙 ${fmt(d.coins)}<br>答過 ${fmt(d.done)} 題${d.done ? `（啱 ${Math.round(d.correct/d.done*100)}%）` : ''} · 太空 ${fmt(d.sg)} 題${d.last ? ` · 最後練習 ${esc(d.last)}` : ''}`;
  };
  const row = p => `<div class="pl-row"><span class="pl-av">${p.av}</span><div class="pl-info"><div class="pl-name">${esc(p.name)}${p.id === me ? '<em>而家呢位</em>' : ''}</div><div class="pl-sum" data-sum="${p.id}">${info(p)}</div></div>
      <div class="pl-act"><button type="button" class="eb-btn" data-edit="${p.id}">更改</button>${p.id === me ? '' : `<button type="button" class="eb-btn pl-del" data-del="${p.id}">刪除</button>`}</div></div>`;
  el.innerHTML = `
    <div class="act-section"><div class="pl-hd"><span>👥 玩家（${fam.players.length}）</span><button type="button" class="eb-btn green-eb" data-new="1">＋ 新增玩家</button></div>
      ${fam.players.map(row).join('')}<div class="pl-btns pl-top"><button type="button" class="eb-btn" data-app="1">🔒 更改登入密碼</button></div>
      <p class="pl-note">登入密碼係揀完頭像要入嘅 4 位數字，全家共用${fam.app ? '' : '，而家係預設嘅 1234'}。<br>想睇其他玩家嘅完整報告同錯題，返主頁撳「🔄 轉玩家」揀佢就得。</p></div>
    <div class="act-section pl-sec"><div class="pl-hd"><span>☁️ 雲端記錄</span><span class="pl-state">${LINE[state] || ''}</span></div>
      <div class="pl-btns"><button type="button" class="eb-btn" data-sync="1">即刻同步</button><button type="button" class="eb-btn" data-bk="1">還原每日留底</button><button type="button" class="eb-btn" data-pw="1">更改雲端密碼</button><button type="button" class="eb-btn" data-out="1">登出呢部機</button></div>
      <div id="pl-bk"></div><p class="pl-note" id="pl-msg">${esc(msg || '')}</p></div>`;
  el.onclick = e => {
    const b = e.target.closest('button'); if(!b) return; const d = b.dataset;
    if(d.new) openEdit(''); else if(d.edit) openEdit(d.edit); else if(d.del) delPlayer(d.del);
    else if(d.app) openApp();
    else if(d.sync) syncNow(); else if(d.bk) listBackups(); else if(d.restore) restore(+d.restore);
    else if(d.pw){ ['cw-old','cw-new','cw-two'].forEach(i => { $(i).value = ''; }); $('cw-err').textContent = ''; show('modal-cloud-pw'); }
    else if(d.out) signOut();
  };
  if(Date.now() - sumAt > 30000){ sumAt = Date.now(); loadSums().then(() => fam.players.forEach(p => { const x = el.querySelector(`[data-sum="${p.id}"]`); if(x) x.innerHTML = info(p); }), () => { sumAt = 0; }); }
}
const say = t => { const m = $('pl-msg'); if(m) m.textContent = t; };
async function syncNow(){
  say('同步緊…');
  for(let i = 0; running && i < 60; i++) await new Promise(r => setTimeout(r, 250));
  await refresh(() => $('screen-parent').classList.contains('active'));
  if(frozen) return;
  sumAt = 0; renderParent(state === 'ok' ? '已經同步好。' : why({ kind:state }));
}
async function delPlayer(id){
  const p = player(id); if(!p || id === me) return;
  const a = await ask('刪除玩家', `確定刪除「${p.av} ${esc(p.name)}」？<br>佢喺所有裝置嘅記錄都會永久刪除！`, '留返住', '永久刪除');
  if(a !== 'no') return;
  try{
    await fsCommit(E.playerPaths(id).concat(await fsBackups(id)).map(path => ({ path, gone:true })));
    await editFam(x => { x.players = x.players.filter(q => q.id !== id); });
    del('hinson_cloud_x_' + id); renderParent(`已刪除「${p.name}」。`);
  }catch(e){ renderParent(why(e)); }
}
async function savePw(){
  const o = $('cw-old').value.trim(), n = $('cw-new').value.trim(), b = $('cw-go'), bad = t => { $('cw-err').textContent = t; };
  if(!o || !n) return bad('請填寫所有欄位');
  if(n.length < 6) return bad('新密碼最少要 6 個字');
  if(n !== $('cw-two').value.trim()) return bad('兩次輸入嘅新密碼唔同');
  if(b.disabled) return; b.disabled = true; bad('');
  try{ await newPassword(o, n); hide('modal-cloud-pw'); renderParent('雲端密碼已更改。'); }
  catch(e){ bad(e.kind === 'pw' ? '而家嘅密碼唔啱' : why(e)); }
  finally{ b.disabled = false; }
}
let bks = {};
async function listBackups(){
  const box = $('pl-bk'); box.innerHTML = '<p class="pl-note">載入緊…</p>';
  try{
    const paths = [0,1,2,3,4,5,6].map(n => bkPath(me, n)), docs = await fsRead(paths); bks = {};
    const rows = paths.map((p, n) => { const o = docs[p] && obj(docs[p].v); return o && o.w ? { n, day:String(o.day || ''), w:o.w } : null; }).filter(Boolean).sort((a, b) => a.day < b.day ? 1 : -1);
    rows.forEach(r => { bks[r.n] = r; });
    box.innerHTML = rows.length ? rows.map(r => { const d = digest(r.w); return `<div class="pl-row"><div class="pl-info"><div class="pl-name">${esc(r.day)} 開始練習之前</div><div class="pl-sum">💎 ${fmt(d.xp)} · 🪙 ${fmt(d.coins)} · 答過 ${fmt(d.done)} 題</div></div><div class="pl-act"><button type="button" class="eb-btn" data-restore="${r.n}">還原</button></div></div>`; }).join('') : '<p class="pl-note">暫時未有留底。每日第一次入嚟會自動留一份，最多 7 日。</p>';
  }catch(e){ box.innerHTML = ''; say(why(e)); }
}
async function restore(n){
  const r = bks[n]; if(!r) return;
  const a = await ask('還原記錄', `將記錄還原到 ${esc(r.day)} 開始練習之前？<br>之後做嘅題目同金幣會冇晒。`, '唔還原', '還原');
  if(a !== 'no' || frozen || (get(OWN) || '') !== me) return;
  const ks = PKEYS.filter(k => k !== 'seen'), old = ks.map(k => get(C.KEYS[k])), put = vs => { ks.forEach(k => del(C.KEYS[k])); ks.forEach((k, i) => { if(vs[i] != null) set(C.KEYS[k], vs[i]); }); };
  try{ put(ks.map(k => r.w[k])); }catch(e){ put(old); return say(why(e)); }
  touched(); quickReload();
}
async function signOut(){
  const a = await ask('登出呢部機', '記錄會留喺雲端，下次登入就見返。<br>呢部機之後要再入雲端密碼先見到玩家。', '唔登出', '登出');
  if(a !== 'no') return;
  say('上傳緊…');
  try{ await locked(() => E.sync()); }catch(e){}
  if(E.dirty().length){ say('仲有記錄未上傳，要有網絡先可以登出。'); if(frozen) quickReload(); return; }
  frozen = true; E.wipe(); Object.keys(C.SHARED).forEach(k => { del(C.SHARED[k]); del('hinson_cloud_b_' + k); });      // 排行榜都要清，唔係下次登入會加多一次
  ['hinson_cloud_m', OWN, FAM, BKD].forEach(del); dropAuth(); ses.del(IN); reload();
}

/* ───────── 8. 對外介面（app.js 用） ───────── */
root.CLOUD = {
  start, paint, renderParent,
  quick(){ const q = ses.get(QUICK) === '1'; ses.del(QUICK); return q; },           // 啱啱換完人：開場動畫行快啲
  pinChanged(pin){ if(me){ set(NEWPIN, pin); lastPull = 0; } },                     // 設定度改咗家長密碼：全家一齊改
  afterReset(){ const pin = get(NEWPIN) || fam.pin; if(me && pin && typeof gs !== 'undefined'){ gs.pin = pin; if(typeof saveState === 'function') saveState(); } },   // 清除記錄唔會改走家長密碼
  _t: { E, get, set, fam: () => fam, me: () => me, state: () => state, frozen: () => frozen, started: () => started, busy: () => running, tick, refresh, upload, digest }
};
{ const b = $('ptab-cloud-btn'); if(b) b.classList.remove('hidden'); }
if(signedIn()) token().catch(() => {});          // 趁開場動畫先準備好
})(typeof window !== 'undefined' ? window : globalThis);
