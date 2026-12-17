/* ==========================================================
   Portfolio renderer
   You should not need to edit this file to update content.
   All text, links and images come from the files in /content.
   ========================================================== */

const CONTENT_FILES = ['profile', 'experience', 'projects', 'skills', 'achievements', 'certifications', 'education', 'metrics'];
// Written once a day by .github/workflows/github-data.yml. Optional: the site works without it.
const GITHUB_FILE = 'content/github.json';

/* ---------- Icons (inline SVG, no external requests) ---------- */
const stroke = (paths) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const fill = (d) => `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

const ICONS = {
  github: fill('M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3'),
  linkedin: fill('M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z'),
  hackerrank: stroke('<path d="M12 2l8.66 5v10L12 22l-8.66-5V7z"/><path d="M9.5 8v8M14.5 8v8M9.5 12h5"/>'),
  trailblazer: stroke('<path d="M17.5 19H8a5 5 0 1 1 .9-9.92A6 6 0 0 1 20 11.5a3.75 3.75 0 0 1-2.5 7.5z"/>'),
  email: stroke('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  website: stroke('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>'),
  code: stroke('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
  database: stroke('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>'),
  spark: stroke('<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M19 3v4M17 5h4"/>'),
  layers: stroke('<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>'),
  chart: stroke('<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>'),
  cpu: stroke('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'),
  tools: stroke('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>'),
  trophy: stroke('<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>'),
  book: stroke('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
  star: stroke('<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>'),
  award: stroke('<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>'),
  external: stroke('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
  download: stroke('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
  details: stroke('<path d="M4 6h16M4 12h10M4 18h7"/>'),
  sun: stroke('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  moon: stroke('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),
  menu: stroke('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  close: stroke('<path d="M18 6 6 18M6 6l12 12"/>'),
  arrowUp: stroke('<path d="m18 15-6-6-6 6"/>'),
  pin: stroke('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
  copy: stroke('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  check: stroke('<path d="M20 6 9 17l-5-5"/>'),
  grad: stroke('<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
  search: stroke('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  briefcase: stroke('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
};
const icon = (name) => ICONS[name] || ICONS.code;

/* Visual style for each project category (cover art when there is no screenshot) */
const CATEGORY_STYLE = {
  'AI & Agents': { icon: 'spark', c1: '#8b5cf6', c2: '#2dd4bf' },
  'Data & BI': { icon: 'chart', c1: '#f5b14c', c2: '#38bdf8' },
  'Machine Learning': { icon: 'cpu', c1: '#38bdf8', c2: '#22c55e' },
  'Full-Stack': { icon: 'code', c1: '#a855f7', c2: '#f5b14c' },
  Other: { icon: 'code', c1: '#f472b6', c2: '#2dd4bf' },
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u = '') => (/^(https?:|mailto:|tel:|\/|\.|assets\/|#)/i.test(u.trim()) ? esc(u.trim()) : '');
const extLink = (u) => (/^https?:/i.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '');
const setAll = (attr, fn) => $$(`[${attr}]`).forEach(fn);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

async function loadContent() {
  const entries = await Promise.all(
    CONTENT_FILES.map(async (name) => {
      const res = await fetch(`content/${name}.json`, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`Could not load content/${name}.json (${res.status})`);
      try {
        return [name, await res.json()];
      } catch (err) {
        throw new Error(`content/${name}.json has a formatting mistake: ${err.message}`);
      }
    })
  );
  return Object.fromEntries(entries);
}

async function loadGithub() {
  try {
    const res = await fetch(GITHUB_FILE, { cache: 'no-cache' });
    return res.ok ? await res.json() : null;
  } catch { return null; }
}

/* "3 days ago" style dates */
function timeAgo(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (!Number.isFinite(s)) return '';
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [name, secs] of units) {
    const n = Math.floor(s / secs);
    if (n >= 1) return `${n} ${name}${n > 1 ? 's' : ''} ago`;
  }
  return 'just now';
}
const repoName = (url = '') => (url.match(/github\.com\/[^/]+\/([^/#?]+)/i) || [])[1] || '';
const LANG_COLOR = { Python: '#3572A5', JavaScript: '#f1e05a', TypeScript: '#3178c6', 'Jupyter Notebook': '#DA5B0B', R: '#198CE7', HTML: '#e34c26' };

/* ---------- Section renderers ---------- */
function renderProfile(p, projects) {
  document.title = `${p.name} | ${p.headline}`;
  setAll('data-name', (el) => (el.textContent = p.name));
  setAll('data-initials', (el) => (el.textContent = p.initials || p.name.split(' ').map((w) => w[0]).join('')));
  $('[data-headline]').textContent = p.headline;
  $('[data-intro]').textContent = p.intro;
  const openTo = $('[data-open-to]');
  if (p.openTo) openTo.textContent = p.openTo; else openTo.remove();
  $('[data-location]').innerHTML = p.location ? `${icon('pin')} ${esc(p.location)}` : '';
  $('[data-year]').textContent = new Date().getFullYear();

  $('[data-avatar]').innerHTML = p.photo
    ? `<img src="${safeUrl(p.photo)}" alt="Photo of ${esc(p.name)}" width="340" height="340">`
    : `<div class="monogram" role="img" aria-label="${esc(p.name)}"><span>${esc(p.initials)}</span></div>`;

  $('[data-about]').innerHTML = (p.about || []).map((para) => `<p>${esc(para)}</p>`).join('');

  const visibleProjects = projects.filter((x) => x.show !== false).length;
  $('[data-highlights]').innerHTML = (p.highlights || [])
    .map((h) => {
      const value = h.value === 'auto' ? `${visibleProjects}+` : h.value;
      return `<div class="card stat"><p class="stat-value gradient-text">${esc(value)}</p><p class="stat-label">${esc(h.label)}</p></div>`;
    })
    .join('');

  const socials = (p.socials || []).filter((s) => s.url);
  const socialHtml = socials
    .map((s) => `<li><a href="${safeUrl(s.url)}"${extLink(s.url)} aria-label="${esc(s.name)}" title="${esc(s.name)}">${icon(s.icon)}</a></li>`)
    .join('');
  setAll('data-socials', (el) => (el.innerHTML = socialHtml));

  // Resume
  const r = p.resume || {};
  if (r.file) {
    setAll('data-resume-download', (el) => (el.href = r.file));
    setAll('data-resume-view', (el) => (el.href = r.file));
    $('[data-resume-frame]').src = `${r.file}#view=FitH`;
  } else {
    // No public resume yet: hide the section and every resume button
    $('#resume')?.setAttribute('hidden', '');
    $$('.nav-resume, [data-resume-download], [data-resume-view]').forEach((el) => el.setAttribute('hidden', ''));
  }
  $('[data-resume-updated]').textContent = r.updated ? `Last updated: ${r.updated}` : '';

  renderContact(p, socials);
}

/* ---------- Hero notebook ---------- */
// Light syntax colouring for the short Python snippets in the notebook
function highlightPy(code) {
  return esc(code)
    .replace(/(&#39;.*?&#39;|&quot;.*?&quot;)/g, '<span class="tk-str">$1</span>')
    .replace(/\b(from|import|True|False|None)\b(?![^<]*<\/span>)/g, '<span class="tk-kw">$1</span>')
    .replace(/(?<![\w#])(\d+(?:\.\d+)?)\b(?![^<]*<\/span>)/g, '<span class="tk-num">$1</span>')
    .replace(/\b([a-z_]\w*)\.([a-z_]\w*)\b(?![^<]*<\/span>)/gi, '$1.<span class="tk-fn">$2</span>');
}

function renderNotebook(cells = []) {
  const box = $('[data-notebook]');
  if (!box || !cells.length) { box?.closest('.notebook')?.remove(); return; }
  box.innerHTML = cells
    .map(
      (c, i) => `
      <div class="nb-cell" data-cell>
        <div class="nb-in"><span class="nb-n">In [${i + 1}]:</span><code data-code="${esc(c.code)}">${highlightPy(c.code)}</code></div>
        ${c.out ? `<div class="nb-out"><span class="nb-n">Out[${i + 1}]:</span><code>${highlightPy(c.out)}</code></div>` : ''}
      </div>`
    )
    .join('');
  if (reducedMotion) return;

  // "Run" the cells one after another: type the code, then show the output
  const kernel = $('[data-kernel]');
  const cellEls = $$('[data-cell]', box);
  cellEls.forEach((el) => el.classList.add('pending'));
  const run = async () => {
    kernel.textContent = 'Python 3 · busy';
    $('.notebook').classList.add('busy');
    for (const el of cellEls) {
      el.classList.remove('pending');
      el.classList.add('running');
      const code = $('[data-code]', el);
      const text = code.dataset.code;
      for (let i = 1; i <= text.length; i++) {
        code.textContent = text.slice(0, i);
        await new Promise((r) => setTimeout(r, 22 + Math.random() * 30));
      }
      code.innerHTML = highlightPy(text);
      await new Promise((r) => setTimeout(r, 260));
      el.classList.remove('running');
      el.classList.add('done');
    }
    kernel.textContent = 'Python 3 · idle';
    $('.notebook').classList.remove('busy');
  };
  setTimeout(run, 700);
}

function renderLatestCommit(gh) {
  const foot = $('[data-latest-commit]');
  const c = gh?.latestCommit;
  if (!foot) return;
  if (!c) { foot.remove(); return; }
  foot.innerHTML = `<span class="nb-label">latest commit</span>
    <a href="${safeUrl(c.url)}" target="_blank" rel="noopener noreferrer"><code>${esc(c.sha)}</code></a>
    <span class="nb-repo">${esc(c.repo)}</span><span class="muted">· ${esc(timeAgo(c.date))}</span>`;
  foot.title = c.message;
}

/* ---------- Evals report & GitHub activity ---------- */
function renderEvals(m) {
  const box = $('[data-evals]');
  const rows = m?.results || [];
  if (!rows.length) { box.closest('section').querySelector('.section-head').remove(); box.remove(); return; }
  const width = 46;
  box.innerHTML = `
    <div class="er-bar"><span class="er-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>evals/report.txt</span></div>
    <div class="er-body">
      <p class="er-cmd"><span class="prompt">$</span> python -m evals.report --all-projects</p>
      <p class="er-meta muted">collected ${rows.length} results from ${new Set(rows.map((r) => r.project)).size} projects</p>
      <ul class="er-list">
        ${rows
          .map((r) => {
            const id = `${r.project.toLowerCase().replace(/\s+ai$/, '').replace(/\W+/g, '')}::${r.test}`;
            const dots = '.'.repeat(Math.max(3, width - id.length));
            return `<li>
              <a class="er-row" href="${safeUrl(r.link)}" target="_blank" rel="noopener noreferrer" title="${esc(r.label)}: see the README">
                <span class="er-id">${esc(id)}</span><span class="er-dots-fill" aria-hidden="true">${dots}</span>
                <span class="er-val">${esc(r.value)}</span>${r.compare ? `<span class="er-cmp">(${esc(r.compare)})</span>` : ''}
              </a>
              <span class="er-label">${esc(r.label)}</span>
            </li>`;
          })
          .join('')}
      </ul>
      <p class="er-summary"><span>${rows.length} measured</span> · ${esc(m.note || '')}</p>
    </div>`;
}

function renderActivity(gh) {
  const c = gh?.contributions;
  const wrap = $('[data-activity]');
  if (!c?.days?.length || !wrap) return;
  wrap.hidden = false;
  $('[data-activity-updated]').textContent = `Live from GitHub · refreshed ${timeAgo(gh.generated)}`;
  const stats = [
    [c.total.toLocaleString('en-IN'), 'contributions in the last year'],
    [c.activeDays, 'active days'],
    [`${c.longestStreak} days`, 'longest streak'],
    [gh.publicRepos, 'public repositories'],
  ];
  $('[data-activity-stats]').innerHTML = stats
    .map(([v, l]) => `<div class="card stat"><p class="stat-value gradient-text">${esc(v)}</p><p class="stat-label">${esc(l)}</p></div>`)
    .join('');

  // Weeks run left to right, Sunday at the top, like GitHub's calendar
  const first = new Date(c.days[0].date + 'T00:00:00');
  const pad = first.getDay();
  const cells = Array(pad).fill('<i class="empty"></i>').concat(
    c.days.map((d) => `<i class="l${d.level}" title="${d.count} contribution${d.count === 1 ? '' : 's'} on ${new Date(d.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}"></i>`)
  );
  const months = [];
  let lastMonth = -1;
  for (let w = 0; w * 7 < cells.length; w++) {
    const day = c.days[Math.max(0, w * 7 - pad)];
    const m = new Date(day.date + 'T00:00:00').getMonth();
    if (m !== lastMonth) { months.push(`<span style="grid-column:${w + 1}">${new Date(day.date).toLocaleString('en', { month: 'short' })}</span>`); lastMonth = m; }
  }
  const map = $('[data-heatmap]');
  map.setAttribute('aria-label', `${c.total} GitHub contributions in the last year`);
  map.innerHTML = `<div class="hm-months">${months.join('')}</div><div class="hm-grid">${cells.join('')}</div>`;
  // On small screens, start at the most recent weeks
  const scroller = map.parentElement;
  requestAnimationFrame(() => (scroller.scrollLeft = scroller.scrollWidth));
}

function renderContact(p, socials) {
  const c = p.contact || {};
  $('[data-contact-message]').textContent = c.message || '';
  const cards = [];
  if (c.email) {
    cards.push(`
      <div class="card contact-card">
        <span class="ci">${icon('email')}</span>
        <a href="mailto:${esc(c.email)}" style="color:inherit;text-decoration:none"><span class="cl">Email</span><span class="cv">${esc(c.email)}</span></a>
        <button class="icon-btn copy" type="button" data-copy="${esc(c.email)}" aria-label="Copy email address">${icon('copy')}</button>
      </div>`);
  }
  if (c.phone) {
    cards.push(`<a class="card contact-card" href="tel:${esc(c.phone.replace(/\s/g, ''))}"><span class="ci">${icon('briefcase')}</span><span><span class="cl">Phone</span><span class="cv">${esc(c.phone)}</span></span></a>`);
  }
  socials
    .filter((s) => s.icon !== 'email')
    .forEach((s) => {
      const label = s.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
      cards.push(`<a class="card contact-card" href="${safeUrl(s.url)}"${extLink(s.url)}><span class="ci">${icon(s.icon)}</span><span><span class="cl">${esc(s.name)}</span><span class="cv">${esc(label)}</span></span></a>`);
    });
  if (c.location) cards.push(`<div class="card contact-card"><span class="ci">${icon('pin')}</span><span><span class="cl">Based in</span><span class="cv">${esc(c.location)}</span></span></div>`);
  $('[data-contact-cards]').innerHTML = cards.join('');

  const form = $('[data-contact-form]');
  if (c.formspreeEndpoint) {
    form.hidden = false;
    form.action = c.formspreeEndpoint;
    initContactForm(form, c.email);
  } else {
    // No form service configured: show a simple "email me" panel instead
    form.insertAdjacentHTML(
      'afterend',
      `<div class="card cta-panel reveal">
        ${c.email ? `<pre class="request" aria-hidden="true"><span class="rq-method">POST</span> /api/contact
{
  <span class="tk-str">"to"</span>: <span class="tk-str">"${esc(c.email)}"</span>,
  <span class="tk-str">"subject"</span>: <span class="tk-str">"Opportunity for Swarangi"</span>
}</pre>` : ''}
        <h3>Have an opportunity in mind?</h3>
        <p>Send me an email and I'll get back to you.</p>
        ${c.email ? `<a class="btn btn-primary" href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Hello Swarangi')}">${icon('email')} Email me</a>` : ''}
        ${p.resume?.file ? `<a class="btn btn-ghost" href="${safeUrl(p.resume.file)}" download>${icon('download')} Download resume</a>` : ''}
      </div>`
    );
    form.remove();
  }
}

function renderExperience(items) {
  $('[data-experience]').innerHTML = items
    .map(
      (e) => `
      <li class="timeline-item reveal">
        <article class="card timeline-card">
          <div class="timeline-top">
            <h3>${esc(e.role)}</h3>
            <span class="date-pill">${esc(e.start)} – ${esc(e.end)}</span>
          </div>
          <p class="timeline-meta"><strong>${esc(e.company)}</strong>${e.location ? ` · ${esc(e.location)}` : ''}${e.type ? ` · ${esc(e.type)}` : ''}</p>
          ${e.points?.length ? `<ul class="bullets">${e.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` : ''}
          ${e.tech?.length ? `<div class="tags" style="margin-top:14px">${e.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : ''}
        </article>
      </li>`
    )
    .join('');
}

function projectCover(p) {
  const style = CATEGORY_STYLE[p.category] || CATEGORY_STYLE.Other;
  const badges = [
    p.featured ? '<span class="badge badge-featured">★ Featured</span>' : '',
    p.status ? `<span class="badge badge-status">${esc(p.status)}</span>` : p.demo ? '<span class="badge badge-live">● Live</span>' : '',
  ].join('');
  const art = p.image
    ? `<img src="${safeUrl(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" width="640" height="360">`
    : `<div class="cover-art" style="--c1:${style.c1};--c2:${style.c2}"><span class="cover-icon">${icon(style.icon)}</span><span class="cover-title">${esc(p.title.split(':')[0])}</span></div>`;
  return `<div class="project-cover"><div class="badges">${badges}</div>${art}</div>`;
}

function projectLinks(p, index, withDetails) {
  return [
    p.demo ? `<a class="link-btn primary" href="${safeUrl(p.demo)}" target="_blank" rel="noopener noreferrer">${icon('external')} Live demo</a>` : '',
    p.github ? `<a class="link-btn" href="${safeUrl(p.github)}" target="_blank" rel="noopener noreferrer">${icon('github')} Code</a>` : '',
    withDetails ? `<button class="link-btn" type="button" data-open-project="${index}">${icon('details')} Details</button>` : '',
  ].join('');
}

/* Real repository details from github.json: language, stars, last push, CI badge */
function repoMeta(p, gh) {
  const r = gh?.repos?.[repoName(p.github)];
  if (!r) return '';
  const bits = [];
  if (r.language) bits.push(`<span class="rm-lang"><i style="background:${LANG_COLOR[r.language] || 'var(--muted)'}"></i>${esc(r.language)}</span>`);
  if (r.stars) bits.push(`<span title="GitHub stars">${icon('star')} ${r.stars}</span>`);
  if (r.pushed) bits.push(`<span title="Last push to GitHub">pushed ${esc(timeAgo(r.pushed))}</span>`);
  if (r.ci) bits.push(`<a class="rm-ci" href="${safeUrl(r.ci.url)}" target="_blank" rel="noopener noreferrer" title="Continuous integration status"><img src="${safeUrl(r.ci.badge)}" alt="CI status" height="20" loading="lazy"></a>`);
  return `<div class="repo-meta">${bits.join('')}</div>`;
}

function renderProjects(all, gh) {
  const projects = all
    .filter((p) => p.show !== false)
    .sort((a, b) => (b.featured === true) - (a.featured === true));

  // Filter buttons: only for categories that actually have projects
  const order = Object.keys(CATEGORY_STYLE);
  const cats = [...new Set(projects.map((p) => p.category || 'Other'))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  $('[data-filters]').innerHTML = ['All', ...cats]
    .map((c) => {
      const n = c === 'All' ? projects.length : projects.filter((p) => (p.category || 'Other') === c).length;
      return `<button class="filter-btn" type="button" data-filter="${esc(c)}" aria-pressed="${c === 'All'}">${esc(c)}<span class="count">${n}</span></button>`;
    })
    .join('');

  $('[data-projects]').innerHTML = projects
    .map(
      (p, i) => `
      <article class="card project-card reveal" data-category="${esc(p.category || 'Other')}">
        ${projectCover(p)}
        <div class="project-body">
          <p class="project-category">${esc(p.category || 'Other')}</p>
          <h3>${esc(p.title)}</h3>
          ${p.tagline ? `<p class="project-tagline">${esc(p.tagline)}</p>` : ''}
          <p class="project-desc">${esc(p.description)}</p>
          <div class="tags">${(p.tech || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          ${repoMeta(p, gh)}
          <div class="project-links">${projectLinks(p, i, true)}</div>
        </div>
      </article>`
    )
    .join('');

  // Filtering
  $('[data-filters]').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const f = btn.dataset.filter;
    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    $$('.project-card').forEach((card) => card.classList.toggle('is-hidden', f !== 'All' && card.dataset.category !== f));
  });

  // Details dialog
  const dialog = $('#project-dialog');
  $('[data-projects]').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-project]');
    if (!btn) return;
    const p = projects[Number(btn.dataset.openProject)];
    $('.dialog-body', dialog).innerHTML = `
      ${projectCover(p)}
      <div class="dialog-head">
        <div><p class="project-category">${esc(p.category || 'Other')}</p><h3 id="dialog-title">${esc(p.title)}</h3></div>
        <button class="icon-btn" type="button" data-close-dialog aria-label="Close">${icon('close')}</button>
      </div>
      ${p.tagline ? `<p class="project-tagline">${esc(p.tagline)}</p>` : ''}
      <p>${esc(p.description)}</p>
      ${p.points?.length ? `<ul class="bullets">${p.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` : ''}
      <div class="tags">${(p.tech || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      ${repoMeta(p, gh)}
      <div class="project-links">${projectLinks(p, 0, false) || '<p class="small">Code and demo links coming soon.</p>'}</div>`;
    dialog.showModal();
  });
  // Let the command palette open a project's details too
  document.addEventListener('openproject', (e) => {
    const i = projects.findIndex((p) => p.title === e.detail);
    if (i < 0) return;
    const btn = $(`[data-open-project="${i}"]`);
    btn?.click();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close-dialog]')) dialog.close();
  });
}

function renderSkills(groups) {
  $('[data-skills]').innerHTML = groups
    .map(
      (g) => `
      <article class="card skill-card reveal">
        <div class="skill-head"><span class="skill-icon">${icon(g.icon)}</span><h3>${esc(g.group)}</h3></div>
        <div class="tags">${(g.items || []).map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
      </article>`
    )
    .join('');
}

function renderAchievements(items, certs) {
  $('[data-achievements]').innerHTML = items
    .map(
      (a) => `
      <article class="card achievement reveal">
        <span class="achievement-icon">${icon(a.icon || 'trophy')}</span>
        <div>
          <h4>${esc(a.title)}${a.year ? ` <span class="muted small">· ${esc(a.year)}</span>` : ''}</h4>
          <p>${esc(a.detail)}</p>
          ${a.link ? `<a href="${safeUrl(a.link)}"${extLink(a.link)}>View ${icon('external')}</a>` : ''}
        </div>
      </article>`
    )
    .join('');

  $('[data-certifications]').innerHTML = certs
    .map(
      (c) => `
      <li class="card cert reveal">
        <span class="cert-icon">${icon('award')}</span>
        <div><div class="cert-title">${esc(c.title)}</div><div class="cert-issuer">${esc(c.issuer)}${c.year ? ` · ${esc(c.year)}` : ''}</div></div>
        ${c.link ? `<a href="${safeUrl(c.link)}"${extLink(c.link)} aria-label="View ${esc(c.title)} certificate">${icon('external')}</a>` : ''}
      </li>`
    )
    .join('');
}

function renderEducation(items) {
  $('[data-education]').innerHTML = items
    .map(
      (e) => `
      <article class="card edu-card reveal">
        <div class="edu-top"><span class="edu-icon">${icon('grad')}</span><span class="date-pill">${esc(e.start)} – ${esc(e.end)}</span></div>
        <h3>${esc(e.institution)}</h3>
        <p>${esc(e.degree)}${e.location ? ` · ${esc(e.location)}` : ''}</p>
        ${e.score ? `<p class="edu-score">${esc(e.score)}</p>` : ''}
      </article>`
    )
    .join('');
}

/* ---------- Interactions ---------- */
function initTyping(lines) {
  const el = $('[data-typing]');
  if (!lines?.length) return;
  if (reducedMotion) { el.textContent = lines[0]; return; }
  let line = 0, char = 0, deleting = false;
  const tick = () => {
    const text = lines[line];
    char += deleting ? -1 : 1;
    el.textContent = text.slice(0, char);
    let delay = deleting ? 35 : 70;
    if (!deleting && char === text.length) { deleting = true; delay = 1800; }
    else if (deleting && char === 0) { deleting = false; line = (line + 1) % lines.length; delay = 400; }
    setTimeout(tick, delay);
  };
  tick();
}

function initHeroCanvas() {
  const canvas = $('.hero-canvas');
  if (!canvas || reducedMotion) return;
  const ctx = canvas.getContext('2d');
  let w, h, nodes, running = true, raf;
  const cssVar = (name, fallback) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  const color = () => cssVar('--accent', '#2dd4bf');
  let accent = color();
  let packetColor = cssVar('--highlight', '#f5b14c');
  // "Data packets" that travel along the links, like records moving through a pipeline
  let packets = [];
  const MAX_PACKETS = 14;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(70, Math.floor((w * h) / 18000));
    nodes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    ctx.strokeStyle = accent; ctx.fillStyle = accent;
    const edges = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, d = Math.hypot(dx, dy);
        if (d < 130) {
          if (d > 60) edges.push([i, j]);
          ctx.globalAlpha = (1 - d / 130) * 0.35;
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
        }
      }
      ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 1.6, 0, Math.PI * 2); ctx.fill();
    }

    // Spawn, move and draw the packets; a packet hops on to a neighbouring link when it arrives
    if (packets.length < MAX_PACKETS && edges.length && Math.random() < 0.08) {
      const [a, b] = edges[(Math.random() * edges.length) | 0];
      packets.push({ a, b, t: 0, speed: 0.006 + Math.random() * 0.008, hops: 2 + ((Math.random() * 3) | 0) });
    }
    ctx.fillStyle = packetColor;
    packets = packets.filter((pk) => {
      const A = nodes[pk.a], B = nodes[pk.b];
      if (!A || !B || Math.hypot(A.x - B.x, A.y - B.y) > 130) return false;
      pk.t += pk.speed;
      if (pk.t >= 1) {
        if (--pk.hops <= 0) return false;
        const next = edges.filter(([i, j]) => (i === pk.b || j === pk.b) && i !== pk.a && j !== pk.a);
        if (!next.length) return false;
        const [i, j] = next[(Math.random() * next.length) | 0];
        pk.a = pk.b; pk.b = i === pk.b ? j : i; pk.t = 0;
        return true;
      }
      const x = A.x + (B.x - A.x) * pk.t, y = A.y + (B.y - A.y) * pk.t;
      ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.arc(x, y, 2.1, 0, Math.PI * 2); ctx.fill();
      return true;
    });
    ctx.globalAlpha = 1;
    if (running) raf = requestAnimationFrame(draw);
  };
  resize(); draw();
  window.addEventListener('resize', resize);
  document.addEventListener('themechange', () => { accent = color(); packetColor = cssVar('--highlight', '#f5b14c'); });
  // Pause the animation when the hero is off screen, to save battery
  new IntersectionObserver(([entry]) => {
    const wasRunning = running;
    running = entry.isIntersecting;
    if (running && !wasRunning) draw(); else if (!running) cancelAnimationFrame(raf);
  }).observe($('.hero'));
}

function initTheme() {
  const btn = $('#theme-toggle');
  const root = document.documentElement;
  const update = () => {
    const dark = root.dataset.theme !== 'light';
    btn.innerHTML = dark ? icon('sun') : icon('moon');
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    $('meta[name="theme-color"]').content = dark ? '#070b16' : '#f6f8fc';
  };
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    update();
    document.dispatchEvent(new Event('themechange'));
  });
  update();
}

function initNav() {
  const header = $('.site-header');
  const progress = $('.scroll-progress');
  const toTop = $('#to-top');
  const menuBtn = $('#menu-toggle');
  const links = $('#nav-links');
  toTop.innerHTML = icon('arrowUp');

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', y > 20);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    toTop.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

  const setMenu = (open) => {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = open ? icon('close') : icon('menu');
  };
  setMenu(false);
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
  document.addEventListener('click', (e) => {
    if (links.classList.contains('open') && !e.target.closest('.nav')) setMenu(false);
  });

  // Highlight the nav link of the section currently on screen
  const navMap = new Map($$('.nav-links a[href^="#"]:not(.btn)').map((a) => [a.getAttribute('href').slice(1), a]));
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navMap.forEach((a) => a.classList.remove('active'));
        navMap.get(entry.target.id)?.classList.add('active');
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  $$('main section[id]').forEach((s) => sectionObserver.observe(s));
}

function initReveal() {
  const items = $$('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('visible')); return; }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('visible');
        io.unobserve(el);
        // Drop the stagger delay once revealed, so hover effects respond instantly
        setTimeout(() => (el.style.transitionDelay = ''), 900);
      }
    }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
}

function initCopy() {
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.innerHTML = icon('check');
      btn.setAttribute('aria-label', 'Copied');
      setTimeout(() => { btn.innerHTML = icon('copy'); btn.setAttribute('aria-label', 'Copy email address'); }, 1800);
    } catch { window.location.href = `mailto:${btn.dataset.copy}`; }
  });
}

/* Section titles are short commands that type themselves in when they scroll into view */
function initCommands() {
  const cmds = $$('[data-cmd]');
  if (reducedMotion || !('IntersectionObserver' in window)) return;
  cmds.forEach((el) => {
    el.dataset.full = el.textContent;
    el.textContent = '';
    el.classList.add('typing-cmd');
  });
  const io = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      const el = entry.target, text = el.dataset.full;
      let i = 0;
      const tick = () => {
        el.textContent = text.slice(0, ++i);
        if (i < text.length) setTimeout(tick, 28);
        else el.classList.remove('typing-cmd');
      };
      setTimeout(tick, 150);
    }),
    { threshold: 0.6 }
  );
  cmds.forEach((el) => io.observe(el));
}

/* Ctrl+K / ⌘K / "/" command palette */
function initPalette(c) {
  const dlg = $('#palette');
  const input = $('[data-palette-input]');
  const list = $('[data-palette-list]');
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  setAll('data-kbd', (el) => (el.textContent = isMac ? '⌘ K' : 'Ctrl K'));
  $('.kbd-icon').innerHTML = icon('search');
  $('#palette-open').setAttribute('aria-label', `Open command palette (${isMac ? '⌘K' : 'Ctrl+K'})`);

  const go = (id) => () => { const el = document.getElementById(id); el && !el.hidden && el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); };
  const open = (url) => () => window.open(url, '_blank', 'noopener');
  const p = c?.profile || {};
  const email = p.contact?.email;
  const commands = [
    ...$$('main section[id]')
      .filter((s) => !s.hidden && s.id !== 'home')
      .map((s) => ({ group: 'Go to', label: s.dataset.rail || s.id, hint: `#${s.id}`, run: go(s.id) })),
    { group: 'Go to', label: 'Top of the page', hint: '#home', run: go('home') },
    ...(c?.projects || []).filter((x) => x.show !== false).map((x) => ({ group: 'Projects', label: x.title, hint: x.category, run: () => document.dispatchEvent(new CustomEvent('openproject', { detail: x.title })) })),
    ...(p.socials || []).filter((s) => s.url && s.icon !== 'email').map((s) => ({ group: 'Links', label: `Open ${s.name}`, hint: s.url.replace(/^https?:\/\/(www\.)?/, ''), run: open(s.url) })),
    ...(email ? [
      { group: 'Contact', label: 'Copy email address', hint: email, run: async () => { try { await navigator.clipboard.writeText(email); toast('Email address copied'); } catch { location.href = `mailto:${email}`; } } },
      { group: 'Contact', label: 'Write me an email', hint: 'mailto', run: () => (location.href = `mailto:${email}`) },
    ] : []),
    ...(p.resume?.file ? [{ group: 'Contact', label: 'Download resume', hint: 'PDF', run: () => window.open(p.resume.file, '_blank') }] : []),
    { group: 'Settings', label: 'Toggle light / dark theme', hint: 'theme', run: () => $('#theme-toggle').click() },
  ];

  let shown = [], active = 0;
  const render = () => {
    const q = input.value.trim().toLowerCase();
    shown = commands.filter((cmd) => !q || `${cmd.group} ${cmd.label} ${cmd.hint}`.toLowerCase().includes(q));
    active = Math.min(active, Math.max(0, shown.length - 1));
    let lastGroup = '';
    list.innerHTML = shown.length
      ? shown.map((cmd, i) => {
          const head = cmd.group !== lastGroup ? `<li class="pl-group" role="presentation">${esc((lastGroup = cmd.group))}</li>` : '';
          return `${head}<li class="pl-item" role="option" id="pl-${i}" data-i="${i}" aria-selected="${i === active}"><span>${esc(cmd.label)}</span><span class="pl-hint">${esc(cmd.hint || '')}</span></li>`;
        }).join('')
      : '<li class="pl-empty">No matches. Try "projects", "email" or "theme".</li>';
    input.setAttribute('aria-activedescendant', shown.length ? `pl-${active}` : '');
    $(`#pl-${active}`, list)?.scrollIntoView({ block: 'nearest' });
  };
  const runAt = (i) => { const cmd = shown[i]; if (!cmd) return; dlg.close(); setTimeout(cmd.run, 60); };
  const show = () => { if (dlg.open) return; input.value = ''; active = 0; render(); dlg.showModal(); input.focus(); };

  $('#palette-open').addEventListener('click', show);
  document.addEventListener('keydown', (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); dlg.open ? dlg.close() : show(); }
    else if (e.key === '/' && !typing && !dlg.open) { e.preventDefault(); show(); }
  });
  input.addEventListener('input', () => { active = 0; render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(1, shown.length); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + shown.length) % Math.max(1, shown.length); render(); }
    else if (e.key === 'Enter') { e.preventDefault(); runAt(active); }
  });
  list.addEventListener('click', (e) => { const li = e.target.closest('[data-i]'); li && runAt(Number(li.dataset.i)); });
  list.addEventListener('mousemove', (e) => {
    const li = e.target.closest('[data-i]');
    if (li && Number(li.dataset.i) !== active) { active = Number(li.dataset.i); $$('.pl-item', list).forEach((x) => x.setAttribute('aria-selected', String(x === li))); }
  });
  dlg.addEventListener('click', (e) => e.target === dlg && dlg.close());
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  document.body.append(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 1800);
}

/* A slim "pipeline" of section nodes on the right edge; nodes fill in as you scroll past */
function initRail() {
  const nav = $('[data-rail-nav]');
  const sections = $$('main section[data-rail]').filter((s) => !s.hidden);
  nav.innerHTML = `<span class="rail-line"><span class="rail-fill"></span></span>` + sections
    .map((s) => `<a href="#${s.id}" class="rail-node" data-for="${s.id}"><span class="rail-label">${esc(s.id === 'home' ? 'Start' : s.dataset.rail)}</span></a>`)
    .join('');
  const nodes = $$('.rail-node', nav);
  const fill = $('.rail-fill', nav);
  const update = () => {
    const mid = window.innerHeight * 0.45;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) current = i; });
    nodes.forEach((n, i) => { n.classList.toggle('passed', i < current); n.classList.toggle('current', i === current); });
    fill.style.transform = `scaleY(${sections.length > 1 ? current / (sections.length - 1) : 0})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

function initContactForm(form, email) {
  const status = $('.form-status', form);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { status.textContent = 'Please fill in your name, a valid email and a message.'; form.reportValidity(); return; }
    const btn = $('button[type="submit"]', form);
    btn.disabled = true; status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      form.reset(); status.textContent = 'Thank you! Your message has been sent.';
    } catch {
      status.innerHTML = `Sorry, that didn't send. Please email me directly at <a href="mailto:${esc(email)}">${esc(email)}</a>.`;
    } finally { btn.disabled = false; }
  });
}

/* ---------- Start ---------- */
(async function init() {
  initTheme();
  initNav();
  initCopy();
  let c = null;
  try {
    const [content, gh] = await Promise.all([loadContent(), loadGithub()]);
    c = content;
    renderProfile(c.profile, c.projects);
    renderNotebook(c.profile.notebook);
    renderLatestCommit(gh);
    renderExperience(c.experience);
    renderProjects(c.projects, gh);
    renderEvals(c.metrics);
    renderActivity(gh);
    renderSkills(c.skills);
    renderAchievements(c.achievements, c.certifications);
    renderEducation(c.education);
    initTyping(c.profile.typingLines);
  } catch (err) {
    console.error(err);
    $('main').insertAdjacentHTML('afterbegin', `<p class="load-error">Sorry, the portfolio content couldn't load. ${esc(err.message)}</p>`);
  }
  initReveal();
  initCommands();
  initRail();
  initPalette(c);
  initHeroCanvas();
})();
