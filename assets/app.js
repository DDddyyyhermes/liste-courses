'use strict';

const STORAGE_KEY = 'courses.v1';
const DATE_FMT = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const dateInput = document.getElementById('date');
const form = document.getElementById('add-form');
const nameInput = document.getElementById('name');
const qtyInput = document.getElementById('qty');
const unitSelect = document.getElementById('unit');
const listEl = document.getElementById('list');
const emptyEl = document.getElementById('empty');
const titleEl = document.getElementById('list-title');
const clearBoughtBtn = document.getElementById('clear-bought');
const resetBtn = document.getElementById('reset');

function todayISO() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.lists && parsed.active) return parsed;
    }
  } catch (err) {
    console.warn('Lecture du stockage impossible', err);
  }
  return { lists: {}, active: todayISO() };
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Écriture du stockage impossible', err);
  }
}

function getList(date) {
  if (!state.lists[date]) state.lists[date] = { items: [] };
  return state.lists[date];
}

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return DATE_FMT.format(new Date(y, m - 1, d));
}

function qtyLabel(item) {
  const qty = Number(item.qty).toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  return item.unit ? `${qty} ${item.unit}` : qty;
}

function itemHTML(item) {
  const checked = item.bought ? ' checked' : '';
  return `
    <li class="item${item.bought ? ' bought' : ''}" data-id="${esc(item.id)}">
      <label>
        <input type="checkbox" data-action="toggle"${checked}>
        <span class="name">${esc(item.name)}</span>
      </label>
      <span class="qty">${esc(qtyLabel(item))}</span>
      <button type="button" class="del" data-action="delete" aria-label="Supprimer ${esc(item.name)}">×</button>
    </li>`;
}

function render() {
  if (!dateInput.value) dateInput.value = state.active;
  const items = getList(state.active).items;

  listEl.innerHTML = items.map(itemHTML).join('');
  emptyEl.hidden = items.length > 0;
  titleEl.textContent = `${formatDate(state.active)} · ${items.length} article${items.length > 1 ? 's' : ''}`;
  clearBoughtBtn.disabled = !items.some((item) => item.bought);
  resetBtn.disabled = items.length === 0;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;

  const parsedQty = parseFloat(qtyInput.value);
  const qty = Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty : 1;

  getList(state.active).items.push({
    id: uid(),
    name,
    qty,
    unit: unitSelect.value,
    bought: false,
  });

  saveState();
  render();
  nameInput.value = '';
  nameInput.focus();
});

dateInput.addEventListener('change', () => {
  if (!dateInput.value) return;
  state.active = dateInput.value;
  saveState();
  render();
});

listEl.addEventListener('change', (event) => {
  if (!event.target.matches('input[type="checkbox"]')) return;
  const li = event.target.closest('.item');
  if (!li) return;
  const item = getList(state.active).items.find((entry) => entry.id === li.dataset.id);
  if (!item) return;
  item.bought = event.target.checked;
  saveState();
  render();
});

listEl.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action="delete"]');
  if (!btn) return;
  const li = btn.closest('.item');
  if (!li) return;
  const list = getList(state.active);
  list.items = list.items.filter((entry) => entry.id !== li.dataset.id);
  saveState();
  render();
});

clearBoughtBtn.addEventListener('click', () => {
  const list = getList(state.active);
  list.items = list.items.filter((entry) => !entry.bought);
  saveState();
  render();
});

resetBtn.addEventListener('click', () => {
  const ok = window.confirm(`Vider la liste du ${formatDate(state.active)} ?`);
  if (!ok) return;
  getList(state.active).items = [];
  saveState();
  render();
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      /* le service worker est optionnel */
    });
  });
}

render();