const RARITIES = {
  consumer: { name: 'Ширпотреб', color: '#b0c3d9' },
  industrial: { name: 'Промышленное', color: '#5e98d9' },
  milspec: { name: 'Армейское', color: '#4b69ff' },
  restricted: { name: 'Запрещённое', color: '#8847ff' },
  classified: { name: 'Засекреченное', color: '#d32ce6' },
  covert: { name: 'Тайное', color: '#eb4b4b' },
  gold: { name: 'Нож / Перчатки', color: '#ffd700' }
};

const ALL_ITEMS = [
  { id: 'p250_sand', name: 'P250 | Песчаная дюна', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d6c79c"/><stop offset="100%" stop-color="#8c7a4b"/></linearGradient></defs><path d="M22,22 L78,22 L78,37 L46,37 L41,60 L24,60 L28,37 L22,37 Z" fill="url(#g1)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 15, rarity: 'consumer' },
  { id: 'mp9_storm', name: 'MP9 | Буря', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#334155"/></linearGradient></defs><path d="M8,33 L82,33 L94,27 L94,39 L67,39 L61,58 L50,58 L54,39 L36,39 L22,57 L9,57 L14,39 L8,39 Z" fill="url(#g2)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 25, rarity: 'consumer' },
  { id: 'nova_forest', name: 'Nova | Лиственный лес', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4d7c0f"/><stop offset="100%" stop-color="#1a2e05"/></linearGradient></defs><path d="M8,33 L82,33 L94,27 L94,39 L67,39 L61,58 L50,58 L54,39 L36,39 L22,57 L9,57 L14,39 L8,39 Z" fill="url(#g3)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 45, rarity: 'industrial' },
  { id: 'glock_candy', name: 'Glock-18 | Карамель', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#1f2937"/></linearGradient></defs><path d="M22,22 L78,22 L78,37 L46,37 L41,60 L24,60 L28,37 L22,37 Z" fill="url(#g4)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 120, rarity: 'industrial' },
  { id: 'ak_safari', name: 'AK-47 | Африканская сетка', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a8a29e"/><stop offset="100%" stop-color="#57534e"/></linearGradient></defs><path d="M8,33 L82,33 L94,27 L94,39 L67,39 L61,58 L50,58 L54,39 L36,39 L22,57 L9,57 L14,39 L8,39 Z" fill="url(#g5)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 190, rarity: 'industrial' },
  { id: 'usp_ticket', name: 'USP-S | Билет в ад', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#dc2626"/><stop offset="100%" stop-color="#facc15"/></linearGradient></defs><path d="M22,22 L78,22 L78,37 L46,37 L41,60 L24,60 L28,37 L22,37 Z" fill="url(#g6)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 280, rarity: 'restricted' },
  { id: 'awp_atheris', name: 'AWP | Древесная гадюка', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g7" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#064e3b"/></linearGradient></defs><path d="M5,35 L96,35 L96,40 L65,40 L58,56 L47,56 L51,40 L28,40 L14,56 L6,56 Z M40,23 L66,23 L66,30 L40,30 Z" fill="url(#g7)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 650, rarity: 'restricted' },
  { id: 'm4_desolate', name: 'M4A4 | Безлюдный космос', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g8" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient></defs><path d="M8,33 L82,33 L94,27 L94,39 L67,39 L61,58 L50,58 L54,39 L36,39 L22,57 L9,57 L14,39 L8,39 Z" fill="url(#g8)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 1450, rarity: 'classified' },
  { id: 'ak_redline', name: 'AK-47 | Красная линия', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g9" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#18181b"/><stop offset="100%" stop-color="#ef4444"/></linearGradient></defs><path d="M8,33 L82,33 L94,27 L94,39 L67,39 L61,58 L50,58 L54,39 L36,39 L22,57 L9,57 L14,39 L8,39 Z" fill="url(#g9)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 2800, rarity: 'classified' },
  { id: 'deagle_blaze', name: 'Desert Eagle | Пламя', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g10" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#facc15"/></linearGradient></defs><path d="M22,22 L78,22 L78,37 L46,37 L41,60 L24,60 L28,37 L22,37 Z" fill="url(#g10)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 8500, rarity: 'restricted' },
  { id: 'awp_asiimov', name: 'AWP | Азимов', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g11" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient></defs><path d="M5,35 L96,35 L96,40 L65,40 L58,56 L47,56 L51,40 L28,40 L14,56 L6,56 Z M40,23 L66,23 L66,30 L40,30 Z" fill="url(#g11)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 14200, rarity: 'covert' },
  { id: 'ak_vulcan', name: 'AK-47 | Вулкан', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g12" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient></defs><path d="M8,33 L82,33 L94,27 L94,39 L67,39 L61,58 L50,58 L54,39 L36,39 L22,57 L9,57 L14,39 L8,39 Z" fill="url(#g12)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 26500, rarity: 'covert' },
  { id: 'gloves_vice', name: 'Перчатки | Порок', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g13" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ec4899"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs><rect x="24" y="18" width="52" height="42" rx="12" fill="url(#g13)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 68000, rarity: 'gold' },
  { id: 'knife_karambit', name: 'Керамбит | Градиент', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g14" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f43f5e"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><path d="M18,48 Q46,12 88,18 Q66,44 34,50 L20,62 L12,53 Z" fill="url(#g14)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 115000, rarity: 'gold' },
  { id: 'knife_butterfly', name: 'Нож-бабочка | Волны', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g15" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><path d="M18,48 Q46,12 88,18 Q66,44 34,50 L20,62 L12,53 Z" fill="url(#g15)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 165000, rarity: 'gold' },
  { id: 'awp_dlore', name: 'AWP | История о драконе', img: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75"><defs><linearGradient id="g16" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eab308"/><stop offset="100%" stop-color="#854d0e"/></linearGradient></defs><path d="M5,35 L96,35 L96,40 L65,40 L58,56 L47,56 L51,40 L28,40 L14,56 L6,56 Z M40,23 L66,23 L66,30 L40,30 Z" fill="url(#g16)" stroke="#090d16" stroke-width="2.5"/></svg>'), price: 420000, rarity: 'covert' }
];

const CASES = [
  { id: 'musor_case', name: 'Мусор Дроп (Бомж)', emoji: '🗑️', price: 50, items: ['p250_sand', 'mp9_storm', 'nova_forest', 'glock_candy', 'ak_safari', 'usp_ticket'] },
  { id: 'dog_case', name: 'Дог Дроп (Будка)', emoji: '🐶', price: 250, items: ['glock_candy', 'ak_safari', 'usp_ticket', 'awp_atheris', 'm4_desolate', 'ak_redline'] },
  { id: 'straus_case', name: 'Страус Дроп (Яйцо)', emoji: '🦤', price: 950, items: ['usp_ticket', 'awp_atheris', 'm4_desolate', 'ak_redline', 'deagle_blaze', 'awp_asiimov'] },
  { id: 'bee_case', name: 'Улей Бабеля (Мёд)', emoji: '🍯', price: 2500, items: ['awp_atheris', 'm4_desolate', 'ak_redline', 'deagle_blaze', 'awp_asiimov', 'ak_vulcan'] },
  { id: 'sniper_case', name: 'Снайперский Тайник', emoji: '🎯', price: 7500, items: ['awp_atheris', 'ak_redline', 'deagle_blaze', 'awp_asiimov', 'ak_vulcan', 'awp_dlore'] },
  { id: 'knife_case', name: 'Ножевой Беспредел', emoji: '🔪', price: 35000, items: ['ak_redline', 'awp_asiimov', 'ak_vulcan', 'gloves_vice', 'knife_karambit', 'knife_butterfly'] },
  { id: 'oligarch_case', name: 'Олигарх Пасеки', emoji: '👑', price: 95000, items: ['awp_asiimov', 'ak_vulcan', 'gloves_vice', 'knife_karambit', 'knife_butterfly', 'awp_dlore'] }
];

let state = {
  username: '',
  balance: 5000,
  inventory: [],
  history: [],
  totalWon: 0,
  totalLost: 0,
  openedCount: 0,
  riggedMode: false
};

const sessionId = 'user_' + Math.random().toString(36).substr(2, 9);
let realPlayersMap = {};
const syncChannel = new BroadcastChannel('straus_drop_live_v3');

syncChannel.onmessage = (event) => {
  const data = event.data;
  if (data.type === 'SCREAMER') {
    executeScreamerLocal(data.emoji, data.text);
  } else if (data.type === 'LIVE_DROP') {
    addLiveDrop(data.username, data.item, true);
  } else if (data.type === 'HEARTBEAT') {
    realPlayersMap[data.sessionId] = {
      name: data.username,
      lastSeen: Date.now(),
      online: true
    };
    renderOnlineUsers();
  } else if (data.type === 'PLAYER_OFFLINE') {
    if (realPlayersMap[data.sessionId]) {
      realPlayersMap[data.sessionId].online = false;
      renderOnlineUsers();
    }
  }
};

window.addEventListener('beforeunload', () => {
  if (state.username) {
    syncChannel.postMessage({ type: 'PLAYER_OFFLINE', sessionId });
  }
});

setInterval(() => {
  if (state.username) {
    syncChannel.postMessage({ type: 'HEARTBEAT', sessionId, username: state.username });
  }
  const now = Date.now();
  let changed = false;
  Object.keys(realPlayersMap).forEach(id => {
    if (realPlayersMap[id].online && now - realPlayersMap[id].lastSeen > 6000) {
      realPlayersMap[id].online = false;
      changed = true;
    }
  });
  if (changed) renderOnlineUsers();
}, 2000);

let currentCase = null;
let isSpinning = false;
let selectedMyItemIndex = null;
let selectedTargetItem = null;
let isUpgrading = false;
let contractSelectedIndices = [];

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTickSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(600, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.04);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.04);
}

function playWinSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.08);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime + idx * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + idx * 0.08 + 0.3);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + idx * 0.08);
    osc.stop(audioCtx.currentTime + idx * 0.08 + 0.3);
  });
}

function playScreamerSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const duration = 1.8;
  [140, 290, 610, 1150, 1780].forEach(freq => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(freq * 1.4, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  });
}

function init() {
  const saved = localStorage.getItem('straus_drop_state_v3');
  if (saved) {
    state = JSON.parse(saved);
    updateAllUI();
    if (state.username) {
      syncChannel.postMessage({ type: 'HEARTBEAT', sessionId, username: state.username });
    }
  } else {
    document.getElementById('reg-modal').classList.add('active');
  }
  const savedDrops = JSON.parse(localStorage.getItem('straus_live_drops') || '[]');
  savedDrops.reverse().forEach(d => addLiveDrop(d.username, d.item, false));
  renderCasesCatalog();
  renderOnlineUsers();
}

function saveState() {
  localStorage.setItem('straus_drop_state_v3', JSON.stringify(state));
  updateAllUI();
}

function registerUser() {
  const input = document.getElementById('reg-username-input').value.trim();
  if (input.length < 2) {
    showToast('Введи никнейм (минимум 2 символа)!');
    return;
  }
  state.username = input;
  state.balance = 5000;
  saveState();
  closeModal('reg-modal');
  syncChannel.postMessage({ type: 'HEARTBEAT', sessionId, username: state.username });
  renderOnlineUsers();
  showToast(`Добро пожаловать, ${state.username}! Начислено 5 000 Бабелей.`);
}

function updateAllUI() {
  document.getElementById('ui-balance').innerText = state.balance.toLocaleString('ru-RU');
  document.getElementById('ui-username').innerText = state.username || 'Гость';
  document.getElementById('prof-name-title').innerText = state.username || 'Гость';
  document.getElementById('stat-balance').innerText = state.balance.toLocaleString('ru-RU');
  document.getElementById('stat-won').innerText = state.totalWon.toLocaleString('ru-RU');
  document.getElementById('stat-lost').innerText = state.totalLost.toLocaleString('ru-RU');
  document.getElementById('stat-opened').innerText = state.openedCount;
  renderProfileInventory();
  renderHistory();
  renderUpgraderLists();
  renderContractsUI();
}

function farmHoney() {
  state.balance += 500;
  saveState();
  playTickSound();
  showToast('+500 Бабелей собрано с пасеки! 🍯');
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');
  document.getElementById(`nav-${tabName}`).classList.add('active');
  if (tabName === 'upgrader') {
    resetUpgraderSelection();
    renderUpgraderLists();
  } else if (tabName === 'contracts') {
    contractSelectedIndices = [];
    renderContractsUI();
  } else if (tabName === 'profile') {
    updateAllUI();
  }
}

function renderCasesCatalog() {
  const grid = document.getElementById('cases-grid');
  grid.innerHTML = CASES.map(c => `<div class="case-card" onclick="openCaseOpener('${c.id}')"> <div class="case-img">${c.emoji}</div> <div class="case-title">${c.name}</div> <div class="case-price"> ${c.price.toLocaleString('ru-RU')} <svg class="honey-icon"><use href="#honey-svg"/></svg> </div> </div>`).join('');
}

function openCaseOpener(caseId) {
  if (isSpinning) return;
  currentCase = CASES.find(c => c.id === caseId);
  document.getElementById('cases-catalog').style.display = 'none';
  document.getElementById('case-opener-panel').style.display = 'block';
  document.getElementById('opener-case-name').innerText = currentCase.name;
  document.getElementById('opener-case-price').innerText = currentCase.price.toLocaleString('ru-RU');
  const contentsEl = document.getElementById('opener-contents');
  const caseItems = currentCase.items.map(id => ALL_ITEMS.find(i => i.id === id));
  contentsEl.innerHTML = caseItems.map(item => `
    <div class="mini-card" style="border-bottom-color: ${RARITIES[item.rarity].color}; cursor:default;">
        <img src="${item.img}" class="skin-thumb" alt="">
        <div style="font-size:11px; font-weight:700; margin:4px 0;">${item.name}</div>
        <div style="font-size:11px; color:#fbbf24;">${item.price.toLocaleString('ru-RU')} 🍯</div>
    </div>
  `).join('');
  generateRouletteTrack(caseItems[0]);
}

function closeCaseOpener() {
  if (isSpinning) return;
  document.getElementById('case-opener-panel').style.display = 'none';
  document.getElementById('cases-catalog').style.display = 'block';
}

function getWeightedItem(caseObj) {
  const pool = caseObj.items.map(id => ALL_ITEMS.find(i => i.id === id));
  if (state.riggedMode) {
    return pool.reduce((prev, curr) => (curr.price > prev.price ? curr : prev));
  }
  const weights = pool.map(item => 1 / Math.pow(item.price, 0.85));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let random = Math.random() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    if (random < weights[i]) return pool[i];
    random -= weights[i];
  }
  return pool[0];
}

function generateRouletteTrack(winItem) {
  const track = document.getElementById('roulette-track');
  track.style.transition = 'none';
  track.style.transform = 'translateX(0px)';
  const pool = currentCase.items.map(id => ALL_ITEMS.find(i => i.id === id));
  let html = '';
  for (let i = 0; i < 45; i++) {
    const item = (i === 36) ? winItem : pool[Math.floor(Math.random() * pool.length)];
    html += `
      <div class="roulette-item" style="border-bottom-color: ${RARITIES[item.rarity].color}">
        <img src="${item.img}" class="skin-thumb" alt="">
        <div class="item-name">${item.name}</div>
        <div class="item-price">${item.price.toLocaleString('ru-RU')} 🍯</div>
      </div>
    `;
  }
  track.innerHTML = html;
}

function spinCase() {
  if (isSpinning || !currentCase) return;
  if (state.balance < currentCase.price) {
    showToast('Не хватает Бабелей! Нажми "+500 Бабелей" сверху.');
    return;
  }
  isSpinning = true;
  document.getElementById('spin-btn').disabled = true;
  state.balance -= currentCase.price;
  state.totalLost += currentCase.price;
  state.openedCount += 1;
  saveState();

  const wonItem = getWeightedItem(currentCase);
  const wonInstance = { ...wonItem, uid: Date.now() + Math.random() };
  generateRouletteTrack(wonItem);

  const track = document.getElementById('roulette-track');
  const containerWidth = document.querySelector('.roulette-container').offsetWidth;
  const itemWidth = 148;
  const randomOffset = Math.floor(Math.random() * 60) - 30;
  const targetX = (36 * itemWidth) - (containerWidth / 2) + (itemWidth / 2) + randomOffset;

  let tickCount = 0;
  const tickInterval = setInterval(() => {
    tickCount++;
    playTickSound();
    if (tickCount > 28) clearInterval(tickInterval);
  }, 130);

  requestAnimationFrame(() => {
    track.style.transition = 'transform 4.2s cubic-bezier(0.12, 0.85, 0.22, 1)';
    track.style.transform = `translateX(-${targetX}px)`;
  });

  setTimeout(() => {
    clearInterval(tickInterval);
    isSpinning = false;
    document.getElementById('spin-btn').disabled = false;
    state.inventory.unshift(wonInstance);
    state.totalWon += wonInstance.price;
    state.history.unshift({
      type: 'Кейс: ' + currentCase.name,
      item: wonInstance.name,
      price: wonInstance.price,
      status: 'Выпало'
    });
    saveState();
    broadcastRealDrop(state.username, wonInstance);
    playWinSound();
    showWinModal(wonInstance);
  }, 4350);
}

function showWinModal(item) {
  document.getElementById('win-img').src = item.img;
  document.getElementById('win-name').innerText = item.name;
  document.getElementById('win-name').style.color = RARITIES[item.rarity].color;
  document.getElementById('win-price').innerText = item.price.toLocaleString('ru-RU');
  document.getElementById('win-sell-btn').onclick = () => {
    sellItemByUid(item.uid);
    closeWinModal();
  };
  document.getElementById('win-modal').classList.add('active');
}

function closeWinModal() { closeModal('win-modal'); }

function renderUpgraderLists() {
  const myGrid = document.getElementById('upg-my-items');
  if (state.inventory.length === 0) {
    myGrid.innerHTML = 'Инвентарь пуст. Открой кейсы!';
  } else {
    myGrid.innerHTML = state.inventory.map((item, idx) => `<div class="mini-card ${selectedMyItemIndex === idx ? 'selected' : ''}" style="border-bottom-color: ${RARITIES[item.rarity].color}" onclick="selectMyUpgradeItem(${idx})"> <img src="${item.img}" class="skin-thumb" alt=""> <div style="font-size:10px; font-weight:700; margin:4px 0;">${item.name}</div> <div style="font-size:11px; color:#fbbf24;">${item.price.toLocaleString('ru-RU')} 🍯</div> </div>`).join('');
  }
  const targetGrid = document.getElementById('upg-target-items');
  targetGrid.innerHTML = ALL_ITEMS.map(item => `<div class="mini-card ${selectedTargetItem && selectedTargetItem.id === item.id ? 'selected' : ''}" style="border-bottom-color: ${RARITIES[item.rarity].color}" onclick="selectTargetUpgradeItem('${item.id}')"> <img src="${item.img}" class="skin-thumb" alt=""> <div style="font-size:10px; font-weight:700; margin:4px 0;">${item.name}</div> <div style="font-size:11px; color:#fbbf24;">${item.price.toLocaleString('ru-RU')} 🍯</div> </div>`).join('');
}

function selectMyUpgradeItem(idx) {
  if (isUpgrading) return;
  selectedMyItemIndex = idx;
  const item = state.inventory[idx];
  const slot = document.getElementById('upg-left-slot');
  slot.classList.add('filled');
  slot.innerHTML = `<img src="${item.img}" style="width:110px; height:80px; object-fit:contain;"> <div style="font-weight:800; font-size:14px; margin-top:8px;">${item.name}</div> <div style="color:#fbbf24; font-weight:700; margin-top:4px;">${item.price.toLocaleString('ru-RU')} 🍯</div>`;
  renderUpgraderLists();
  recalcUpgradeChance();
}

function selectTargetUpgradeItem(itemId) {
  if (isUpgrading) return;
  const item = ALL_ITEMS.find(i => i.id === itemId);
  selectedTargetItem = item;
  const slot = document.getElementById('upg-right-slot');
  slot.classList.add('filled');
  slot.innerHTML = `<img src="${item.img}" style="width:110px; height:80px; object-fit:contain;"> <div style="font-weight:800; font-size:14px; margin-top:8px;">${item.name}</div> <div style="color:#fbbf24; font-weight:700; margin-top:4px;">${item.price.toLocaleString('ru-RU')} 🍯</div>`;
  renderUpgraderLists();
  recalcUpgradeChance();
}

function autoSelectTarget(mult) {
  if (selectedMyItemIndex === null) {
    showToast('Сначала выбери свой предмет слева!');
    return;
  }
  const myPrice = state.inventory[selectedMyItemIndex].price;
  const desiredPrice = myPrice * mult;
  const candidates = ALL_ITEMS.filter(i => i.price > myPrice);
  if (candidates.length === 0) {
    showToast('У тебя уже максимальный скин!');
    return;
  }
  const best = candidates.reduce((prev, curr) =>
    Math.abs(curr.price - desiredPrice) < Math.abs(prev.price - desiredPrice) ? curr : prev
  );
  selectTargetUpgradeItem(best.id);
}

function recalcUpgradeChance() {
  const chanceEl = document.getElementById('upgrade-chance');
  const circleEl = document.getElementById('upgrade-circle');
  const btn = document.getElementById('upgrade-btn');
  if (selectedMyItemIndex === null || !selectedTargetItem) {
    chanceEl.innerText = '0.00%';
    circleEl.style.background = 'conic-gradient(#10b981 0deg, #1f2937 0deg)';
    btn.disabled = true;
    return;
  }
  const myItem = state.inventory[selectedMyItemIndex];
  if (selectedTargetItem.price <= myItem.price) {
    chanceEl.innerText = '0.00%';
    circleEl.style.background = 'conic-gradient(#ef4444 0deg, #1f2937 0deg)';
    btn.disabled = true;
    showToast('Выбери скин дороже твоего текущего!');
    return;
  }
  let chance = (myItem.price / selectedTargetItem.price) * 95;
  if (chance > 75) chance = 75;
  if (chance < 1) chance = 1;
  chanceEl.innerText = chance.toFixed(2) + '%';
  const deg = (chance / 100) * 360;
  circleEl.style.background = `conic-gradient(#10b981 0deg, #10b981 ${deg}deg, #1f2937 ${deg}deg)`;
  btn.disabled = false;
}

function runUpgrade() {
  if (isUpgrading || selectedMyItemIndex === null || !selectedTargetItem) return;
  const myItem = state.inventory[selectedMyItemIndex];
  let chance = (myItem.price / selectedTargetItem.price) * 95;
  if (chance > 75) chance = 75;
  if (chance < 1) chance = 1;
  isUpgrading = true;
  document.getElementById('upgrade-btn').disabled = true;
  const isWin = state.riggedMode ? true : (Math.random() * 100 <= chance);
  const winSectorDeg = (chance / 100) * 360;
  const stopAngle = isWin
    ? Math.random() * (winSectorDeg - 4) + 2
    : winSectorDeg + Math.random() * (360 - winSectorDeg - 4) + 2;
  const totalRotation = 1800 + stopAngle;
  const spinner = document.getElementById('upgrade-spinner');
  spinner.style.transition = 'none';
  spinner.style.transform = 'rotate(0deg)';
  let ticks = 0;
  const tInt = setInterval(() => {
    playTickSound();
    ticks++;
    if (ticks > 25) clearInterval(tInt);
  }, 120);
  requestAnimationFrame(() => {
    spinner.style.transition = 'transform 3.2s cubic-bezier(0.15, 0.85, 0.25, 1)';
    spinner.style.transform = `rotate(${totalRotation}deg)`;
  });
  setTimeout(() => {
    clearInterval(tInt);
    isUpgrading = false;
    state.openedCount += 1;
    state.inventory.splice(selectedMyItemIndex, 1);
    if (isWin) {
      const newItem = { ...selectedTargetItem, uid: Date.now() + Math.random() };
      state.inventory.unshift(newItem);
      state.totalWon += newItem.price;
      state.history.unshift({
        type: 'Апгрейд',
        item: newItem.name,
        price: newItem.price,
        status: 'Успех (' + chance.toFixed(1) + '%)'
      });
      broadcastRealDrop(state.username, newItem);
      playWinSound();
      showToast(`УСПЕХ! Ты апгрейднул до ${newItem.name}!`);
    } else {
      state.totalLost += myItem.price;
      state.history.unshift({
        type: 'Апгрейд',
        item: myItem.name + ' → ' + selectedTargetItem.name,
        price: myItem.price,
        status: 'Сгорело'
      });
      showToast(`НЕУДАЧА! Скин ${myItem.name} сгорел...`);
    }
    saveState();
    resetUpgraderSelection();
  }, 3350);
}

function resetUpgraderSelection() {
  selectedMyItemIndex = null;
  selectedTargetItem = null;
  document.getElementById('upg-left-slot').classList.remove('filled');
  document.getElementById('upg-left-slot').innerHTML = 'Выбери свой скин снизу';
  document.getElementById('upg-right-slot').classList.remove('filled');
  document.getElementById('upg-right-slot').innerHTML = 'Выбери желаемый скин справа';
  document.getElementById('upgrade-chance').innerText = '0.00%';
  document.getElementById('upgrade-circle').style.background = 'conic-gradient(#10b981 0deg, #1f2937 0deg)';
  document.getElementById('upgrade-btn').disabled = true;
  renderUpgraderLists();
}

function renderContractsUI() {
  const slotsEl = document.getElementById('contract-slots');
  let slotsHtml = '';
  for (let i = 0; i < 10; i++) {
    const invIdx = contractSelectedIndices[i];
    if (invIdx !== undefined && state.inventory[invIdx]) {
      const item = state.inventory[invIdx];
      slotsHtml += `<div class="c-slot filled" onclick="toggleContractItem(${invIdx})"><img src="${item.img}" style="width:64px; height:46px; object-fit:contain;"><div style="font-weight:700; margin-top:4px;">${item.name}</div><div style="color:#fbbf24;">${item.price.toLocaleString('ru-RU')} 🍯</div></div>`;
    } else {
      slotsHtml += `<div class="c-slot">Слот #${i + 1}</div>`;
    }
  }
  slotsEl.innerHTML = slotsHtml;
  const sum = contractSelectedIndices.reduce((acc, idx) => acc + (state.inventory[idx]?.price || 0), 0);
  document.getElementById('contract-count').innerText = contractSelectedIndices.length;
  document.getElementById('contract-sum').innerText = sum.toLocaleString('ru-RU');
  document.getElementById('contract-range').innerText = `${Math.floor(sum * 0.6).toLocaleString('ru-RU')} — ${Math.floor(sum * 2.5).toLocaleString('ru-RU')}`;
  document.getElementById('contract-btn').disabled = contractSelectedIndices.length < 3;
  const invList = document.getElementById('contract-inv-list');
  if (state.inventory.length === 0) {
    invList.innerHTML = 'Инвентарь пуст.';
  } else {
    invList.innerHTML = state.inventory.map((item, idx) => {
      const isSelected = contractSelectedIndices.includes(idx);
      return `<div class="mini-card ${isSelected ? 'selected' : ''}" style="border-bottom-color: ${RARITIES[item.rarity].color}" onclick="toggleContractItem(${idx})"><img src="${item.img}" class="skin-thumb" alt=""><div style="font-size:10px; font-weight:700; margin:4px 0;">${item.name}</div><div style="font-size:11px; color:#fbbf24;">${item.price.toLocaleString('ru-RU')} 🍯</div></div>`;
    }).join('');
  }
}

function toggleContractItem(idx) {
  const pos = contractSelectedIndices.indexOf(idx);
  if (pos !== -1) {
    contractSelectedIndices.splice(pos, 1);
  } else {
    if (contractSelectedIndices.length >= 10) {
      showToast('Максимум 10 скинов в контракте!');
      return;
    }
    contractSelectedIndices.push(idx);
  }
  renderContractsUI();
}

function executeContract() {
  if (contractSelectedIndices.length < 3) return;
  const sum = contractSelectedIndices.reduce((acc, idx) => acc + state.inventory[idx].price, 0);
  const sorted = [...contractSelectedIndices].sort((a, b) => b - a);
  sorted.forEach(idx => state.inventory.splice(idx, 1));
  contractSelectedIndices = [];
  const mult = state.riggedMode ? 2.4 : (0.6 + Math.random() * 1.9);
  const targetVal = sum * mult;
  const rewardBase = ALL_ITEMS.reduce((prev, curr) =>
    Math.abs(curr.price - targetVal) < Math.abs(prev.price - targetVal) ? curr : prev
  );
  const rewardItem = { ...rewardBase, uid: Date.now() + Math.random() };
  state.inventory.unshift(rewardItem);
  state.openedCount += 1;
  state.totalLost += sum;
  state.totalWon += rewardItem.price;
  state.history.unshift({
    type: 'Контракт',
    item: rewardItem.name,
    price: rewardItem.price,
    status: rewardItem.price >= sum ? 'Окуп!' : 'Минус'
  });
  saveState();
  broadcastRealDrop(state.username, rewardItem);
  playWinSound();
  showWinModal(rewardItem);
}

function renderProfileInventory() {
  const invEl = document.getElementById('profile-inventory');
  document.getElementById('inv-count').innerText = state.inventory.length;
  const totalVal = state.inventory.reduce((sum, i) => sum + i.price, 0);
  document.getElementById('inv-total-price').innerText = totalVal.toLocaleString('ru-RU');
  if (state.inventory.length === 0) {
    invEl.innerHTML = 'У тебя пока нет скинов.';
    return;
  }
  invEl.innerHTML = state.inventory.map(item => `<div class="mini-card" style="border-bottom-color: ${RARITIES[item.rarity].color}"><img src="${item.img}" class="skin-thumb" alt=""><div style="font-size:11px; font-weight:700; margin:4px 0;">${item.name}</div><div style="font-size:11px; color:#fbbf24; margin-bottom:6px;">${item.price.toLocaleString('ru-RU')} 🍯</div><button class="btn-secondary" style="padding:4px 8px; font-size:10px; width:100%;" onclick="sellItemByUid(${item.uid})">Продать</button></div>`).join('');
}

function sellItemByUid(uid) {
  const idx = state.inventory.findIndex(i => i.uid === uid);
  if (idx === -1) return;
  const item = state.inventory[idx];
  state.balance += item.price;
  state.inventory.splice(idx, 1);
  saveState();
  playTickSound();
  showToast(`Продано: ${item.name} (+${item.price.toLocaleString('ru-RU')} Бабелей)`);
}

function sellAllItems() {
  if (state.inventory.length === 0) return;
  const total = state.inventory.reduce((sum, i) => sum + i.price, 0);
  state.balance += total;
  state.inventory = [];
  saveState();
  playWinSound();
  showToast(`Все скины проданы за ${total.toLocaleString('ru-RU')} Бабелей!`);
}

function renderHistory() {
  const tbody = document.getElementById('history-tbody');
  tbody.innerHTML = '';
  if (state.history.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 4;
    td.style.textAlign = 'center';
    td.style.color = 'var(--text-muted)';
    td.innerText = 'История пока пуста';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  state.history.slice(0, 20).forEach(h => {
    const tr = document.createElement('tr');
    const isBad = h.status.includes('Сгорело') || h.status.includes('Минус');
    tr.innerHTML = `<td>${h.type}</td><td style="font-weight:700;">${h.item}</td><td style="color:#fbbf24;">${h.price.toLocaleString('ru-RU')} 🍯</td><td style="color:${isBad ? '#ef4444' : '#10b981'}; font-weight:700;">${h.status}</td>`;
    tbody.appendChild(tr);
  });
}

function openAdminAuth() {
  document.getElementById('admin-code-input').value = '';
  document.getElementById('admin-auth-modal').classList.add('active');
}

function checkAdminCode() {
  const code = document.getElementById('admin-code-input').value;
  if (code === '665544') {
    closeModal('admin-auth-modal');
    document.getElementById('admin-rig-btn').innerText = `Подкрутка: ${state.riggedMode ? 'ВКЛ (100%)' : 'ВЫКЛ'}`;
    document.getElementById('admin-panel-modal').classList.add('active');
    showToast('Доступ разрешён. Привет, Администратор!');
  } else {
    showToast('❌ Неверный код доступа!');
  }
}

function adminAddBalance(amount) {
  state.balance += amount;
  saveState();
  playWinSound();
  showToast(`[ADMIN] Выдано +${amount.toLocaleString('ru-RU')} Бабелей`);
}

function adminResetBalance() {
  state.balance = 0;
  saveState();
  showToast('[ADMIN] Баланс обнулён!');
}

function toggleRiggedMode() {
  state.riggedMode = !state.riggedMode;
  saveState();
  document.getElementById('admin-rig-btn').innerText = `Подкрутка: ${state.riggedMode ? 'ВКЛ (100%)' : 'ВЫКЛ'}`;
  showToast(`[ADMIN] Режим подкрутки: ${state.riggedMode ? 'АКТИВИРОВАН' : 'ОТКЛЮЧЕН'}`);
}

function triggerGlobalScreamer(emoji, text) {
  closeModal('admin-panel-modal');
  const onlineCount = Object.values(realPlayersMap).filter(u => u.online).length + 1;
  showToast(`📡 Скример отправлен всем пользователям онлайн (${onlineCount} чел.)!`);
  syncChannel.postMessage({ type: 'SCREAMER', emoji, text });
  executeScreamerLocal(emoji, text);
}

function executeScreamerLocal(emoji, text) {
  const overlay = document.getElementById('screamer-overlay');
  document.getElementById('screamer-emoji').innerText = emoji;
  document.getElementById('screamer-msg').innerText = text;
  overlay.style.display = 'flex';
  playScreamerSound();
  setTimeout(() => { overlay.style.display = 'none'; }, 2200);
}

function renderOnlineUsers() {
  const list = document.getElementById('online-users-list');
  const allUsers = [];
  if (state.username) {
    allUsers.push({ name: state.username + ' (Вы)', online: true });
  }
  Object.keys(realPlayersMap).forEach(id => {
    if (id !== sessionId) {
      allUsers.push(realPlayersMap[id]);
    }
  });
  const onlineCount = allUsers.filter(u => u.online).length;
  document.getElementById('online-counter').innerText = `${onlineCount} ONLINE`;
  if (allUsers.length === 0) {
    list.innerHTML = 'Пока никого нет. Открой сайт в новой вкладке и введи другой ник!';
    return;
  }
  list.innerHTML = allUsers.map(u => `<div class="user-row"><div><span class="user-status ${u.online ? 'status-online' : 'status-offline'}"></span><span style="font-weight:${u.online ? '700' : '400'}; color:${u.online ? '#fff' : '#6b7280'}">${u.name}</span></div><span style="font-size:10px; color:${u.online ? '#10b981' : '#6b7280'}">${u.online ? 'В сети' : 'Оффлайн'}</span></div>`).join('');
}

function broadcastRealDrop(username, item) {
  addLiveDrop(username, item, true);
  syncChannel.postMessage({ type: 'LIVE_DROP', username, item });
}

function addLiveDrop(username, item, saveToStorage) {
  const container = document.getElementById('live-drop-list');
  const el = document.createElement('div');
  el.className = 'live-item';
  el.style.borderBottomColor = RARITIES[item.rarity].color;
  el.innerHTML = `<img src="${item.img}" class="live-item-img" alt=""><div class="live-item-info"><div class="live-item-name" style="color:${RARITIES[item.rarity].color}">${item.name}</div><div class="live-item-user">${username}</div></div>`;
  container.prepend(el);
  if (container.children.length > 12) container.lastChild.remove();
  if (saveToStorage) {
    const saved = JSON.parse(localStorage.getItem('straus_live_drops') || '[]');
    saved.unshift({ username, item });
    localStorage.setItem('straus_live_drops', JSON.stringify(saved.slice(0, 12)));
  }
}

function closeModal(id) { document.getElementById(id).classList.remove('active'); }

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerText = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

window.onload = init;