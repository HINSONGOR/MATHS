/* ═══════════════════════════════════════════════════════════════
   獎品扭蛋機（跟「中文冒險王國」同「常識冒險王國」同一個結構）
   • 金幣：只用「太空數學特訓」賺到嘅 🪙（SG.getCoins / SG.spendCoins）
   • 獎品池、每次費用、抽獎記錄：自己一個 localStorage key（hinson_gacha_v1）
   • 家長區（app.js 嘅 renderParentReport）會呼叫 GACHA.parentCardHtml() 顯示設定
   • 載入時唔掂 DOM（Node vm 可以直接載入測試）
   ═══════════════════════════════════════════════════════════════ */
(function(root){
'use strict';

/* ───────── 1. 常數（預設獎品同其他兩個平台一樣） ───────── */
const KEY = 'hinson_gacha_v1';
const DEFAULT_COST = 300, MAX_COST = 2000;
const MAX_HISTORY = 50, SHOW_HISTORY = 20, MAX_PRIZES = 40;
const DEFAULT_PRIZES = [
  {id:1, emoji:'🪙', name:'$5 零用錢',       weight:60},
  {id:2, emoji:'💵', name:'$20 零用錢',      weight:25},
  {id:3, emoji:'🏪', name:'超市 $100',       weight:10},
  {id:4, emoji:'🎮', name:'玩遊戲一小時',    weight:25},
  {id:5, emoji:'🛍️', name:'拼多多 $20 禮品', weight:25}
];
const PRIZE_EMOJIS = ['🪙','💵','💶','🏪','🎮','🎬','🍕','🍦','🍭','🎂','🛍️','🎁','🧸','📱','💻','🎯','🏆','⭐','🎵','🎪','🏝️','🎠','🍔','✈️','🎢','🎭','🏖️','🚀','🎀','🧁'];

/* ───────── 2. 小工具 ───────── */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function clampInt(v, lo, hi, dflt){ v = parseInt(v, 10); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : dflt; }
const pad2 = n => String(n).padStart(2, '0');
const dateStr = d => d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate());
const timeStr = d => pad2(d.getHours()) + ':' + pad2(d.getMinutes());

/* ───────── 3. 儲存（localStorage 一律包 try/catch，讀入時逐項清洗） ───────── */
function cleanPrize(p){
  if(!p || typeof p !== 'object') return null;
  const name = String(p.name == null ? '' : p.name).trim().slice(0, 30);
  if(!name) return null;
  const emoji = String(p.emoji == null ? '' : p.emoji).trim().slice(0, 8) || '🎁';
  return { id: clampInt(p.id, 1, 1e9, 0), emoji, name, weight: clampInt(p.weight, 1, 999, 25) };
}
function cleanPrizes(list){
  const out = [];
  (Array.isArray(list) ? list : []).forEach(p => { const c = cleanPrize(p); if(c) out.push(c); });
  let next = out.reduce((m, p) => Math.max(m, p.id), 0) + 1;
  const seen = {};
  out.forEach(p => { if(!p.id || seen[p.id]) p.id = next++; seen[p.id] = true; });
  return out.slice(0, MAX_PRIZES);
}
function cleanHist(h){
  if(!h || typeof h !== 'object') return null;
  const name = String(h.name == null ? '' : h.name).trim().slice(0, 30);
  if(!name) return null;
  return {
    date:  String(h.date == null ? '' : h.date).slice(0, 10),
    time:  String(h.time == null ? '' : h.time).slice(0, 5),
    emoji: String(h.emoji == null ? '' : h.emoji).trim().slice(0, 8) || '🎁',
    name,
    cost:  clampInt(h.cost, 0, MAX_COST, 0)
  };
}
function defaults(){ return { cost: DEFAULT_COST, prizes: [], history: [] }; }
function load(){
  const d = defaults();
  try{
    const s = localStorage.getItem(KEY);
    if(s){
      const o = JSON.parse(s);
      if(o && typeof o === 'object'){
        if(o.cost != null) d.cost = clampInt(o.cost, 0, MAX_COST, DEFAULT_COST);
        d.prizes = cleanPrizes(o.prizes);
        if(Array.isArray(o.history)) d.history = o.history.map(cleanHist).filter(Boolean).slice(0, MAX_HISTORY);
      }
    }
  }catch(e){}
  return d;
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(data)); }catch(e){} }
let data = load();

/* ───────── 4. 獎品池同抽獎邏輯 ───────── */
const getCost = () => data.cost;
/* 家長未改過就用預設獎品；一改就複製一份落 data.prizes（之後唔會再受預設影響） */
function getPrizes(){ return data.prizes.length ? data.prizes : DEFAULT_PRIZES.map(p => Object.assign({}, p)); }
function ensureCustom(){ if(!data.prizes.length) data.prizes = DEFAULT_PRIZES.map(p => Object.assign({}, p)); }
function pick(prizes, rnd){
  const total = prizes.reduce((s, p) => s + p.weight, 0);
  let r = (rnd || Math.random)() * total;
  for(const p of prizes){ r -= p.weight; if(r < 0) return p; }
  return prizes[prizes.length - 1];
}

/* ───────── 5. 金幣：一律經太空數學特訓（其他模組嘅 🐚 唔可以用嚟扭蛋） ───────── */
function sgApi(){
  const s = root.SG;
  return (s && typeof s.getCoins === 'function' && typeof s.spendCoins === 'function') ? s : null;
}
function coins(){ const a = sgApi(); return a ? a.getCoins() : 0; }

/* ───────── 6. 畫面 ───────── */
const $ = id => document.getElementById(id);
let mounted = false, busy = false, tab = 'pool', timers = [], selEmoji = '🎁', lockUntil = 0;
function later(fn, ms){ const t = setTimeout(fn, ms); timers.push(t); return t; }
function clearTimers(){ timers.forEach(clearTimeout); timers = []; }

/* at = 0 就即刻響（喺撳掣嗰下手勢入面）：iPad／iPhone 嘅 Safari 要喺用戶操作當刻先肯開聲音 */
function beep(f, d, t, at){
  const go = () => {
    try{ if(typeof gs === 'undefined' || !gs.sfx || typeof playBeep !== 'function') return; playBeep(f, d, t); }catch(e){}
  };
  if(at) setTimeout(go, at); else go();
}

const MACHINE_SVG = `
<svg class="gacha-machine-svg" id="gacha-machine-svg" viewBox="0 0 160 215" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="gc-g1" cx="38%" cy="32%" r="62%">
      <stop offset="0%" stop-color="#d8f2ff"/><stop offset="65%" stop-color="#a8d4ee" stop-opacity="0.75"/><stop offset="100%" stop-color="#78aed8" stop-opacity="0.45"/>
    </radialGradient>
    <linearGradient id="gc-g2" x1="0%" y1="0%" x2="60%" y2="100%">
      <stop offset="0%" stop-color="#FF7043"/><stop offset="100%" stop-color="#BF360C"/>
    </linearGradient>
  </defs>
  <circle cx="80" cy="68" r="64" fill="#E64A19"/>
  <circle cx="80" cy="68" r="64" fill="none" stroke="#9C2700" stroke-width="3"/>
  <circle cx="80" cy="68" r="57" fill="url(#gc-g1)"/>
  <circle cx="80" cy="68" r="57" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
  <ellipse cx="59" cy="72" rx="11" ry="13" fill="#FF6B6B"/>
  <ellipse cx="79" cy="53" rx="11" ry="13" fill="#FFD93D" transform="rotate(18 79 53)"/>
  <ellipse cx="99" cy="66" rx="11" ry="13" fill="#6BCB77" transform="rotate(-12 99 66)"/>
  <ellipse cx="64" cy="89" rx="10" ry="12" fill="#4D96FF" transform="rotate(6 64 89)"/>
  <ellipse cx="91" cy="87" rx="10" ry="12" fill="#CC5DE8" transform="rotate(-10 91 87)"/>
  <ellipse cx="47" cy="58" rx="9" ry="11" fill="#FF922B" transform="rotate(22 47 58)"/>
  <ellipse cx="111" cy="76" rx="9" ry="11" fill="#FF6B6B" transform="rotate(-16 111 76)"/>
  <ellipse cx="56" cy="42" rx="16" ry="10" fill="rgba(255,255,255,0.32)" transform="rotate(-22 56 42)"/>
  <circle cx="44" cy="54" r="5" fill="rgba(255,255,255,0.18)"/>
  <rect x="67" y="127" width="26" height="20" rx="2" fill="#D84315"/>
  <rect x="71" y="127" width="6" height="20" fill="rgba(255,180,80,0.12)"/>
  <ellipse cx="80" cy="146" rx="50" ry="9" fill="#9C2700"/>
  <ellipse cx="80" cy="143" rx="50" ry="8" fill="#FF5722"/>
  <path d="M31,146 L35,207 L125,207 L129,146 Z" fill="url(#gc-g2)"/>
  <rect x="39" y="157" width="27" height="36" rx="5" fill="#BF360C"/>
  <rect x="47" y="170" width="11" height="4" rx="2" fill="#0a0500"/>
  <rect x="47" y="165" width="11" height="3" rx="1.5" fill="rgba(255,210,120,0.5)"/>
  <rect x="62" y="185" width="36" height="18" rx="4" fill="#9C2700"/>
  <rect x="66" y="188" width="28" height="12" rx="3" fill="#5a0a00" opacity="0.9"/>
  <rect x="73" y="195" width="14" height="3" rx="1.5" fill="rgba(0,0,0,0.3)"/>
  <circle cx="115" cy="174" r="9" fill="#FFD700" stroke="#C8A800" stroke-width="2"/>
  <circle cx="115" cy="174" r="5" fill="#FFF59D"/>
  <rect x="94" y="157" width="27" height="36" rx="5" fill="#BF360C"/>
  <ellipse cx="80" cy="207" rx="45" ry="6" fill="#7a1f00"/>
  <path d="M35,148 Q80,140 125,148 L127,156 Q80,148 33,156 Z" fill="rgba(255,255,255,0.1)"/>
</svg>`;

const MODAL_HTML = `
<div class="overlay gacha-overlay hidden" id="modal-gacha" role="dialog" aria-modal="true" aria-labelledby="gacha-title">
  <div class="gacha-shell">
    <div class="modal-box gacha-modal" id="gacha-modal-box" tabindex="-1">
      <div class="gacha-topbar">
        <div class="gacha-modal-title" id="gacha-title">🎰 獎品扭蛋機</div>
        <div class="gacha-bal" title="太空數學特訓金幣">🪙 <span id="gacha-coin-bal">0</span></div>
      </div>
      <div class="gacha-machine-wrap">
        ${MACHINE_SVG}
        <div class="gacha-egg-pos"><div class="gacha-egg" id="gacha-capsule"></div></div>
        <div class="gacha-prize-pos"><div class="gacha-prize-burst" id="gacha-prize-burst"></div></div>
      </div>
      <button class="gacha-spin-btn" id="gacha-spin-btn" onclick="GACHA.spin()"></button>
      <div class="gacha-hint hidden" id="gacha-hint"></div>
      <div class="gacha-result hidden" id="gacha-result" aria-live="polite">
        <div class="gacha-res-emoji" id="gacha-res-emoji"></div>
        <div class="gacha-res-name" id="gacha-res-name"></div>
        <div class="gacha-res-congrats">🎉 恭喜獲得！</div>
      </div>
      <div class="gacha-tabs">
        <button class="gacha-tab active" id="gtab-pool" onclick="GACHA.switchTab('pool')">獎品池</button>
        <button class="gacha-tab" id="gtab-hist" onclick="GACHA.switchTab('hist')">抽獎記錄</button>
      </div>
      <div id="gacha-tab-content"></div>
      <button class="big-btn grey-btn gacha-close" id="gacha-close" onclick="GACHA.close()">關閉</button>
    </div>
    <div class="gacha-confetti" id="gacha-confetti" aria-hidden="true"></div>
  </div>
</div>`;

function mount(){
  if(mounted || typeof document === 'undefined') return;
  const host = document.createElement('div');
  host.innerHTML = MODAL_HTML.trim();
  const el = host.firstElementChild;
  document.body.appendChild(el);
  mounted = true;
  el.addEventListener('click', e => { if(e.target === el && !busy) close(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && isOpen() && !busy) close(); });
}
function isOpen(){ const el = mounted && $('modal-gacha'); return !!el && !el.classList.contains('hidden'); }

function setBusy(v){
  busy = !!v;
  const c = $('gacha-close'); if(c) c.disabled = busy;
  const b = $('gacha-spin-btn'); if(b && busy) b.disabled = true;
}

/* 舞台歸零：扭蛋、獎品、機身搖動、結果卡全部收起 */
function resetStage(){
  const cap = $('gacha-capsule'), burst = $('gacha-prize-burst'), mach = $('gacha-machine-svg');
  cap.className = 'gacha-egg'; cap.style.display = 'none';
  burst.className = 'gacha-prize-burst'; burst.textContent = '';
  mach.classList.remove('shaking');
  $('gacha-result').classList.add('hidden');
}

function refreshBalance(){
  const bal = $('gacha-coin-bal'); if(bal) bal.textContent = coins();
  updateBtn();
}
function updateBtn(){
  const btn = $('gacha-spin-btn'), hint = $('gacha-hint'); if(!btn || !hint) return;
  if(busy){ btn.disabled = true; return; }              // 扭緊嗰陣個制保持禁用
  const cost = getCost(), c = coins();
  if(!sgApi()){
    btn.disabled = true;
    btn.innerHTML = '<span class="gsb-icon">🪙</span><span class="gsb-text">金幣系統未載入</span><span class="gsb-cost">請重新整理頁面</span>';
    hint.classList.add('hidden');
  } else if(c < cost){
    btn.disabled = true;
    btn.innerHTML = `<span class="gsb-icon">🪙</span><span class="gsb-text">金幣不足</span><span class="gsb-cost">需 ${cost} 🪙</span>`;
    hint.innerHTML = `💡 金幣只來自「太空數學特訓」，仲差 <b>${cost - c}</b> 🪙 <button class="gacha-go" onclick="GACHA.goEarn()">🚀 去賺金幣</button>`;
    hint.classList.remove('hidden');
  } else {
    btn.innerHTML = `<span class="gsb-icon">🥚</span><span class="gsb-text">扭蛋！</span><span class="gsb-cost">${cost > 0 ? '-' + cost + ' 🪙' : '免費'}</span>`;
    hint.classList.add('hidden');
    /* 揭曉後 0.9 秒內唔俾再扭，免得細路狂撳多扣一次金幣 */
    const wait = lockUntil - Date.now();
    btn.disabled = wait > 0;
    if(wait > 0) later(updateBtn, wait + 30);
  }
}

function historyShown(){
  /* 扭緊嗰陣最新一條已經入咗記錄，但未揭曉，唔好俾人由記錄 tab 偷睇 */
  return busy ? data.history.slice(1) : data.history;
}
function renderTab(){
  const box = $('gacha-tab-content'); if(!box) return;
  $('gtab-pool').classList.toggle('active', tab === 'pool');
  $('gtab-hist').classList.toggle('active', tab === 'hist');
  if(tab === 'pool'){
    box.innerHTML = getPrizes().map(p =>
      `<div class="gacha-pool-row"><span class="gpr-emoji">${esc(p.emoji)}</span><span class="gpr-name">${esc(p.name)}</span></div>`).join('');
  } else {
    const hist = historyShown();
    if(!hist.length){ box.innerHTML = '<div class="gacha-no-hist">尚未抽過獎品 🎰</div>'; return; }
    box.innerHTML = '<button class="gacha-clear" onclick="GACHA.clearHistory()">🗑️ 清除全部紀錄</button>'
      + hist.slice(0, SHOW_HISTORY).map(h =>
        `<div class="gacha-hist-row"><span class="ghr-emoji">${esc(h.emoji)}</span><span class="ghr-name">${esc(h.name)}</span><span class="ghr-date">${esc(h.date)}${h.time ? ' ' + esc(h.time) : ''}</span></div>`).join('');
  }
}
function switchTab(t){ tab = (t === 'hist') ? 'hist' : 'pool'; renderTab(); }
function clearHistory(){
  if(busy) return;
  const n = data.history.length; if(!n) return;
  if(!confirm(`確定清除全部 ${n} 條抽獎記錄？`)) return;
  data.history = []; save(); renderTab();
}

function open(){
  if(typeof document === 'undefined') return;
  mount();
  clearTimers(); setBusy(false);
  resetStage();
  tab = 'pool';
  refreshBalance();
  renderTab();
  $('modal-gacha').classList.remove('hidden');
  const box = $('gacha-modal-box'); if(box){ box.scrollTop = 0; try{ box.focus({preventScroll:true}); }catch(e){} }
}
function close(){
  if(busy || !mounted) return;
  $('modal-gacha').classList.add('hidden');
}
function goEarn(){
  if(busy) return;
  close();
  if(root.SG && typeof root.SG.open === 'function') root.SG.open();
}

/* ───────── 7. 扭蛋：click 嗰刻就扣金幣、抽定獎、寫入記錄，動畫只係揭曉 ───────── */
function spin(){
  if(busy || !mounted || Date.now() < lockUntil) return;
  const api = sgApi(); if(!api){ updateBtn(); return; }
  const cost = getCost();
  if(api.getCoins() < cost){ refreshBalance(); return; }
  const picked = pick(getPrizes());
  if(!api.spendCoins(cost)){ refreshBalance(); return; }
  const now = new Date();
  data.history.unshift({ date: dateStr(now), time: timeStr(now), emoji: picked.emoji, name: picked.name, cost });
  if(data.history.length > MAX_HISTORY) data.history.length = MAX_HISTORY;
  save();

  setBusy(true);
  resetStage();
  refreshBalance();
  if(tab === 'hist') renderTab();

  const cap = $('gacha-capsule'), burst = $('gacha-prize-burst'), mach = $('gacha-machine-svg');
  void mach.offsetWidth;                                  // 連續扭蛋都要重新搖
  mach.classList.add('shaking');
  [0, 200, 400].forEach((t, i) => beep(i === 1 ? 150 : 170, 0.09, 'square', t));
  later(() => { cap.style.display = 'block'; cap.className = 'gacha-egg wobbling'; beep(392, 0.12, 'triangle'); }, 600);
  later(() => { cap.className = 'gacha-egg shaking'; for(let i = 0; i < 5; i++) beep(520 + i * 45, 0.04, 'square', i * 160); }, 1600);
  later(() => {
    cap.className = 'gacha-egg cracking'; beep(880, 0.1, 'sawtooth');
    later(() => {
      cap.style.display = 'none';
      burst.textContent = picked.emoji;
      burst.className = 'gacha-prize-burst popping';
      later(() => reveal(picked), 500);
    }, 400);
  }, 2400);
  later(() => { if(busy) reveal(picked); }, 6000);        // 保險：萬一動畫中途出錯都唔會卡死
}

function reveal(p){
  const mach = $('gacha-machine-svg'); if(mach) mach.classList.remove('shaking');
  clearTimers();
  lockUntil = Date.now() + 900;
  setBusy(false);
  $('gacha-res-emoji').textContent = p.emoji;
  $('gacha-res-name').textContent = p.name;
  const r = $('gacha-result'); r.classList.remove('hidden');
  refreshBalance();
  renderTab();
  confetti();
  [523, 659, 784].forEach((f, i) => beep(f, 0.12, 'sine', i * 110));
  beep(1047, 0.26, 'sine', 330);
  try{ r.scrollIntoView({block:'nearest', behavior:'smooth'}); }catch(e){}
}

function confetti(){
  const box = $('gacha-confetti'); if(!box) return;
  const colors = ['#FFD700','#FF6B6B','#4CAF50','#64B5F6','#CE93D8','#FFCC02'];
  for(let i = 0; i < 28; i++){
    const dot = document.createElement('i');
    dot.className = 'gacha-dot';
    dot.style.cssText = `left:${(Math.random()*100).toFixed(1)}%;background:${colors[i % colors.length]};animation-delay:${(Math.random()*0.4).toFixed(2)}s;animation-duration:${(0.7+Math.random()*0.8).toFixed(2)}s`;
    box.appendChild(dot);
    setTimeout(() => dot.remove(), 1800);
  }
}

/* ───────── 8. 主頁方塊 ───────── */
function refreshCard(){
  if(typeof document === 'undefined') return;
  const el = document.getElementById('gacha-card-cost');
  if(el) el.textContent = `${data.cost} 🪙 / 次`;
}

/* ───────── 9. 家長區：扭蛋機設定 ───────── */
function parentCardInner(){
  const prizes = getPrizes(), total = prizes.reduce((s, p) => s + p.weight, 0), cost = getCost();
  const rows = prizes.map(p => {
    const pct = total > 0 ? Math.round(p.weight / total * 100) : 0;
    return `<div class="gacha-cfg-row">
      <span class="gacha-cfg-emoji">${esc(p.emoji)}</span>
      <span class="gacha-cfg-name">${esc(p.name)}</span>
      <div class="gacha-weight-edit" title="機率約 ${pct}%">
        <input type="number" inputmode="numeric" class="gacha-pct-input" value="${p.weight}" min="1" max="999" aria-label="權重" onchange="GACHA.setWeight(${p.id},this.value)">
        <span class="gacha-cfg-pct">≈${pct}%</span>
      </div>
      <button class="gacha-del-btn" onclick="GACHA.delPrize(${p.id})" aria-label="刪除">🗑️</button>
    </div>`;
  }).join('');
  const grid = PRIZE_EMOJIS.map(e => `<button class="emoji-pick-btn${e === selEmoji ? ' ep-sel' : ''}" onclick="GACHA.pickEmoji(this)">${e}</button>`).join('');
  return `
    <div class="act-section-hd">🎰 扭蛋機設定</div>
    <div class="gacha-cfg-note">金幣只來自「太空數學特訓」（目前 <b>${coins()}</b> 🪙）</div>
    <div class="gacha-cfg-cost">
      每次扭蛋費用：
      <input id="gacha-cost-input" type="number" inputmode="numeric" min="0" max="${MAX_COST}" value="${cost}" class="gacha-input-sm" aria-label="每次扭蛋費用">
      金幣
      <button class="gacha-save-btn" onclick="GACHA.saveCost()">儲存</button>
    </div>
    <div class="gacha-cfg-sub">獎品池（${prizes.length} 項）</div>
    ${rows}
    <div class="gacha-cfg-hint">← 權重　　　　機率 →</div>
    <div class="gacha-cfg-sub">新增獎品 — 揀圖案：</div>
    <div class="gacha-emoji-grid">${grid}</div>
    <div class="gacha-add-row">
      <span id="gacha-np-emoji" class="np-emoji-display">${esc(selEmoji)}</span>
      <input id="gacha-np-name" type="text" maxlength="30" placeholder="獎品名稱" class="gacha-input-name" aria-label="獎品名稱">
      <input id="gacha-np-weight" type="number" inputmode="numeric" min="1" max="999" placeholder="權重" value="25" class="gacha-input-sm" aria-label="權重">
      <button class="gacha-save-btn" onclick="GACHA.addPrize()">新增</button>
    </div>
    <p class="gacha-cfg-p">權重越高抽中機率越大，系統自動換算成百分比。</p>`;
}
function parentCardHtml(){
  return `<div class="act-section gacha-cfg" id="gacha-parent-card" style="margin-top:12px">${parentCardInner()}</div>`;
}
function renderParentCard(){
  if(typeof document === 'undefined') return;
  const el = $('gacha-parent-card'); if(!el) return;
  const nm = $('gacha-np-name'), w = $('gacha-np-weight');
  const keepName = nm ? nm.value : '', keepW = w ? w.value : '25';   // 改其他嘢唔好洗走打咗一半嘅新獎品
  el.innerHTML = parentCardInner();
  const nm2 = $('gacha-np-name'), w2 = $('gacha-np-weight');
  if(nm2) nm2.value = keepName;
  if(w2) w2.value = keepW;
}
function afterPrizeChange(){ save(); renderParentCard(); if(mounted) renderTab(); }

function saveCost(){
  const el = $('gacha-cost-input'); if(!el) return;
  data.cost = clampInt(el.value, 0, MAX_COST, DEFAULT_COST);
  save(); refreshCard(); renderParentCard();
  alert(`已儲存：每次扭蛋 ${data.cost} 金幣`);
}
function pickEmoji(btn){
  selEmoji = String(btn.textContent).trim() || '🎁';
  const disp = $('gacha-np-emoji'); if(disp) disp.textContent = selEmoji;
  document.querySelectorAll('#gacha-parent-card .emoji-pick-btn').forEach(b => b.classList.toggle('ep-sel', b === btn));
}
function addPrize(){
  const nameEl = $('gacha-np-name'), wEl = $('gacha-np-weight'); if(!nameEl) return;
  const name = nameEl.value.trim().slice(0, 30);
  if(!name){ alert('請輸入獎品名稱'); nameEl.focus(); return; }
  ensureCustom();
  if(data.prizes.length >= MAX_PRIZES){ alert(`獎品池最多 ${MAX_PRIZES} 項`); return; }
  const id = data.prizes.reduce((m, p) => Math.max(m, p.id), 0) + 1;
  data.prizes.push({ id, emoji: selEmoji, name, weight: clampInt(wEl && wEl.value, 1, 999, 25) });
  nameEl.value = '';
  afterPrizeChange();
}
function setWeight(id, val){
  ensureCustom();
  const w = clampInt(val, 1, 999, 1);
  data.prizes.forEach(p => { if(p.id === id) p.weight = w; });
  afterPrizeChange();
}
function delPrize(id){
  ensureCustom();
  const p = data.prizes.find(x => x.id === id); if(!p) return;
  if(data.prizes.length <= 1){ alert('獎品池最少要有 1 項獎品'); return; }
  if(!confirm(`確定刪除獎品「${p.name}」？`)) return;
  data.prizes = data.prizes.filter(x => x.id !== id);
  afterPrizeChange();
}

/* 「清除所有資料」：連獎品池、費用、抽獎記錄都還原 */
function reset(){
  data = defaults();
  try{ localStorage.removeItem(KEY); }catch(e){}
  selEmoji = '🎁';
  refreshCard();
  if(mounted && isOpen()){ refreshBalance(); renderTab(); }
}

/* ───────── 10. 對外介面 ───────── */
const GACHA = {
  open, close, spin, switchTab, clearHistory, goEarn,
  parentCardHtml, renderParentCard, saveCost, pickEmoji, addPrize, setWeight, delPrize,
  refreshCard, reset,
  DEFAULT_PRIZES, PRIZE_EMOJIS,
  _pick: pick, _data: () => data, _cleanPrizes: cleanPrizes, _cleanHist: cleanHist, _getPrizes: getPrizes
};
root.GACHA = GACHA;
if(typeof document !== 'undefined') refreshCard();

})(typeof window !== 'undefined' ? window : globalThis);
