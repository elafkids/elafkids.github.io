// Remote catalog: merge Elaf Kids Studio uploads (Supabase) into the local VIDEOS list.
// Dispatches 'ek-catalog' when done (or on failure, so pages never hang).
(async () => {
  try {
    const res = await fetch(SUPA_URL + '/rest/v1/videos?select=*&order=created_at.desc', {
      headers: { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY }
    });
    if (res.ok) {
      const rows = await res.json();
      rows.forEach(r => {
        if (VIDEOS.find(v => v.id === r.id)) return;
        VIDEOS.push({
          id: r.id, title: r.title, desc: r.descr || '', cat: r.cat || 'حواديت إيلاف',
          dur: r.dur || '', src: r.src, short: r.short_src || r.src,
          thumb: r.thumb || '', badge: r.badge || '',
          published: r.published || '', age: r.age || '3-8', views: r.views || 0
        });
      });
    }
  } catch (e) {}
  document.dispatchEvent(new Event('ek-catalog'));
})();
