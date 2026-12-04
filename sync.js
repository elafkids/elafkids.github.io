// Elaf Kids cloud sync (Phase 5): parent account on Supabase, per-user RLS
EK.acct = JSON.parse(localStorage.getItem('ek-acct') || 'null');
EK.kids = JSON.parse(localStorage.getItem('ek-kids') || '[]');
EK.activeKid = localStorage.getItem('ek-active-kid') || '';
const SYNC_KEYS = ['likes', 'hist', 'pos', 'later', 'pls', 'viewed', 'parent'];
let pushT = null, pullDone = false;

async function acctFetch(path, opts = {}, retried) {
  const res = await fetch(SUPA_URL + path, {
    ...opts,
    headers: {
      apikey: SUPA_KEY,
      Authorization: 'Bearer ' + (EK.acct ? EK.acct.access_token : SUPA_KEY),
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    }
  });
  if (res.status === 401 && EK.acct && EK.acct.refresh_token && !retried) {
    const r = await fetch(SUPA_URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: EK.acct.refresh_token })
    });
    if (r.ok) {
      const t = await r.json();
      EK.acct.access_token = t.access_token;
      EK.acct.refresh_token = t.refresh_token;
      localStorage.setItem('ek-acct', JSON.stringify(EK.acct));
      return acctFetch(path, opts, true);
    }
    // refresh failed: sign out locally, keep local data
    EK.acct = null; localStorage.removeItem('ek-acct');
    throw new Error('انتهت الجلسة.. سجّل دخولك تاني');
  }
  return res;
}

function collectState() {
  const state = { updatedAt: Date.now() };
  // Store per-child data with kid prefix
  const kid = EK.activeKid || '_shared';
  SYNC_KEYS.forEach(k => { state[kid + ':' + k] = EK[k]; });
  state.kids = EK.kids;
  state.activeKid = EK.activeKid;
  return state;
}

EK.cloudPush = function () {
  if (!EK.acct) return;
  clearTimeout(pushT);
  pushT = setTimeout(async () => {
    const state = collectState();
    try {
      await acctFetch('/rest/v1/user_state', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify({ user_id: EK.acct.user.id, state, updated_at: new Date().toISOString() })
      });
      localStorage.setItem('ek-sync-ts', '' + state.updatedAt);
      document.dispatchEvent(new CustomEvent('ek-synced'));
    } catch (e) { /* offline: local data is the fallback */ }
  }, 1500);
};

EK.cloudPull = async function (force) {
  if (!EK.acct || (pullDone && !force)) return false;
  pullDone = true;
  try {
    const res = await acctFetch('/rest/v1/user_state?select=state');
    if (!res.ok) return false;
    const rows = await res.json();
    const st = rows[0] && rows[0].state;
    if (!st || !st.updatedAt) return false;
    if (st.updatedAt <= +(localStorage.getItem('ek-sync-ts') || 0)) return false;
    // Restore per-child data with merge for objects
    const kid = st.activeKid || '_shared';
    SYNC_KEYS.forEach(k => {
      const key = kid + ':' + k;
      if (st[key]) {
        // For objects like likes/hist, merge cloud into local (local wins for same keys)
        if (typeof st[key] === 'object' && !Array.isArray(st[key])) {
          EK[k] = Object.assign({}, st[key], EK[k]);
        } else {
          EK[k] = st[key];
        }
        EK._saveRaw(k);
      }
    });
    if (st.kids) { EK.kids = st.kids; localStorage.setItem('ek-kids', JSON.stringify(st.kids)); }
    EK.activeKid = st.activeKid || '';
    localStorage.setItem('ek-active-kid', EK.activeKid);
    localStorage.setItem('ek-sync-ts', '' + st.updatedAt);
    return true;
  } catch (e) { return false; }
};

// hook every save so any change syncs up
const _ekSave = EK.save.bind(EK);
EK.save = function (k) { _ekSave(k); EK.cloudPush(); };
EK._saveRaw = function (k) { _ekSave(k); };

// pull newer state on page load; reload once if it changed things
EK.cloudPull().then(changed => {
  if (changed && !sessionStorage.getItem('ek-reloaded')) {
    sessionStorage.setItem('ek-reloaded', '1');
    location.reload();
  }
});
