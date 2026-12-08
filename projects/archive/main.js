const $ = s => document.querySelector(s);
const app = $('#app');

const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toLocaleDateString('en-CA');
const pretty = d => new Date(d + 'T00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
const dmy = d => d.split('-').reverse().join('/');

const dbReady = new Promise((res, rej) => {
  const r = indexedDB.open('archive', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('photos', { keyPath: 'id', autoIncrement: true });
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});

const store = async (mode, fn) => {
  const db = await dbReady;
  return new Promise((res, rej) => {
    const t = db.transaction('photos', mode);
    const req = fn(t.objectStore('photos'));
    t.oncomplete = () => res(req.result);
    t.onerror = () => rej(t.error);
  });
};

const src = p => URL.createObjectURL(p.blob);
const slot = '<a class="tile ph" href="#today" aria-label="Add a photo"></a>';
const tile = p =>
  `<a class="tile" href="#day-${p.date}"><img src="${src(p)}" alt="${esc(p.caption)}"><span>${esc(p.caption || pretty(p.date))}</span><time>${dmy(p.date)}</time></a>`;

let query = '';
let more = 0;

function home(photos) {
  const list = query
    ? photos.filter(p => `${p.caption} ${p.date} ${pretty(p.date)}`.toLowerCase().includes(query))
    : photos;

  if (query && !list.length) {
    app.innerHTML = '<p class="empty">No matches.</p>';
    return;
  }

  const [hero, ...rest] = list;
  const small = rest.slice(0, 9).map(tile).join('') + slot.repeat(query ? 0 : 9 - Math.min(rest.length, 9));
  const extra = rest.slice(9, 9 + more).map(tile).join('');

  app.innerHTML =
    `<div class="grid"><div class="hero">${hero ? tile(hero) : slot}</div><div class="small">${small}</div></div>` +
    (extra ? `<div class="extra">${extra}</div>` : '') +
    (rest.length > 9 + more ? '<button class="btn" id="more">More</button>' : '');

  if ($('#more')) $('#more').onclick = () => { more += 12; render(); };
}

function day(date, photos) {
  const live = date === today();
  const mine = photos.filter(p => p.date === date).reverse();

  app.innerHTML = `
    <section class="day">
      <h2>${pretty(date)}</h2>
      ${live ? `<form id="up">
        <input type="file" id="files" accept="image/*" multiple required>
        <input id="cap" placeholder="Caption">
        <button class="btn">Add photos</button>
      </form>` : ''}
      <div class="photos">${mine.map(p => `
        <figure>
          <img src="${src(p)}" alt="${esc(p.caption)}">
          <figcaption>${live
            ? `<input class="cap" data-id="${p.id}" value="${esc(p.caption)}" placeholder="Caption"><button data-del="${p.id}">Delete</button>`
            : esc(p.caption)}</figcaption>
        </figure>`).join('') || '<p class="empty">No photos this day.</p>'}
      </div>
      <a class="btn" href="#home">Back</a>
    </section>`;

  if (!live) return;

  $('#up').onsubmit = async e => {
    e.preventDefault();
    const caption = $('#cap').value;
    for (const [i, blob] of [...$('#files').files].entries()) {
      await store('readwrite', s => s.put({ date, ts: Date.now() + i, caption, blob }));
    }
    render();
  };

  document.querySelectorAll('.cap').forEach(input => input.onchange = () => {
    const p = mine.find(x => x.id === +input.dataset.id);
    p.caption = input.value;
    store('readwrite', s => s.put(p));
  });

  document.querySelectorAll('[data-del]').forEach(btn => btn.onclick = async () => {
    if (!confirm('Delete this photo?')) return;
    await store('readwrite', s => s.delete(+btn.dataset.del));
    render();
  });
}

async function render() {
  const h = location.hash.slice(1) || 'home';
  if (h === 'today') { location.hash = '#day-' + today(); return; }
  const photos = (await store('readonly', s => s.getAll())).sort((a, b) => b.ts - a.ts);
  window.scrollTo(0, 0);
  h.startsWith('day-') ? day(h.slice(4), photos) : home(photos);
}

$('#searchBtn').onclick = () => {
  const bar = $('#searchBar');
  bar.hidden = !bar.hidden;
  if (!bar.hidden) $('#q').focus();
};
$('#searchBar').onsubmit = e => e.preventDefault();
$('#q').oninput = e => {
  query = e.target.value.trim().toLowerCase();
  more = 0;
  if (location.hash && location.hash !== '#home') location.hash = '#home';
  else render();
};
document.querySelectorAll('.home').forEach(a => a.onclick = () => {
  query = '';
  more = 0;
  $('#q').value = '';
  $('#searchBar').hidden = true;
  render();
});

function midnight() {
  const n = new Date();
  n.setHours(24, 0, 1, 0);
  setTimeout(() => { render(); midnight(); }, n - new Date());
}

window.onhashchange = render;
render();
midnight();
