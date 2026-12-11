/* Tumbleweed Gulch link between the TV and phone guns.
   Uses a Supabase Realtime broadcast channel per room; add ?local to the URL to use a
   same-browser BroadcastChannel instead (for testing two tabs on one computer). */
(function () {
  const SB_URL = 'https://epvpekylasvxoipxyvku.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwdnBla3lsYXN2eG9pcHh5dmt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0NjI2NjcsImV4cCI6MjExMTAzODY2N30.nlAMfLhBpIDZEyjGAinOpav4gvtY4oklumw3eGT_qAw';
  const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  let client = null;

  function newCode() { let s = ''; for (let i = 0; i < 4; i++) s += LETTERS[Math.floor(Math.random() * LETTERS.length)]; return s; }
  function cleanCode(s) { return String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); }
  function isLocal() { return new URLSearchParams(location.search).has('local'); }

  /* open(room, onMessage, onStatus) -> {send(msg), close()}; onStatus('live' | 'connecting' | 'offline') */
  function open(room, onMsg, onStatus) {
    const name = 'tg-' + room;
    if (isLocal() || !window.supabase || !window.WebSocket) {
      if (!window.BroadcastChannel) { onStatus('offline'); return {send() {}, close() {}}; }
      const bc = new BroadcastChannel(name);
      bc.onmessage = e => { try { onMsg(e.data); } catch (err) { console.error(err); } };
      setTimeout(() => onStatus('live'), 0);
      return {send: m => bc.postMessage(m), close: () => bc.close()};
    }
    if (!client) client = window.supabase.createClient(SB_URL, SB_KEY, {auth: {persistSession: false, autoRefreshToken: false}});
    let ch = null, closed = false, retry = 0;
    function connect() {
      onStatus('connecting');
      ch = client.channel(name, {config: {broadcast: {self: false, ack: false}}});
      ch.on('broadcast', {event: 'm'}, ({payload}) => { try { onMsg(payload); } catch (err) { console.error(err); } });
      ch.subscribe(st => {
        if (st === 'SUBSCRIBED') { retry = 0; onStatus('live'); }
        else if ((st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' || st === 'CLOSED') && !closed) {
          onStatus('offline'); try { client.removeChannel(ch); } catch (e) {}
          setTimeout(() => { if (!closed) connect(); }, Math.min(8000, 1000 * (++retry)));
        }
      });
    }
    connect();
    return {
      send: m => { if (ch) ch.send({type: 'broadcast', event: 'm', payload: m}).catch(() => {}); },
      close: () => { closed = true; if (ch) client.removeChannel(ch); }
    };
  }
  window.TGNet = {open, newCode, cleanCode, isLocal};
})();
