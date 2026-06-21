/* Vibex DB remap (v2): point this build at the new Supabase, mapped like Rival V10.
   - Rewrites old project host -> new host + forces new anon key on Supabase calls.
   - Remaps the legacy Edge Function /functions/v1/validate-license to the new
     RPC /rest/v1/rpc/validate_license (path + body), the way v10 calls it.
   Loads before content.js / sidepanel.js. Lovable calls untouched. */
(() => {
  'use strict';
  if (window.__VIBEX_DB_REMAP__) return;
  window.__VIBEX_DB_REMAP__ = true;

  const OLD = 'tvttbagljqbkcobruwnl.supabase.co';
  const NEW = 'esxzhllydbpqllzhbypu.supabase.co';
  const BASE = 'https://' + NEW;
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzeHpobGx5ZGJwcWxsemhieXB1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4NDI3NjUsImV4cCI6MjA5NjQxODc2NX0.9SLhf8Aai1rAT5vzSKytzbSRszLQJt4D2Xq75u4yMdE';
  const RPC_VALIDATE = BASE + '/rest/v1/rpc/validate_license';

  const rw = u => (typeof u === 'string' && u.indexOf(OLD) !== -1) ? u.split(OLD).join(NEW) : u;
  const touches = u => typeof u === 'string' && (u.indexOf(OLD) !== -1 || u.indexOf(NEW) !== -1);
  const isValidate = u => typeof u === 'string' && u.indexOf('validate-license') !== -1;

  const of = globalThis.fetch && globalThis.fetch.bind(globalThis);

  function storedDeviceId() {
    return new Promise(res => {
      try { chrome.storage.local.get(['ql_hw_fingerprint', 'ql_device_id'], d => res((d && (d.ql_hw_fingerprint || d.ql_device_id)) || '')); }
      catch (_) { res(''); }
    });
  }

  // Reissue the legacy Edge Function validate call as the new RPC (like v10).
  async function validateViaRpc(origBody) {
    let b = {};
    try { b = typeof origBody === 'string' ? JSON.parse(origBody) : (origBody || {}); } catch (_) {}
    const license_key = b.license_key || b.licenseKey || b.key || b.licenca || b.license || '';
    let device_id = b.device_id || b.deviceId || b.fingerprint || b.hwid || b.hw_fingerprint || b.device || '';
    if (!device_id) device_id = (await storedDeviceId()) || 'unknown-device';
    const session_id = b.session_id || b.sessionId || null;
    const rpcBody = JSON.stringify({ license_key, device_id, session_id, heartbeat: !!b.heartbeat });
    let data = null, status = 200;
    try {
      const r = await of(RPC_VALIDATE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': KEY, 'Authorization': 'Bearer ' + KEY },
        body: rpcBody
      });
      status = r.status;
      try { data = await r.json(); } catch (_) { data = null; }
    } catch (e) {
      data = { valid: false, success: false, message: 'validate RPC failed: ' + (e && e.message) };
    }
    if (data && typeof data === 'object') {
      const ok = data.valid === true || data.success === true || data.is_valid === true || data.active === true;
      // normalize so any field the UI checks is present
      data.valid = ok; data.success = ok; data.is_valid = ok; data.active = ok; data.is_active = ok; data.licensed = ok;
      if (!data.message && !ok) data.message = data.reason || 'License inválida';
    }
    return new Response(JSON.stringify(data || { valid: false, success: false }), {
      status: 200, headers: { 'Content-Type': 'application/json' }
    });
  }

  // ---- fetch ----
  if (of) {
    globalThis.fetch = async function (input, init) {
      try {
        let url = typeof input === 'string' ? input : (input && input.url) || '';
        url = rw(url);
        // legacy validate Edge Function -> new RPC
        if (isValidate(url)) {
          let body = init && init.body;
          if (body == null && input && typeof input !== 'string' && input.clone) { try { body = await input.clone().text(); } catch (_) {} }
          return await validateViaRpc(body);
        }
        // generic Supabase host/key remap
        const hit = touches(typeof input === 'string' ? input : url);
        if (typeof input === 'string') input = url;
        else if (input && input.url && input.url.indexOf(OLD) !== -1) input = new Request(rw(input.url), input);
        if (hit) {
          init = Object.assign({}, init);
          const h = new Headers((init.headers) || (typeof input !== 'string' && input.headers) || {});
          h.set('apikey', KEY);
          h.set('authorization', 'Bearer ' + KEY);
          init.headers = h;
        }
      } catch (_) {}
      return of(input, init);
    };
  }

  // ---- XMLHttpRequest (host/key remap; validate is normally fetch) ----
  const X = globalThis.XMLHttpRequest;
  if (X) {
    const open = X.prototype.open, setH = X.prototype.setRequestHeader;
    X.prototype.open = function (m, u, ...r) {
      this.__sb = touches(String(u || ''));
      return open.call(this, m, rw(String(u || '')), ...r);
    };
    X.prototype.setRequestHeader = function (k, v) {
      if (this.__sb) {
        if (/^apikey$/i.test(k)) v = KEY;
        else if (/^authorization$/i.test(k)) v = 'Bearer ' + KEY;
      }
      return setH.call(this, k, v);
    };
  }
  try { console.log('[Vibex db-remap] v2 active -> ' + NEW + ' (validate-license -> RPC validate_license)'); } catch (_) {}
})();
