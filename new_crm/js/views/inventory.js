/* ══════════════════════════════════════════════════════════════
   INVENTORY — Parts & Stock Tracker
══════════════════════════════════════════════════════════════ */

function renderInventory() {
  const lowStock = DB.inventory.filter(i => Number(i.qty_in_stock) <= Number(i.reorder_level || 0));
  const totalValue = DB.inventory.reduce((s, i) => s + (Number(i.qty_in_stock) || 0) * (Number(i.unit_cost) || 0), 0);

  const rows = DB.inventory.length
    ? [...DB.inventory].sort((a, b) => esc(a.name).localeCompare(esc(b.name))).map(i => {
        const qty = Number(i.qty_in_stock) || 0;
        const reorder = Number(i.reorder_level) || 0;
        const isLow = qty <= reorder;
        return `<tr data-row-inv="${i.id}"${isLow ? ' style="background:var(--reds)"' : ''}>
          <td class="td-name">${esc(i.name)}${isLow ? ` <span class="badge b-red" style="margin-left:6px">Low Stock</span>` : ''}</td>
          <td class="text-sec text-sm">${esc(i.sku || '—')}</td>
          <td class="fw7" style="color:${isLow?'var(--red)':'var(--t1)'}">${qty}</td>
          <td class="text-sec text-sm">${reorder}</td>
          <td class="fw7">${cur(i.unit_cost)}</td>
          <td class="text-sec">${cur(qty * Number(i.unit_cost || 0))}</td>
          <td class="td-r"><div class="td-act">
            <button class="btn btn-secondary btn-ico btn-sm" data-adj-inv="${i.id}" title="Adjust Stock">${ico.plus}</button>
            <button class="btn btn-secondary btn-ico btn-sm" data-edit-inv="${i.id}">${ico.edit}</button>
            <button class="btn btn-danger btn-ico btn-sm" data-del-inv="${i.id}">${ico.trash}</button>
          </div></td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="7" class="empty-td">No inventory items yet. Start tracking your parts and stock.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="stats-grid" style="margin-bottom:20px">
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Total Items</span><div class="stat-ico" style="background:var(--blues)">${ico.box.replace('stroke="currentColor"','stroke="var(--blue)"')}</div></div>
      <div class="stat-val" style="color:var(--blue)">${DB.inventory.length}</div>
      <div class="stat-chg text-blue">Parts & materials</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Low Stock Alerts</span><div class="stat-ico" style="background:var(--reds)">${ico.alert.replace('stroke="currentColor"','stroke="var(--red)"')}</div></div>
      <div class="stat-val" style="color:var(--red)">${lowStock.length}</div>
      <div class="stat-chg text-red">${lowStock.length > 0 ? 'Need restocking' : 'All good'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Stock Value</span><div class="stat-ico" style="background:var(--greens)">${ico.dollar.replace('stroke="currentColor"','stroke="var(--green)"')}</div></div>
      <div class="stat-val" style="color:var(--green)">${cur(totalValue)}</div>
      <div class="stat-chg text-green">Total at cost</div>
    </div>
  </div>

  ${lowStock.length ? `<div style="background:var(--reds);border:1px solid var(--redb);border-radius:var(--r2);padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:10px;color:var(--red)">
    ${ico.alert} <strong>${lowStock.length} item${lowStock.length>1?'s':''} need restocking:</strong> ${lowStock.map(i=>esc(i.name)).join(', ')}
  </div>` : ''}

  <div class="vh mb3">
    <h2>Stock List</h2>
    <button class="btn btn-primary" id="btn-add-inv">${ico.plus} Add Item</button>
  </div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Part / Item</th><th>SKU</th><th>In Stock</th><th>Reorder At</th><th>Unit Cost</th><th>Stock Value</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-inv').onclick = () => openInventoryModal();
  document.querySelectorAll('[data-edit-inv]').forEach(b => b.onclick = () => openInventoryModal(DB.inventory.find(x => x.id === b.dataset.editInv)));
  document.querySelectorAll('[data-del-inv]').forEach(b => b.onclick = async () => {
    if (!confirm('Delete this inventory item? This cannot be undone.')) return;
    await API.del('inventory', b.dataset.delInv);
    auditLog('Deleted inventory item', b.dataset.delInv);
    toast('Item deleted', 'danger');
    renderInventory();
  });

  document.querySelectorAll('[data-adj-inv]').forEach(b => b.onclick = () => openStockAdjustModal(DB.inventory.find(x => x.id === b.dataset.adjInv)));
}

function openInventoryModal(item = null) {
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${item ? 'Edit Item' : 'New Inventory Item'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fr">
        <div class="fg"><label class="lbl">Part / Item Name *</label><input class="fc" id="inv-name" value="${esc(item?.name)}" placeholder="e.g. Refrigerant R410A"/></div>
        <div class="fg"><label class="lbl">SKU / Code</label><input class="fc" id="inv-sku" value="${esc(item?.sku)}" placeholder="Optional"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Qty In Stock *</label><input class="fc" id="inv-qty" type="number" min="0" value="${item?.qty_in_stock ?? ''}"/></div>
        <div class="fg"><label class="lbl">Reorder Level</label><input class="fc" id="inv-reorder" type="number" min="0" value="${item?.reorder_level ?? 0}" placeholder="Alert when stock hits this"/></div>
      </div>
      <div class="fg"><label class="lbl">Unit Cost (R)</label><input class="fc" id="inv-cost" type="number" min="0" step="0.01" value="${item?.unit_cost ?? ''}"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Item</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const name = el('inv-name').value.trim(); if (!name) return;
    const rec = {
      id: item ? item.id : genId(),
      name, sku: el('inv-sku').value,
      qty_in_stock: Number(el('inv-qty').value) || 0,
      reorder_level: Number(el('inv-reorder').value) || 0,
      unit_cost: parseFloat(el('inv-cost').value) || 0
    };
    await API.save('inventory', rec);
    auditLog(item ? 'Updated inventory' : 'Added inventory item', name);
    toast(item ? 'Item updated' : 'Item added to inventory');
    closeModal(); renderInventory();
  };
}

function openStockAdjustModal(item) {
  if (!item) return;
  showModal(`
    <div class="mod-hdr"><span class="mod-title">Adjust Stock &mdash; ${esc(item.name)}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div style="padding:12px;background:var(--bg2);border-radius:var(--r2);margin-bottom:16px;text-align:center">
        <div style="font-size:0.7rem;color:var(--t3);font-weight:700;text-transform:uppercase;letter-spacing:.08em">Current Stock</div>
        <div style="font-size:2rem;font-weight:900;color:var(--blue)">${item.qty_in_stock}</div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Adjustment Type</label>
          <select class="fc" id="adj-type">
            <option value="add">Add Stock (+)</option>
            <option value="remove">Remove Stock (-)</option>
            <option value="set">Set to exact value</option>
          </select>
        </div>
        <div class="fg"><label class="lbl">Quantity</label><input class="fc" id="adj-qty" type="number" min="0" value="1"/></div>
      </div>
      <div class="fg"><label class="lbl">Reason (optional)</label><input class="fc" id="adj-reason" placeholder="e.g. Used on Job Card JC-2026-001"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Apply Adjustment</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const type = el('adj-type').value;
    const qty = Number(el('adj-qty').value) || 0;
    const reason = el('adj-reason').value;
    let newQty = Number(item.qty_in_stock) || 0;
    if (type === 'add') newQty += qty;
    else if (type === 'remove') newQty = Math.max(0, newQty - qty);
    else newQty = qty;
    const rec = { ...item, qty_in_stock: newQty };
    await API.save('inventory', rec);
    auditLog('Stock adjusted', `${item.name}: ${type} ${qty} (${reason || 'no reason'})`);
    toast(`Stock updated to ${newQty}`);
    closeModal(); renderInventory();
  };
}
