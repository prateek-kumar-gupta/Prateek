const PROJECTS = {
  careercraft: {
    kicker: 'Full-Stack MERN + Google Gemini AI',
    title: 'CareerCraft',
    summary:
      'Full-stack career platform powered by Google Gemini AI. Analyzes uploaded documents against target job descriptions and generates structured interview preparation strategies.',
    highlights: [
      '4-layer MERN architecture: React (Vite) + custom SCSS frontend with Node.js / Express backend and MongoDB + Mongoose.',
      'Document parsing via Multer and pdf-parse for contextual Gemini AI evaluation.',
      'Hybrid authentication with custom JWT cookies, Nodemailer OTP verification (MongoDB TTL), and Firebase Google OAuth.',
      'Saved history dashboard for tracking past generated reports and match scores.'
    ],
    stack: ['React', 'Vite', 'SCSS', 'Node.js', 'Express', 'MongoDB', 'Firebase Auth', '@google/genai'],
    liveUrl: 'https://career-craft-gamma-six.vercel.app/',
    skillUrl: 'https://www.agensi.io/skills/careercraft-interview-prep-ats-resume',
    repoUrl: 'https://github.com/prateekkgdev/genai-resume-builder'
  },
  vortex: {
    kicker: 'Production Web Platform · NIT Jalandhar',
    title: 'VORTEX — NIT Jalandhar Esports Club',
    summary:
      'Official website built for VORTEX, the Esports Club at NIT Jalandhar, showcasing campus tournaments, gaming events, watch parties, and gaming culture.',
    highlights: [
      'Fast Vite + React bundle deployed on Vercel.',
      'Custom visual identity pairing Inter and Orbitron display typography.',
      'Responsive event and community showcase.'
    ],
    stack: ['JavaScript', 'React', 'Vite', 'CSS3', 'Vercel'],
    liveUrl: 'https://nitj-vortex-pink.vercel.app/',
    repoUrl: 'https://github.com/prateekkgdev/nitj-vortex'
  },
  wordguessing: {
    kicker: 'AI Semantic Game · Python & Streamlit',
    title: 'Semantic Word Guessing Game',
    summary:
      'AI-powered word game built with Python and Streamlit that ranks player guesses by real-world semantic similarity using AI embeddings rather than spelling.',
    highlights: [
      'Vector embedding similarity scoring for semantic proximity.',
      'Hot/cold feedback loop with player-controlled pacing and zero forced resets.'
    ],
    stack: ['Python', 'Streamlit', 'AI Embeddings', 'NLP'],
    liveUrl: 'https://word-guessing-game9.streamlit.app/',
    repoUrl: 'https://github.com/prateekkgdev/WORD-GUESSING'
  },
  facultyrnd: {
    kicker: 'Data Analytics Dashboard · Python',
    title: 'Faculty R&D Insights',
    summary:
      'Python analytics dashboard delivering insights into faculty research & development projects, funding agencies, research domains, and departmental output.',
    highlights: [
      'Aggregates multi-department project funding and agency distributions.',
      'Explores research domain trends across departments.'
    ],
    stack: ['Python', 'Pandas', 'Seaborn', 'Data Analytics'],
    repoUrl: 'https://github.com/prateekkgdev/faculty-rnd-insights'
  },
  parking: {
    kicker: 'Systems & OOP · C++ / CMake',
    title: 'Smart Car Parking System',
    summary:
      'Object-Oriented C++ system simulating real-world parking management with modular vehicle entry/exit, slot allocation, and live availability tracking.',
    highlights: [
      'Applies encapsulation, inheritance, polymorphism, and abstraction across vehicle and slot models.',
      'Configured with modular C++ headers and CMake.'
    ],
    stack: ['C++', 'OOP', 'CMake', 'System Design'],
    repoUrl: 'https://github.com/prateekkgdev/smart-parking-system-oops'
  }
};

const PALETTE_ITEMS = [
  { label: 'Launch CareerCraft (Live App)', meta: 'App', href: 'https://career-craft-gamma-six.vercel.app/' },
  { label: 'CareerCraft Skill on Agensi', meta: 'Skill', href: 'https://www.agensi.io/skills/careercraft-interview-prep-ats-resume' },
  { label: 'Visit NITJ Vortex (Live App)', meta: 'App', href: 'https://nitj-vortex-pink.vercel.app/' },
  { label: 'Play Semantic Word Game (Live App)', meta: 'App', href: 'https://word-guessing-game9.streamlit.app/' },
  { label: 'Open GitHub (prateekkgdev)', meta: 'Profile', href: 'https://github.com/prateekkgdev' },
  { label: 'Open LinkedIn Profile', meta: 'Profile', href: 'https://www.linkedin.com/in/prateekdev/' },
  { label: 'Open LeetCode (dev_prateek)', meta: 'Profile', href: 'https://leetcode.com/u/dev_prateek/' },
  { label: 'Open X / Twitter (@prateek__000)', meta: 'Social', href: 'https://x.com/prateek__000' },
  { label: 'Open Instagram (@prateekg.dev)', meta: 'Social', href: 'https://www.instagram.com/prateekg.dev/' },
  { label: 'Email (prateekkg.cs.24@nitj.ac.in)', meta: 'Email', href: 'mailto:prateekkg.cs.24@nitj.ac.in' },
  { label: 'Jump to About', meta: 'Section', anchor: '#about' },
  { label: 'Jump to Skills', meta: 'Section', anchor: '#skills' },
  { label: 'Jump to Projects', meta: 'Section', anchor: '#projects' },
  { label: 'Jump to Coding Stats', meta: 'Section', anchor: '#stats' },
  { label: 'Jump to Contact', meta: 'Section', anchor: '#contact' },
  { label: 'Toggle Light / Dark Theme', meta: 'Action', action: () => toggleColorScheme() }
];

/* 1. Theme Toggle (Two-State System/Override Model + Spin Effect) */
const themeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggleBtn = document.getElementById('theme-toggle');
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function getStoredScheme() {
  try {
    const v = localStorage.getItem('color-scheme');
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

function getSystemScheme() {
  return systemDarkQuery.matches ? 'dark' : 'light';
}

function applyThemeMeta(stored) {
  if (themeMeta) {
    themeMeta.content = stored ?? 'light dark';
  }
}

function toggleColorScheme() {
  const currentRendered = getStoredScheme() ?? getSystemScheme();
  const target = currentRendered === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();

  if (themeToggleBtn) {
    themeToggleBtn.classList.remove('is-spinning');
    void themeToggleBtn.offsetWidth;
    themeToggleBtn.classList.add('is-spinning');
  }

  try {
    if (target === system) {
      localStorage.removeItem('color-scheme');
      applyThemeMeta(null);
    } else {
      localStorage.setItem('color-scheme', target);
      applyThemeMeta(target);
    }
  } catch {
    applyThemeMeta(target === system ? null : target);
  }
}

themeToggleBtn?.addEventListener('click', toggleColorScheme);

window.addEventListener('storage', (event) => {
  if (event.key === 'color-scheme') {
    applyThemeMeta(getStoredScheme());
  }
});

/* 2. Dialog Fallbacks (Invoker Commands + Light Dismiss) */
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('button[command="show-modal"][commandfor]');
    if (!btn) return;
    const target = document.getElementById(btn.getAttribute('commandfor'));
    if (target && typeof target.showModal === 'function') {
      target.showModal();
    }
  });
}

if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, dialog)) dialog.close();
    });
  }
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });
}

/* 3. Copy All Links (Invoker Command + Fallback) */
const copyTimers = new WeakMap();

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');
  if (tip) tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  if (tip) {
    requestAnimationFrame(() => {
      tip.textContent = ok ? 'Copied' : 'Copy failed';
    });
  }
  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (tip) tip.textContent = '';
    }, 2000)
  );
}

async function performCopy(button, target) {
  const text = target.matches('input, textarea')
    ? target.value
    : target.innerText.trim();
  if (!text) return;

  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    reportCopy(button, legacyCopy(text));
  }
}

if ('CommandEvent' in window) {
  document.addEventListener(
    'command',
    (event) => {
      if (event.command === '--copy' && event.source && event.target) {
        performCopy(event.source, event.target);
      }
    },
    true
  );
} else {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command="--copy"][commandfor]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute('commandfor'));
    if (target) performCopy(button, target);
  });
}

/* 4. Accessible Project Filter Tabs */
const tabs = [...document.querySelectorAll('[role="tab"][data-filter]')];
const projectCards = [...document.querySelectorAll('.project-box[data-category]')];

function selectTab(selectedTab, moveFocus = false) {
  const filter = selectedTab.dataset.filter;
  for (const tab of tabs) {
    const active = tab === selectedTab;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  if (moveFocus) selectedTab.focus();

  for (const card of projectCards) {
    const match = filter === 'all' || card.dataset.category === filter;
    card.hidden = !match;
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(tabs[nextIndex], true);
    }
  });
});

/* 5. Project Inspector Modal */
const projectDialog = document.getElementById('project-dialog');
const projectKicker = document.getElementById('project-dialog-kicker');
const projectTitle = document.getElementById('project-dialog-title');
const projectBody = document.getElementById('project-dialog-body');
const projectFooter = document.getElementById('project-dialog-footer');

function openProjectModal(key) {
  const data = PROJECTS[key];
  if (!data || !projectDialog) return;

  projectKicker.textContent = data.kicker;
  projectTitle.textContent = data.title;
  projectBody.replaceChildren();
  projectFooter.replaceChildren();

  const summary = document.createElement('p');
  summary.textContent = data.summary;
  projectBody.append(summary);

  const listHeading = document.createElement('h2');
  listHeading.textContent = 'Architecture & Highlights';
  listHeading.style.fontSize = '0.96rem';
  projectBody.append(listHeading);

  const ul = document.createElement('ul');
  ul.style.margin = '0';
  ul.style.paddingInlineStart = '1.2rem';
  ul.style.display = 'grid';
  ul.style.gap = '0.4rem';
  for (const item of data.highlights) {
    const li = document.createElement('li');
    li.textContent = item;
    li.style.fontSize = '0.9rem';
    ul.append(li);
  }
  projectBody.append(ul);

  const tags = document.createElement('ul');
  tags.className = 'mini-stack';
  tags.setAttribute('role', 'list');
  for (const tech of data.stack) {
    const li = document.createElement('li');
    li.textContent = tech;
    tags.append(li);
  }
  projectBody.append(tags);

  if (data.repoUrl) {
    const repoLink = document.createElement('a');
    repoLink.href = data.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'sharp-btn sharp-btn-outline sharp-btn-sm';
    repoLink.textContent = 'View on GitHub';
    projectFooter.append(repoLink);
  }
  if (data.skillUrl) {
    const skillLink = document.createElement('a');
    skillLink.href = data.skillUrl;
    skillLink.target = '_blank';
    skillLink.rel = 'noopener noreferrer';
    skillLink.className = 'sharp-btn sharp-btn-outline sharp-btn-sm';
    skillLink.textContent = 'Agensi Skill';
    projectFooter.append(skillLink);
  }
  if (data.liveUrl) {
    const liveLink = document.createElement('a');
    liveLink.href = data.liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.className = 'sharp-btn sharp-btn-solid sharp-btn-sm';
    liveLink.textContent = 'Open Live Site';
    projectFooter.append(liveLink);
  }

  projectDialog.showModal();
}

document.addEventListener('click', (event) => {
  const btn = event.target.closest('.inspect-btn[data-project]');
  if (btn) openProjectModal(btn.dataset.project);
});

/* 6. Quick Jump Command Palette (Ctrl+K / Cmd+K) */
const commandDialog = document.getElementById('command-dialog');
const paletteInput = document.getElementById('palette-input');
const paletteList = document.getElementById('palette-list');

function renderPalette(query = '') {
  if (!paletteList) return;
  const q = query.trim().toLowerCase();
  const matches = PALETTE_ITEMS.filter(
    (item) => !q || item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
  );

  paletteList.replaceChildren();
  if (matches.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No matching profile, project, or section.';
    empty.style.color = 'var(--muted)';
    empty.style.fontSize = '0.9rem';
    paletteList.append(empty);
    return;
  }

  for (const item of matches) {
    const li = document.createElement('li');
    let control;

    if (item.href) {
      control = document.createElement('a');
      control.href = item.href;
      control.target = '_blank';
      control.rel = 'noopener noreferrer';
      control.addEventListener('click', () => commandDialog?.close());
    } else if (item.anchor) {
      control = document.createElement('a');
      control.href = item.anchor;
      control.addEventListener('click', () => commandDialog?.close());
    } else {
      control = document.createElement('button');
      control.type = 'button';
      control.addEventListener('click', () => {
        commandDialog?.close();
        item.action?.();
      });
    }

    control.className = 'palette-item';
    const labelSpan = document.createElement('span');
    labelSpan.textContent = item.label;
    const metaSpan = document.createElement('span');
    metaSpan.className = 'palette-meta';
    metaSpan.textContent = item.meta;
    control.append(labelSpan, metaSpan);
    li.append(control);
    paletteList.append(li);
  }
}

renderPalette();
paletteInput?.addEventListener('input', (e) => renderPalette(e.target.value));

document.getElementById('open-palette-btn')?.addEventListener('click', () => {
  if (paletteInput) {
    paletteInput.value = '';
    renderPalette('');
  }
});

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (commandDialog?.open) {
      commandDialog.close();
    } else {
      if (paletteInput) {
        paletteInput.value = '';
        renderPalette('');
      }
      commandDialog?.showModal();
    }
  }
});

/* 7. Live Session Time Spent Counter */
const timeSpentEl = document.getElementById('time-spent');
if (timeSpentEl) {
  let seconds = 0;
  setInterval(() => {
    seconds += 1;
    timeSpentEl.textContent = `${seconds} sec`;
  }, 1000);
}

/* 8. Subtle Scroll Reveal (Reduced Motion Safe) */
if (
  'IntersectionObserver' in window &&
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches
) {
  const blocks = [...document.querySelectorAll('.reveal-block')].slice(1);
  for (const el of blocks) el.classList.add('is-pending');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  for (const el of blocks) observer.observe(el);
}

/* 9. Live LeetCode Stats Sync (from leetcode.com profile dev_prateek) */
async function syncLeetCodeStats() {
  const easyEl = document.getElementById('lc-easy');
  const medEl = document.getElementById('lc-medium');
  const hardEl = document.getElementById('lc-hard');
  const totalEl = document.getElementById('lc-total');
  if (!easyEl || !medEl || !hardEl || !totalEl) return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch('https://leetcode-api-faisalshohag.vercel.app/dev_prateek', {
      signal: controller.signal
    });
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data.easySolved === 'number') easyEl.textContent = String(data.easySolved);
    if (typeof data.mediumSolved === 'number') medEl.textContent = String(data.mediumSolved);
    if (typeof data.hardSolved === 'number') hardEl.textContent = String(data.hardSolved);
    if (typeof data.totalSolved === 'number') totalEl.textContent = String(data.totalSolved);
  } catch {
    // Keep preloaded verified LeetCode profile metrics if network/rate-limit occurs
  } finally {
    clearTimeout(timeout);
  }
}

syncLeetCodeStats();
