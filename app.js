const SOCIAL_ICONS = {
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.7h-3.4v13.6a2.9 2.9 0 1 1-2-2.7V9.4a6.3 6.3 0 1 0 5.4 6.2V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9c-.3 0-.7-.1-1-.2z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2.25h3.3l-7.2 8.26 8.5 11.24h-6.6l-5.2-6.8-5.9 6.8H1.8l7.7-8.8L1.3 2.25h6.8l4.7 6.2 5.4-6.2zm-1.2 17.5h1.8L7.1 4.1H5.2l11.8 15.65z"/></svg>`
};

let allVideos = [];
let activeCategory = 'All';
let searchQuery = '';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2000);
}

function renderHeaderLinks(config) {
  const wrap = document.getElementById('social-links');
  const socialHtml = (config.socials || []).map(s => `
    <a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
      ${SOCIAL_ICONS[s.id] || ''}
      <span>${escapeHtml(s.label)}</span>
    </a>
  `).join('');

  const coffeeUrl = config.support?.url || '#support-footer';
  const coffeeLabel = config.support?.label || 'Buy Me a Coffee';
  const isPlaceholder = coffeeUrl.includes('YOUR_PAYPAL_HERE');

  const coffeeHtml = isPlaceholder
    ? `<a class="social-pill coffee-pill" href="#support-footer">☕ <span>${escapeHtml(coffeeLabel)}</span></a>`
    : `<a class="social-pill coffee-pill" href="${escapeHtml(coffeeUrl)}" target="_blank" rel="noopener noreferrer">☕ <span>${escapeHtml(coffeeLabel)}</span></a>`;

  wrap.innerHTML = socialHtml + coffeeHtml;

  const footerBtn = document.getElementById('coffee-footer-btn');
  if (footerBtn) {
    if (isPlaceholder) {
      footerBtn.href = '#';
      footerBtn.removeAttribute('target');
      footerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Tip link coming soon — thank you for the support! ★');
      });
    } else {
      footerBtn.href = coffeeUrl;
    }
  }
}

function buildCategories(videos) {
  const set = new Set(['All']);
  videos.forEach(v => {
    (v.categories || []).forEach(c => set.add(c));
    (v.tools || []).forEach(t => { if (t.category) set.add(t.category); });
  });
  const container = document.getElementById('category-pills');
  container.innerHTML = Array.from(set).map(cat => `
    <button
      type="button"
      class="pill-btn ${cat === activeCategory ? 'active' : ''}"
      data-category="${escapeHtml(cat)}"
      role="tab"
      aria-selected="${cat === activeCategory}"
    >${escapeHtml(cat)}</button>
  `).join('');

  container.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      container.querySelectorAll('.pill-btn').forEach(b => {
        const isAct = b.dataset.category === activeCategory;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      renderVideos();
    });
  });
}

function matchesQuery(video, tool, q) {
  if (!q) return true;
  const hay = [
    video.title,
    video.note,
    ...(video.categories || []),
    tool.name,
    tool.description,
    tool.replaces,
    tool.category,
    `tool ${tool.number}`,
    `#${tool.number}`
  ].join(' ').toLowerCase();
  return q.split(/\s+/).every(word => hay.includes(word));
}

function renderVideos() {
  const listEl = document.getElementById('videos-list');
  const emptyEl = document.getElementById('empty-state');
  const countEl = document.getElementById('results-count');
  const q = searchQuery.trim().toLowerCase();

  let totalTools = 0;
  const cardsHtml = [];

  allVideos.forEach((video, vIdx) => {
    const filteredTools = (video.tools || []).filter(tool => {
      const catOk =
        activeCategory === 'All' ||
        tool.category === activeCategory ||
        (video.categories || []).includes(activeCategory);
      return catOk && matchesQuery(video, tool, q);
    });

    if (filteredTools.length === 0) return;
    totalTools += filteredTools.length;

    const isLatest = vIdx === 0 && !q && activeCategory === 'All';

    const toolsHtml = filteredTools.map(tool => `
      <div class="tool-row">
        <div class="tool-left">
          <div class="tool-top">
            <span class="tool-num">TOOL #${escapeHtml(tool.number)}</span>
            <span class="tool-name">${escapeHtml(tool.name)}</span>
            ${tool.cost ? `<span class="badge-free">${escapeHtml(tool.cost)}</span>` : ''}
            ${tool.replaces ? `<span class="badge-replaces">Replaces: ${escapeHtml(tool.replaces)}</span>` : ''}
          </div>
          <p class="tool-desc">${escapeHtml(tool.description)}</p>
        </div>
        <div class="tool-actions">
          <a class="btn-gold" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer">
            Open Free Tool ↗
          </a>
          ${tool.command ? `<button type="button" class="btn-copy" data-cmd="${escapeHtml(tool.command)}">Copy Command</button>` : ''}
        </div>
      </div>
    `).join('');

    cardsHtml.push(`
      <article class="video-card ${isLatest ? 'is-latest' : ''}">
        <div class="video-header">
          <div class="video-badges">
            ${vIdx === 0 ? `<span class="badge badge-new">★ LATEST VIDEO</span>` : ''}
            ${video.format ? `<span class="badge badge-format">${escapeHtml(video.format)}</span>` : ''}
            ${video.date ? `<span class="badge-date mono">${escapeHtml(video.date)}</span>` : ''}
          </div>
          <h2 class="video-title">${escapeHtml(video.title)}</h2>
          ${video.note ? `<p class="video-note">${escapeHtml(video.note)}</p>` : ''}
        </div>
        <div class="tools-stack">${toolsHtml}</div>
      </article>
    `);
  });

  if (cardsHtml.length === 0) {
    listEl.innerHTML = '';
    emptyEl.hidden = false;
    countEl.textContent = '0 tools matched';
  } else {
    emptyEl.hidden = true;
    listEl.innerHTML = cardsHtml.join('');
    countEl.textContent = `${cardsHtml.length} video${cardsHtml.length > 1 ? 's' : ''} · ${totalTools} free tool${totalTools > 1 ? 's' : ''}`;
  }

  listEl.querySelectorAll('.btn-copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.cmd);
        showToast('Install command copied ✓');
      } catch {
        showToast(btn.dataset.cmd);
      }
    });
  });
}

async function init() {
  document.getElementById('year').textContent = new Date().getFullYear();

  const [configRes, videosRes] = await Promise.all([
    fetch('data/site-config.json'),
    fetch('data/videos.json')
  ]);

  const config = await configRes.json();
  allVideos = await videosRes.json();

  renderHeaderLinks(config);
  buildCategories(allVideos);
  renderVideos();

  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-search');
  const resetBtn = document.getElementById('reset-filters');

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearBtn.hidden = searchQuery.length === 0;
    renderVideos();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearBtn.hidden = true;
    searchInput.focus();
    renderVideos();
  });

  resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearBtn.hidden = true;
    activeCategory = 'All';
    buildCategories(allVideos);
    renderVideos();
  });
}

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'arjayquimada@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: arjayquimada@gmail.com ✓');
      } catch {
        showToast(email);
      }
    });
  }

  init().catch(err => {
  console.error(err);
  document.getElementById('results-count').textContent = 'Failed to load tools list.';
});
