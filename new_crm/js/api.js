const API = {
  async fetchAll() {
    const user = fbAuth.currentUser;
    if (!user) return;
    try {
      const profileSnap = await fbDb.collection('app_users').doc(user.uid).get();
      let profile = profileSnap.exists ? profileSnap.data() : null;

      if (!profile) {
        const urlParams = new URLSearchParams(window.location.search);
        const inviteId = urlParams.get('invite');
        let compId, role;

        if (inviteId && inviteId !== 'true') {
          compId = inviteId;
          role = 'staff';
        } else {
          compId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : genId();
          await fbDb.collection('companies').doc(compId).set({ id: compId, name: 'Dawuelihle CRM' });
          role = 'admin';
        }

        profile = {
          id: user.uid,
          company_id: compId,
          role: role,
          display_name: user.displayName || user.email.split('@')[0],
          email: user.email
        };
        await fbDb.collection('app_users').doc(user.uid).set(profile);
      }
      DB.currentUser = profile;

      const companyId = profile.company_id;
      const isAdmin = profile.role === 'admin';
      const isManager = profile.role === 'manager' || isAdmin;
      
      const collections = ['clients', 'items', 'deals', 'quotes', 'invoices', 'job_cards', 'teams', 'app_users', 'expenses', 'inventory', 'client_notes'];
      if (isAdmin) {
        collections.push('audit_log');
      }
      if (isManager) {
        collections.push('recurring_invoices');
      }
      // payslips are handled specially

      const snapshots = await Promise.all(
        collections.map(col => {
          if (col === 'app_users') return fbDb.collection(col).get();
          return fbDb.collection(col).where('company_id', '==', companyId).get();
        })
      );

      const dataMap = {};
      collections.forEach((col, i) => {
        dataMap[col] = snapshots[i].docs.map(d => d.data());
      });

      // Special handling for payslips
      if (isAdmin) {
        const paySnap = await fbDb.collection('payslips').where('company_id', '==', companyId).get();
        dataMap.payslips = paySnap.docs.map(d => d.data());
      } else {
        const paySnap = await fbDb.collection('payslips').where('company_id', '==', companyId).where('employee_id', '==', user.uid).get();
        dataMap.payslips = paySnap.docs.map(d => d.data());
      }

      const settSnap = await fbDb.collection('settings').doc(companyId).get();
      if (settSnap.exists) {
        const rawSett = settSnap.data() || {};
        DB.settings = typeof migrateSettings === 'function' ? migrateSettings(rawSett) : { ...DB.settings, ...rawSett };
      } else {
        const defSett = typeof migrateSettings === 'function' 
          ? migrateSettings({ ...DB.settings, id: companyId, company_id: companyId })
          : { ...DB.settings, id: companyId, company_id: companyId };
        await fbDb.collection('settings').doc(companyId).set(defSett);
        DB.settings = defSett;
      }
      try { localStorage.setItem('dawuelihle_settings_backup', JSON.stringify(DB.settings)); } catch(e){}

      DB.clients = dataMap.clients || [];
      DB.deals = dataMap.deals || [];
      DB.quotes = dataMap.quotes || [];
      DB.invoices = dataMap.invoices || [];
      DB.job_cards = dataMap.job_cards || [];
      DB.payslips = dataMap.payslips || [];
      DB.teams = dataMap.teams || [];
      DB.users = dataMap.app_users || [];
      DB.expenses = dataMap.expenses || [];
      DB.inventory = dataMap.inventory || [];
      DB.client_notes = dataMap.client_notes || [];
      DB.audit_log = (dataMap.audit_log || []).sort((a, b) => (b.ts || '').localeCompare(a.ts || ''));
      DB.recurring_invoices = dataMap.recurring_invoices || [];

      if (!dataMap.items?.length) {
        const batch = fbDb.batch();
        DB.items.forEach(x => {
          const itemWithCo = { ...x, company_id: companyId };
          batch.set(fbDb.collection('items').doc(x.id), itemWithCo);
        });
        await batch.commit();
      } else {
      DB.items = dataMap.items;
      }

      /* ── Auto-flag overdue invoices ─────────────────────── */
      const todayStr = new Date().toISOString().slice(0, 10);
      const overdueUpdates = [];
      DB.invoices.forEach(inv => {
        if (inv.status !== 'Paid' && inv.due_date && inv.due_date < todayStr && inv.status !== 'Overdue') {
          inv.status = 'Overdue';
          overdueUpdates.push(
            fbDb.collection('invoices').doc(inv.id).set({ status: 'Overdue' }, { merge: true })
          );
        }
      });
      if (overdueUpdates.length) {
        await Promise.all(overdueUpdates);
        toast(`${overdueUpdates.length} invoice${overdueUpdates.length > 1 ? 's are' : ' is'} overdue`, 'danger');
      }

      /* ── Auto-run Recurring Invoices ────────────────── */
      const lastRunKey = `recurring_last_run_${companyId}`;
      const lastRun = localStorage.getItem(lastRunKey);
      if (lastRun !== todayStr) {
        localStorage.setItem(lastRunKey, todayStr);

        let newCount = 0;
        for (const ri of DB.recurring_invoices) {
          if (!ri.next_due || ri.next_due > todayStr || ri.paused) continue;
          const newInv = { ...ri.template, id: genId(), created_at: todayStr, status: 'Unpaid', doc_num: nextDocNum('INV') };
          await fbDb.collection('invoices').doc(newInv.id).set({ ...newInv, company_id: companyId });
          DB.invoices.push(newInv);
          // Advance next due date
          const nextDate = new Date(ri.next_due);
          if (ri.frequency === 'weekly') nextDate.setDate(nextDate.getDate() + 7);
          else nextDate.setMonth(nextDate.getMonth() + 1);
          ri.next_due = nextDate.toISOString().slice(0, 10);
          await fbDb.collection('recurring_invoices').doc(ri.id).set({ next_due: ri.next_due }, { merge: true });
          newCount++;
        }
        if (newCount > 0) toast(`${newCount} recurring invoice${newCount > 1 ? 's' : ''} auto-created`, 'info');
      }

      /* ── Auto-send overdue email reminders ─────────── */
      const reminderKey = `email_reminder_last_${companyId}`;
      const lastReminder = localStorage.getItem(reminderKey);
      if (lastReminder !== todayStr) {
        localStorage.setItem(reminderKey, todayStr);
        const overdueInvs = DB.invoices.filter(inv =>
          inv.status === 'Overdue' && inv.client_id
        );
        for (const inv of overdueInvs.slice(0, 5)) { // cap at 5 per day
          const client = DB.clients.find(c => c.id === inv.client_id);
          if (!client?.email) continue;
          const dueDate = inv.due_date || '';
          const daysPast = dueDate ? Math.floor((new Date(todayStr) - new Date(dueDate)) / 86400000) : 0;
          if (![7, 14, 30].includes(daysPast)) continue;
          const docNum = inv.doc_num || `INV-${inv.id.substr(0,6).toUpperCase()}`;
          fetch('https://crm.dawuelihle.co.za/send_email.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              to_email: client.email,
              to_name: client.name,
              subject: `Friendly Reminder: ${docNum} is overdue`,
              message: `Dear ${client.name},\n\nThis is a friendly reminder that ${docNum} for ${cur(sumLI(inv.line_items))} is now ${daysPast} days overdue.\n\nPlease contact us to arrange payment.\n\nKind regards,\n${DB.settings.name}`
            })
          }).catch(() => {});
        }
      }


    } catch (err) {
      console.error(err);
      toast('Failed to load data from cloud', 'danger');
    }
  },
  async save(table, record) {
    record.company_id = DB.currentUser.company_id;

    const deepClean = obj => {
      if (Array.isArray(obj)) return obj.map(deepClean);
      if (obj !== null && typeof obj === 'object') {
        return Object.fromEntries(
          Object.entries(obj)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, deepClean(v)])
        );
      }
      return obj;
    };
    const cleanRecord = deepClean(record);

    try {
      if (table === 'settings') {
        const merged = typeof migrateSettings === 'function' ? migrateSettings(cleanRecord) : cleanRecord;
        await fbDb.collection('settings').doc(merged.company_id || cleanRecord.company_id).set(merged, { merge: true });
        DB.settings = merged;
        try { localStorage.setItem('dawuelihle_settings_backup', JSON.stringify(merged)); } catch(e){}
      } else {
        if (!cleanRecord.id) {
          cleanRecord.id = fbDb.collection(table).doc().id;
        }
        await fbDb.collection(table).doc(cleanRecord.id).set(cleanRecord, { merge: true });
        const dbKey = table === 'app_users' ? 'users' : table;
        const idx = DB[dbKey] ? DB[dbKey].findIndex(x => x.id === cleanRecord.id) : -1;
        if (idx > -1) DB[dbKey][idx] = cleanRecord;
        else if (DB[dbKey]) DB[dbKey].push(cleanRecord);
      }
    } catch (err) {
      toast(err.message, 'danger');
      throw err;
    }
  },
  async del(table, id) {
    try {
      await fbDb.collection(table).doc(id).delete();
      const dbKey = table === 'app_users' ? 'users' : table;
      if (DB[dbKey]) DB[dbKey] = DB[dbKey].filter(x => x.id !== id);
    } catch (err) {
      toast(err.message, 'danger');
      throw err;
    }
  }
};
