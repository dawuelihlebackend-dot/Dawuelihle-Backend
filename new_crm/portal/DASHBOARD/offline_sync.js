/**
 * offline_sync.js — Offline Queue for Employee Portal
 *
 * Uses IndexedDB to queue Firestore writes that fail when offline.
 * On reconnection, the queue is flushed automatically.
 *
 * Usage:
 *   queueOfflineWrite(collection, docId, data)  — queue a write
 *   syncOfflineQueue()                           — manually trigger sync
 */

const OQ_DB_NAME = 'portal-offline-queue';
const OQ_DB_VERSION = 1;
const OQ_STORE = 'writes';

/* ── Open / upgrade IndexedDB ──────────────────────────────── */
function _openOfflineDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(OQ_DB_NAME, OQ_DB_VERSION);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(OQ_STORE)) {
        db.createObjectStore(OQ_STORE, { keyPath: '_qid', autoIncrement: true });
      }
    };
    req.onsuccess = e => resolve(e.target.result);
    req.onerror  = e => reject(e.target.error);
  });
}

/* ── Queue a Firestore write for later ─────────────────────── */
async function queueOfflineWrite(collection, docId, data) {
  try {
    const db = await _openOfflineDB();
    const tx = db.transaction(OQ_STORE, 'readwrite');
    tx.objectStore(OQ_STORE).add({ collection, docId, data, ts: new Date().toISOString() });
    console.log(`[Offline] Queued write to ${collection}/${docId}`);
  } catch (err) {
    console.error('[Offline] Failed to queue write:', err);
  }
}

/* ── Flush the queue when online ───────────────────────────── */
async function syncOfflineQueue() {
  if (!navigator.onLine) return;

  // Require Firestore to be available (portal may load before firebase)
  if (typeof fbDb === 'undefined') return;

  try {
    const db = await _openOfflineDB();
    const tx = db.transaction(OQ_STORE, 'readwrite');
    const store = tx.objectStore(OQ_STORE);

    const allReq = store.getAll();
    allReq.onsuccess = async () => {
      const items = allReq.result;
      if (!items.length) return;

      console.log(`[Offline] Syncing ${items.length} queued write(s)...`);
      let synced = 0;

      for (const item of items) {
        try {
          await fbDb.collection(item.collection).doc(item.docId).set(item.data, { merge: true });
          // Remove from queue on success
          const delDb = await _openOfflineDB();
          delDb.transaction(OQ_STORE, 'readwrite').objectStore(OQ_STORE).delete(item._qid);
          synced++;
        } catch (err) {
          console.error(`[Offline] Failed to sync ${item.collection}/${item.docId}:`, err);
        }
      }

      if (synced > 0 && typeof toast === 'function') {
        toast(`Synced ${synced} offline action${synced > 1 ? 's' : ''} with server`, 'success');
      }
    };
  } catch (err) {
    console.error('[Offline] Failed to process queue:', err);
  }
}

/* ── Connectivity listeners ────────────────────────────────── */
window.addEventListener('online', () => {
  console.log('[Offline] Connection restored — syncing...');
  syncOfflineQueue();
});

document.addEventListener('DOMContentLoaded', () => {
  // Attempt sync if page loaded from SW cache but network is now available
  if (navigator.onLine) syncOfflineQueue();
});
