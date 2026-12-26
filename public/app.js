const REF_W = 1536;
const REF_H = 1024;

const KEYS = [
  {
    id: 'key-p', glyph: 'P', sub: 'SELECTED WORK',
    cx: 379, cy: 590, w: 156, h: 130,
    face: '#EC6426', base: '#AD4017', ink: '#66271B',
    screenTitle: 'Selected Work',
    screenDesc: 'Data analytics pipelines, SQL backends, and web builds.',
    action: 'modal', target: 'work'
  },
  {
    id: 'key-o1', glyph: 'O', sub: 'ABOUT ME',
    cx: 580, cy: 580, w: 156, h: 130,
    face: '#F8A91F', base: '#BC7512', ink: '#66271B',
    screenTitle: 'About Me',
    screenDesc: 'BCA Analytics candidate at Kristu Jayanti University, Bengaluru.',
    action: 'modal', target: 'about'
  },
  {
    id: 'key-r', glyph: 'R', sub: 'MY PROCESS',
    cx: 782, cy: 570, w: 156, h: 130,
    face: '#FDE3CF', base: '#CAA58A', ink: '#66271B',
    screenTitle: 'My Process',
    screenDesc: 'Schema design, exploratory modeling, and clean implementation.',
    action: 'modal', target: 'process'
  },
  {
    id: 'key-t', glyph: 'T', sub: 'WHAT I DO',
    cx: 982, cy: 559, w: 156, h: 130,
    face: '#2E573A', base: '#193A23', ink: '#FDE3CF',
    screenTitle: 'What I Do',
    screenDesc: 'Python analytics, relational databases, and full-stack interfaces.',
    action: 'modal', target: 'services'
  },
  {
    id: 'key-f', glyph: 'F', sub: 'EXPLORE',
    cx: 1184, cy: 548, w: 156, h: 130,
    face: '#72AC43', base: '#487A26', ink: '#66271B',
    screenTitle: 'Explore Builds',
    screenDesc: 'Inspect database-backed applications and coursework records.',
    action: 'modal', target: 'work'
  },
  {
    id: 'key-o2', glyph: 'O', sub: 'ABOUT',
    cx: 355, cy: 783, w: 98, h: 108,
    face: '#E4A5CA', base: '#B76F9B', ink: '#66271B',
    screenTitle: 'A Little About Me',
    screenDesc: '94% 2nd PUC CSBA • Fluent in English, Kannada, Hindi & Tamil.',
    action: 'modal', target: 'about'
  },
  {
    id: 'key-l', glyph: 'L', sub: 'PROCESS',
    cx: 479, cy: 776, w: 98, h: 108,
    face: '#66271B', base: '#40150E', ink: '#FDE3CF',
    screenTitle: 'The Process',
    screenDesc: 'From normalized SQL tables to responsive front-end delivery.',
    action: 'modal', target: 'process'
  },
  {
    id: 'key-i', glyph: 'I', sub: 'APPROACH',
    cx: 602, cy: 770, w: 98, h: 108,
    face: '#EC6426', base: '#AD4017', ink: '#66271B',
    screenTitle: 'My Approach',
    screenDesc: 'Clarity over clutter—every query and pixel earns its place.',
    action: 'modal', target: 'services'
  },
  {
    id: 'key-o3', glyph: 'O', sub: 'HELLO',
    cx: 728, cy: 763, w: 98, h: 108,
    face: '#F8A91F', base: '#BC7512', ink: '#66271B',
    screenTitle: 'Say Hello',
    screenDesc: 'Jump straight to direct contact and GitHub links.',
    action: 'contact', target: '#contact'
  },
  {
    id: 'key-star', glyph: '✦', sub: 'PORTFOLIO',
    cx: 852, cy: 756, w: 98, h: 108,
    face: '#E4A5CA', base: '#B76F9B', ink: '#66271B',
    screenTitle: 'Explore my portfolio',
    screenDesc: 'Open the full project & certification index.',
    action: 'modal', target: 'work'
  },
  {
    id: 'key-talk', glyph: '↵', sub: "LET'S TALK",
    cx: 1135, cy: 745, w: 374, h: 112,
    wide: true,
    face: '#252525', base: '#101010', ink: '#FFFFFF',
    screenTitle: "Let's Talk",
    screenDesc: 'Reach out for internships, collaborations, or project reviews.',
    action: 'contact', target: '#contact'
  }
];

const SECTIONS = {
  work: {
    kicker: '01 / SELECTED WORK',
    title: 'Selected Work',
    lead: 'Full-stack and data analytics builds engineered with Python, SQL, and Node.js.',
    items: [
      {
        title: 'Relational Portfolio & Telemetry Engine',
        desc: 'Single-page portfolio powered by Express, SQLite (sql.js), and interactive hardware-inspired UI.',
        tags: ['Node.js', 'Express', 'SQLite', 'JavaScript']
      }
    ]
  }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let activeTitle = '';
let typingTimer = null;
let startDelayTimer = null;
let restoreTimer = null;
let isInteracting = false;
let focusedKeyId = null;
let lastTriggerEl = null;

document.addEventListener('DOMContentLoaded', () => {
  initEditableName();
  renderKeycaps();
  initModal();
  initIdleWave();
  typeToScreen(getWelcomeTitle(), 'A curious mind. A world of possibilities.', true);

  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (btn.tagName === 'A') e.preventDefault();
      switchView(btn.getAttribute('data-view'));
    });
  });
});

function getWelcomeTitle() {
  const nameEl = document.getElementById('display-name');
  const name = (nameEl?.textContent || 'Sandeep').trim() || 'Sandeep';
  return `${name}'s portfolio`;
}

function initEditableName() {
  const nameEl = document.getElementById('display-name');
  const wordmark = document.getElementById('brand-wordmark');
  const indexLabel = document.getElementById('screen-index-label');
  if (!nameEl) return;

  const saved = localStorage.getItem('portfolio_console_name');
  if (saved) nameEl.textContent = saved;

  const syncBrand = () => {
    const clean = nameEl.textContent.replace(/\s+/g, ' ').trim() || 'Sandeep';
    localStorage.setItem('portfolio_console_name', clean);
    if (wordmark) wordmark.innerHTML = `${escapeHTML(clean.toLowerCase())}<span class="wordmark-dot" aria-hidden="true">.</span>`;
    if (indexLabel) indexLabel.textContent = `${clean.toUpperCase()} / ANALYTICS INDEX`;
  };

  syncBrand();

  nameEl.addEventListener('input', () => {
    syncBrand();
    if (!focusedKeyId && document.getElementById('section-modal')?.hidden) {
      typeToScreen(getWelcomeTitle(), 'A curious mind. A world of possibilities.', false);
    }
  });

  nameEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      nameEl.blur();
    }
  });
}

function renderKeycaps() {
  const layer = document.getElementById('keycaps-layer');
  if (!layer) return;

  KEYS.forEach((key) => {
    const left = ((key.cx - key.w / 2) / REF_W) * 100;
    const top = ((key.cy - key.h / 2) / REF_H) * 100;
    const width = (key.w / REF_W) * 100;
    const height = (key.h / REF_H) * 100;

    const slot = document.createElement('div');
    slot.className = `key-slot${key.wide ? ' key-slot--wide' : ''}`;
    slot.id = key.id;
    slot.style.left = `${left.toFixed(4)}%`;
    slot.style.top = `${top.toFixed(4)}%`;
    slot.style.width = `${width.toFixed(4)}%`;
    slot.style.height = `${height.toFixed(4)}%`;
    slot.style.setProperty('--key-face', key.face);
    slot.style.setProperty('--key-base', key.base);
    slot.style.setProperty('--key-ink', key.ink);

    const el = key.action === 'contact' ? document.createElement('a') : document.createElement('button');
    el.className = 'key-btn';
    if (key.action === 'contact') {
      el.href = key.target;
    } else {
      el.type = 'button';
    }
    el.setAttribute('aria-label', `${key.glyph} — ${key.sub}`);

    el.innerHTML = `
      <span class="key-base" aria-hidden="true"></span>
      <span class="key-cap" aria-hidden="true">
        <span class="key-glyph">${escapeHTML(key.glyph)}</span>
        <span class="key-sub">${escapeHTML(key.sub)}</span>
      </span>
    `;

    const activatePreview = () => {
      clearTimeout(restoreTimer);
      isInteracting = true;
      typeToScreen(key.screenTitle, key.screenDesc, false);
    };

    const scheduleRestore = () => {
      isInteracting = false;
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(() => {
        const modal = document.getElementById('section-modal');
        if (!focusedKeyId && (!modal || modal.hidden)) {
          typeToScreen(getWelcomeTitle(), 'A curious mind. A world of possibilities.', false);
        }
      }, 350);
    };

    el.addEventListener('mouseenter', activatePreview);
    el.addEventListener('mouseleave', scheduleRestore);

    el.addEventListener('focus', () => {
      focusedKeyId = key.id;
      activatePreview();
    });

    el.addEventListener('blur', () => {
      if (focusedKeyId === key.id) focusedKeyId = null;
      scheduleRestore();
    });

    el.addEventListener('click', () => {
      slot.classList.add('is-pressed');
      setTimeout(() => slot.classList.remove('is-pressed'), 120);
      if (key.action === 'modal') {
        switchView(key.target);
      }
    });

    slot.appendChild(el);
    layer.appendChild(slot);
  });
}

function typeToScreen(title, desc, initialPause) {
  const titleEl = document.getElementById('screen-title');
  const typedEl = document.getElementById('screen-typed');
  const descEl = document.getElementById('screen-desc');
  const statusEl = document.getElementById('screen-status');
  if (!titleEl || !typedEl || !descEl) return;

  if (title === activeTitle && descEl.textContent === desc) return;
  activeTitle = title;

  clearTimeout(startDelayTimer);
  clearInterval(typingTimer);

  titleEl.setAttribute('aria-label', title);
  descEl.textContent = desc;

  if (prefersReducedMotion) {
    typedEl.textContent = title;
    if (statusEl) statusEl.textContent = 'READY';
    return;
  }

  typedEl.textContent = '';
  if (statusEl) statusEl.textContent = 'TYPING';

  const beginTyping = () => {
    let i = 0;
    typingTimer = setInterval(() => {
      i += 1;
      typedEl.textContent = title.slice(0, i);
      if (i >= title.length) {
        clearInterval(typingTimer);
        if (statusEl) statusEl.textContent = 'READY';
      }
    }, 110);
  };

  if (initialPause) {
    startDelayTimer = setTimeout(beginTyping, 350);
  } else {
    beginTyping();
  }
}

function initIdleWave() {
  if (prefersReducedMotion) return;

  const triggerWave = () => {
    const modal = document.getElementById('section-modal');
    if (document.hidden || isInteracting || focusedKeyId || (modal && !modal.hidden)) return;

    KEYS.forEach((key, idx) => {
      const slot = document.getElementById(key.id);
      if (!slot) return;
      setTimeout(() => {
        if (isInteracting || focusedKeyId) return;
        slot.classList.remove('is-waving');
        void slot.offsetWidth;
        slot.classList.add('is-waving');
        setTimeout(() => slot.classList.remove('is-waving'), 1150);
      }, idx * 85);
    });
  };

  setTimeout(triggerWave, 2200);
  setInterval(triggerWave, 7000);
}

function initModal() {
  const modal = document.getElementById('section-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal || !closeBtn) return;

  document.querySelectorAll('[data-open-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openSectionModal(btn.getAttribute('data-open-section'), btn);
    });
  });

  closeBtn.addEventListener('click', closeSectionModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSectionModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSectionModal();
    }
  });
}

function openSectionModal(key, triggerEl) {
  const data = SECTIONS[key];
  const modal = document.getElementById('section-modal');
  if (!data || !modal) return;

  lastTriggerEl = triggerEl || document.activeElement;
  document.getElementById('modal-kicker').textContent = data.kicker;
  document.getElementById('modal-heading').textContent = data.title;
  document.getElementById('modal-lead').textContent = data.lead;
  document.getElementById('modal-body').innerHTML = data.items
    .map(
      (item) => `
      <article class="modal-card">
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.desc)}</p>
        <div class="modal-tags">${item.tags.map((t) => `<span>${escapeHTML(t)}</span>`).join('')}</div>
      </article>`
    )
    .join('');

  modal.hidden = false;
  document.getElementById('modal-close')?.focus();
}

function closeSectionModal() {
  const modal = document.getElementById('section-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
    lastTriggerEl.focus();
  }
  typeToScreen(getWelcomeTitle(), 'A curious mind. A world of possibilities.', false);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"');
}

function switchView(viewName) {
  const hero = document.querySelector('main > section.hero');
  const certs = document.getElementById('certificates');
  const views = {
    work: document.getElementById('view-work'),
    about: document.getElementById('view-about'),
    process: document.getElementById('view-process'),
    services: document.getElementById('view-services')
  };

  if (hero) hero.hidden = false;
  if (certs) certs.hidden = false;
  Object.values(views).forEach((el) => {
    if (el) el.hidden = false;
  });

  const targetKey = viewName || 'console';
  document.querySelectorAll('.main-nav .nav-btn').forEach((b) => {
    b.classList.toggle('is-active', b.getAttribute('data-view') === targetKey);
  });

  if (targetKey === 'console') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (views[targetKey]) {
    views[targetKey].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}