/* â”€â”€ Helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const genId = () => Math.random().toString(36).substr(2, 9);
const today = () => new Date().toISOString().split('T')[0];
const cur = v => 'R ' + Number(v || 0).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sumLI = (li = []) => (li || []).reduce((s, x) => s + (Number(x.quantity) || 0) * (Number(x.price) || 0), 0);
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const deep = x => JSON.parse(JSON.stringify(x));
const el = id => {
  if (id === 'content') {
    return document.getElementById('content-inner') || document.getElementById('content');
  }
  return document.getElementById(id);
};

const badgeCls = s => {
  const m = {
    Paid: 'b-green', Won: 'b-green', 'In Progress': 'b-blue', Pending: 'b-amber', Sent: 'b-amber',
    Unpaid: 'b-red', Overdue: 'b-red', Lost: 'b-red', Lead: 'b-gray', Proposal: 'b-purple',
    Negotiating: 'b-purple', Draft: 'b-gray', Completed: 'b-green', Cancelled: 'b-red',
    Accepted: 'b-green', Rejected: 'b-red'
  };
  return m[s] || 'b-gray';
};
const badge = s => `<span class="badge ${badgeCls(s)}"><span class="bdot"></span>${esc(s)}</span>`;
const clientName = id => { const c = DB.clients.find(x => x.id === id); return c ? (c.company || c.name) : 'â€”'; };

/* â”€â”€ Toast â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function toast(msg, type = 'success') {
  const colors = { success: ['var(--green)', 'var(--greens)', ico.check], danger: ['var(--red)', 'var(--reds)', ico.alert], info: ['var(--blue)', 'var(--blues)', ico.zap] };
  const [clr, bg, ic] = colors[type] || colors.info;
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span style="color:${clr}">${ic}</span><span class="toast-msg">${esc(msg)}</span>`;
  t.style.borderLeft = `3px solid ${clr}`;
  el('toast-wrap').appendChild(t);
  setTimeout(() => { t.style.animation = 'toastOut .25s var(--ease) forwards'; setTimeout(() => t.remove(), 260); }, 2800);
}

/* â”€â”€ Modal system â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
let _overlay = null;
function showModal(html, { lg = false } = {}) {
  closeModal();
  _overlay = document.createElement('div');
  _overlay.className = 'overlay';
  _overlay.innerHTML = `<div class="modal${lg ? ' modal-lg' : ''}">${html}</div>`;
  _overlay.addEventListener('mousedown', e => { if (e.target === _overlay) closeModal(); });
  document.body.appendChild(_overlay);
  const cl = _overlay.querySelector('.mod-close');
  if (cl) cl.addEventListener('click', closeModal);
}
function closeModal() { if (_overlay) { _overlay.remove(); _overlay = null; } }

/* â”€â”€ Line Items Editor â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function buildLIHTML(items) {
  const opts = DB.items.map(it => `<option value="${esc(it.id)}">${esc(it.name)} â€” ${cur(it.default_price)}</option>`).join('');
  return items.map(li => `
    <div class="li-row" data-liid="${esc(li.id)}">
      <div>
        <div style="display:flex;gap:4px;margin-bottom:.3rem">
          <input class="fc li-search" placeholder="Search catalog..." style="flex:1"/>
          <select class="fc li-catalog" style="flex:2">
            <option value="">â€” Pick from catalog â€”</option>${opts}
          </select>
        </div>
        <input class="fc li-name" placeholder="Or type descriptionâ€¦" value="${esc(li.name)}"/>
      </div>
      <input class="fc li-qty" type="number" min="1" value="${li.quantity}" placeholder="Qty"/>
      <input class="fc li-price" type="number" min="0" value="${li.price}" placeholder="Price"/>
      <button class="btn btn-danger btn-ico btn-sm li-del" title="Remove">${ico.x}</button>
    </div>`).join('');
}

function getLIFromContainer(containerId) {
  const rows = el(containerId).querySelectorAll('.li-row');
  return Array.from(rows).map(row => ({
    id: row.dataset.liid,
    name: row.querySelector('.li-name').value,
    quantity: Number(row.querySelector('.li-qty').value) || 1,
    price: Number(row.querySelector('.li-price').value) || 0,
  }));
}

function initLIEditor(containerId) {
  const c = el(containerId); if (!c) return;
  function rebindEvents() {
    c.querySelectorAll('.li-search').forEach(inp => {
      if (inp.dataset.bound) return; inp.dataset.bound = '1';
      inp.addEventListener('input', function () {
        const term = this.value.toLowerCase();
        const sel = this.nextElementSibling;
        Array.from(sel.options).forEach(opt => {
          if (opt.value === '') return;
          opt.style.display = opt.text.toLowerCase().includes(term) ? '' : 'none';
        });
      });
    });
    c.querySelectorAll('.li-catalog').forEach(sel => {
      if (sel.dataset.bound) return; sel.dataset.bound = '1';
      sel.addEventListener('change', function () {
        const it = DB.items.find(x => x.id === this.value);
        if (!it) return;
        const row = this.closest('.li-row');
        row.querySelector('.li-name').value = it.name;
        row.querySelector('.li-price').value = it.default_price;
        updateLITotal(containerId);
      });
    });
    c.querySelectorAll('.li-del').forEach(btn => {
      if (btn.dataset.bound) return; btn.dataset.bound = '1';
      btn.addEventListener('click', function () {
        this.closest('.li-row').remove();
        updateLITotal(containerId);
      });
    });
    c.querySelectorAll('.li-qty,.li-price').forEach(inp => {
      if (inp.dataset.bound) return; inp.dataset.bound = '1';
      inp.addEventListener('input', () => updateLITotal(containerId));
    });
  }

  const addBtn = c.querySelector('.li-add-btn');
  if (addBtn && !addBtn.dataset.bound) {
    addBtn.dataset.bound = '1';
    addBtn.addEventListener('click', () => {
      const temp = document.createElement('div');
      const li = { id: genId(), name: '', quantity: 1, price: 0 };
      temp.innerHTML = buildLIHTML([li]);
      addBtn.before(temp.firstElementChild);
      rebindEvents();
      updateLITotal(containerId);
    });
  }

  rebindEvents();
  updateLITotal(containerId);
}

function updateLITotal(containerId) {
  const c = el(containerId); if (!c) return;
  const items = getLIFromContainer(containerId);
  const totEl = c.querySelector('.tot-val');
  if (totEl) totEl.textContent = cur(sumLI(items));
}

function liEditorHTML(items) {
  return `
    <div class="li-sec-title">Line Items</div>
    <div id="li-editor">
      ${buildLIHTML(items)}
      <button class="btn btn-secondary btn-sm mt2 li-add-btn">${ico.plus} Add Row</button>
      <div class="li-total">
        <span class="tot-lbl">Total</span>
        <span class="tot-val">${cur(sumLI(items))}</span>
      </div>
    </div>`;
}

/* ── Canvas & File Utils ─────────────────────────────────── */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = e => reject(e);
  });
}

function initCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#000';
  let drawing = false;
  
  const pos = e => {
    const rect = canvas.getBoundingClientRect();
    const evt = e.touches ? e.touches[0] : e;
    return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
  };
  
  const start = e => { e.preventDefault(); drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
  const move = e => { if (!drawing) return; e.preventDefault(); const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); canvas.dataset.drawn = '1'; };
  const stop = e => { if(drawing) { e.preventDefault(); drawing = false; } };
  
  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', stop);
  canvas.addEventListener('touchstart', start, {passive:false});
  canvas.addEventListener('touchmove', move, {passive:false});
  window.addEventListener('touchend', stop);
}

function clearCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  canvas.dataset.drawn = '';
}

function isCanvasDrawn(canvas) {
  return canvas.dataset.drawn === '1';
}

function nextDocNum(prefix = 'DOC') {
  const pMap = { QT: 'quotes', INV: 'invoices', JC: 'job_cards' };
  const collName = pMap[prefix] || prefix.toLowerCase();
  const list = (DB && DB[collName]) ? DB[collName] : [];
  let maxNum = 0;
  for (const item of list) {
    const raw = item.doc_num || item.number || '';
    const match = raw.match(/\d+$/);
    if (match) {
      const num = parseInt(match[0], 10);
      if (num > maxNum) maxNum = num;
    }
  }
  const next = maxNum ? maxNum + 1 : list.length + 1;
  return `${prefix}-${String(next).padStart(4, '0')}`;
}

function wireLIModal(containerId = 'li-editor') {
  initLIEditor(containerId);
}

function collectLI(containerId = 'li-editor') {
  return getLIFromContainer(containerId);
}

