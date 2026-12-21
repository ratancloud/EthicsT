/* ==========================================================================
   Study Notes & Quizzes Application Controller
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.STUDY_DATA || { notes: [], quizzes: [] };
  const STORAGE_KEYS = {
    theme: 'ethics_notes_theme',
    fontSize: 'ethics_notes_font_size',
    activeId: 'ethics_notes_active_id',
    mode: 'ethics_notes_mode',
    completed: 'ethics_notes_completed_ids'
  };

  const state = {
    mode: loadStorage(STORAGE_KEYS.mode, 'notes'),
    activeId: loadStorage(STORAGE_KEYS.activeId, null),
    searchQuery: '',
    theme: loadStorage(STORAGE_KEYS.theme, 'dark'),
    fontSize: Number(loadStorage(STORAGE_KEYS.fontSize, '17')) || 17,
    completedIds: new Set(JSON.parse(loadStorage(STORAGE_KEYS.completed, '[]'))),
    hideAnswers: false
  };

  // DOM References
  const els = {
    html: document.documentElement,
    menuToggle: document.getElementById('menuToggle'),
    closeDrawer: document.getElementById('closeDrawer'),
    sidebarDrawer: document.getElementById('sidebarDrawer'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    tabNotes: document.getElementById('tabNotes'),
    tabQuizzes: document.getElementById('tabQuizzes'),
    searchInput: document.getElementById('searchInput'),
    searchClear: document.getElementById('searchClear'),
    navList: document.getElementById('navList'),
    readerContainer: document.getElementById('readerContainer'),
    pageTocList: document.getElementById('pageTocList'),
    pageToc: document.getElementById('pageToc'),
    progressChip: document.getElementById('progressChip'),
    scrollProgressBar: document.getElementById('scrollProgressBar'),
    backToTop: document.getElementById('backToTop'),
    fontDown: document.getElementById('fontDown'),
    fontUp: document.getElementById('fontUp'),
    themeButtons: document.querySelectorAll('[data-theme-btn]')
  };

  function loadStorage(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage errors in private browsing
    }
  }

  function getActiveList() {
    return state.mode === 'quizzes' ? DATA.quizzes : DATA.notes;
  }

  function findItemById(id) {
    return (
      DATA.notes.find(function (item) { return item.id === id; }) ||
      DATA.quizzes.find(function (item) { return item.id === id; }) ||
      null
    );
  }

  function applyTheme(theme) {
    state.theme = ['dark', 'warm', 'light'].includes(theme) ? theme : 'dark';
    els.html.setAttribute('data-theme', state.theme);
    saveStorage(STORAGE_KEYS.theme, state.theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        state.theme === 'light' ? '#f5f3ee' : state.theme === 'warm' ? '#141210' : '#0b0f14'
      );
    }

    els.themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeBtn === state.theme));
    });
  }

  function applyFontSize(size) {
    state.fontSize = Math.min(22, Math.max(14, size));
    els.html.style.setProperty('--reader-font-size', state.fontSize + 'px');
    saveStorage(STORAGE_KEYS.fontSize, String(state.fontSize));
  }

  function updateProgressChip() {
    const totalNotes = DATA.notes.length;
    const doneNotes = DATA.notes.filter(function (n) {
      return state.completedIds.has(n.id);
    }).length;
    els.progressChip.textContent = doneNotes + ' / ' + totalNotes + ' read';
  }

  function openDrawer() {
    els.sidebarDrawer.classList.add('is-open');
    els.sidebarBackdrop.classList.add('is-open');
    els.menuToggle.setAttribute('aria-expanded', 'true');
    els.searchInput.focus();
  }

  function closeDrawer() {
    els.sidebarDrawer.classList.remove('is-open');
    els.sidebarBackdrop.classList.remove('is-open');
    els.menuToggle.setAttribute('aria-expanded', 'false');
  }

  function setMode(mode) {
    state.mode = mode === 'quizzes' ? 'quizzes' : 'notes';
    saveStorage(STORAGE_KEYS.mode, state.mode);
    els.tabNotes.setAttribute('aria-selected', String(state.mode === 'notes'));
    els.tabQuizzes.setAttribute('aria-selected', String(state.mode === 'quizzes'));

    const list = getActiveList();
    if (list.length && !list.some(function (x) { return x.id === state.activeId; })) {
      state.activeId = list[0].id;
      saveStorage(STORAGE_KEYS.activeId, state.activeId);
    }
    renderNav();
    renderMain();
  }

  function selectItem(id, shouldScrollTop) {
    const found = findItemById(id);
    if (!found) return;

    if (found.kind === 'quiz' && state.mode !== 'quizzes') {
      state.mode = 'quizzes';
      els.tabNotes.setAttribute('aria-selected', 'false');
      els.tabQuizzes.setAttribute('aria-selected', 'true');
      saveStorage(STORAGE_KEYS.mode, 'quizzes');
    } else if (found.kind === 'notes' && state.mode !== 'notes') {
      state.mode = 'notes';
      els.tabNotes.setAttribute('aria-selected', 'true');
      els.tabQuizzes.setAttribute('aria-selected', 'false');
      saveStorage(STORAGE_KEYS.mode, 'notes');
    }

    state.activeId = found.id;
    saveStorage(STORAGE_KEYS.activeId, state.activeId);

    // Clear search results view when picking a specific item
    if (state.searchQuery) {
      state.searchQuery = '';
      els.searchInput.value = '';
      els.searchClear.classList.remove('is-visible');
    }

    renderNav();
    renderMain();
    closeDrawer();

    if (shouldScrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function toggleCompleted(id) {
    if (state.completedIds.has(id)) {
      state.completedIds.delete(id);
    } else {
      state.completedIds.add(id);
    }
    saveStorage(STORAGE_KEYS.completed, JSON.stringify(Array.from(state.completedIds)));
    updateProgressChip();
    renderNav();
    renderMain();
  }

  function renderNav() {
    const list = getActiveList();
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = q
      ? list.filter(function (item) {
          return (
            item.title.toLowerCase().includes(q) ||
            item.module.toLowerCase().includes(q) ||
            item.markdown.toLowerCase().includes(q)
          );
        })
      : list;

    if (!filtered.length) {
      els.navList.innerHTML = '<div class="nav-empty">No matching items in this tab.</div>';
      return;
    }

    // Group by module
    const groups = [];
    const map = new Map();
    filtered.forEach(function (item) {
      if (!map.has(item.module)) {
        const g = { label: item.module, items: [] };
        map.set(item.module, g);
        groups.push(g);
      }
      map.get(item.module).items.push(item);
    });

    const frag = document.createDocumentFragment();
    groups.forEach(function (group) {
      const wrap = document.createElement('div');
      wrap.className = 'nav-group';

      const label = document.createElement('div');
      label.className = 'nav-group-label';
      label.textContent = group.label;
      wrap.appendChild(label);

      group.items.forEach(function (item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-item interactive-btn' + (item.id === state.activeId ? ' is-active' : '');
        btn.setAttribute('data-nav-id', item.id);

        const textSpan = document.createElement('span');
        textSpan.className = 'nav-item-text';
        textSpan.textContent = item.shortTitle;
        btn.appendChild(textSpan);

        if (state.completedIds.has(item.id)) {
          const badge = document.createElement('span');
          badge.className = 'nav-item-badge';
          badge.title = 'Completed';
          badge.textContent = '✓';
          btn.appendChild(badge);
        }

        btn.addEventListener('click', function () {
          selectItem(item.id);
        });
        wrap.appendChild(btn);
      });

      frag.appendChild(wrap);
    });

    els.navList.innerHTML = '';
    els.navList.appendChild(frag);
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function buildSnippet(markdown, query) {
    const plain = markdown
      .replace(/[#>*`|_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const idx = plain.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return plain.slice(0, 160) + (plain.length > 160 ? '...' : '');
    const start = Math.max(0, idx - 60);
    const end = Math.min(plain.length, idx + query.length + 100);
    const slice = (start > 0 ? '...' : '') + plain.slice(start, end) + (end < plain.length ? '...' : '');
    const safe = slice.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const re = new RegExp('(' + escapeRegex(query) + ')', 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const allItems = DATA.notes.concat(DATA.quizzes);
    const matches = allItems.filter(function (item) {
      return (
        item.title.toLowerCase().includes(q) ||
        item.module.toLowerCase().includes(q) ||
        item.markdown.toLowerCase().includes(q)
      );
    });

    els.pageToc.style.visibility = 'hidden';

    let html =
      '<div class="search-banner">' +
      '<span>Found <strong>' + matches.length + '</strong> section' + (matches.length === 1 ? '' : 's') + ' matching “' + query.replace(/</g, '&lt;') + '”</span>' +
      '<button id="clearSearchBanner" class="quiz-toggle-btn interactive-btn" type="button">Back to reader</button>' +
      '</div>';

    if (!matches.length) {
      html += '<div class="lesson-header"><h1 class="lesson-title">No matching notes found</h1><p style="color:var(--text-muted);margin-top:0.5rem;">Try searching for a concept like <em>Rawls</em>, <em>GDPR</em>, <em>COMPAS</em>, <em>SMACTR</em>, or <em>differential privacy</em>.</p></div>';
      els.readerContainer.innerHTML = html;
      document.getElementById('clearSearchBanner').addEventListener('click', clearSearch);
      return;
    }

    html += '<div class="search-results-list">';
    matches.forEach(function (item) {
      html +=
        '<button type="button" class="search-result-card interactive-btn" data-open-id="' + item.id + '">' +
        '<div class="search-result-meta">' + item.module + '</div>' +
        '<div class="search-result-title">' + item.title + '</div>' +
        '<div class="search-result-snippet">' + buildSnippet(item.markdown, query.trim()) + '</div>' +
        '</button>';
    });
    html += '</div>';

    els.readerContainer.innerHTML = html;
    document.getElementById('clearSearchBanner').addEventListener('click', clearSearch);
    els.readerContainer.querySelectorAll('[data-open-id]').forEach(function (card) {
      card.addEventListener('click', function () {
        selectItem(card.getAttribute('data-open-id'));
      });
    });
  }

  function clearSearch() {
    state.searchQuery = '';
    els.searchInput.value = '';
    els.searchClear.classList.remove('is-visible');
    renderNav();
    renderMain();
  }

  function renderMain() {
    if (state.searchQuery.trim().length >= 2) {
      renderSearchResults(state.searchQuery);
      return;
    }

    const list = getActiveList();
    if (!list.length) {
      els.readerContainer.innerHTML = '<p>No content available.</p>';
      return;
    }

    let currentIndex = list.findIndex(function (x) { return x.id === state.activeId; });
    if (currentIndex === -1) {
      currentIndex = 0;
      state.activeId = list[0].id;
    }

    const item = list[currentIndex];
    const isDone = state.completedIds.has(item.id);
    const prevItem = currentIndex > 0 ? list[currentIndex - 1] : null;
    const nextItem = currentIndex < list.length - 1 ? list[currentIndex + 1] : null;

    let html =
      '<article class="lesson-article">' +
      '<header class="lesson-header">' +
      '<div class="lesson-eyebrow">' +
      '<span class="module-pill">' + item.module + '</span>' +
      '<button id="markDoneBtn" class="mark-done-btn interactive-btn' + (isDone ? ' is-done' : '') + '" type="button">' +
      (isDone ? '✓ Completed' : 'Mark as read') +
      '</button>' +
      '</div>' +
      '<h1 class="lesson-title">' + item.title + '</h1>' +
      '</header>';

    if (item.kind === 'quiz') {
      html +=
        '<div class="quiz-toolbar">' +
        '<span>Self-test mode: hide answers to quiz yourself, or click any blurred answer to reveal it.</span>' +
        '<button id="toggleAnswersBtn" class="quiz-toggle-btn interactive-btn" type="button">' +
        (state.hideAnswers ? 'Show All Answers' : 'Hide Answers (Self-Test)') +
        '</button>' +
        '</div>';
    }

    html +=
      '<div id="notesContent" class="notes-content' +
      (item.kind === 'quiz' && state.hideAnswers ? ' hide-answers' : '') +
      '">' +
      window.NotesMarkdown.render(item.markdown, { isQuiz: item.kind === 'quiz' }) +
      '</div>';

    html += '<nav class="pager" aria-label="Previous and next">';
    if (prevItem) {
      html +=
        '<button type="button" class="pager-card interactive-btn" data-pager-id="' + prevItem.id + '">' +
        '<span class="pager-dir">← Previous</span>' +
        '<span class="pager-label">' + prevItem.shortTitle + '</span>' +
        '</button>';
    } else {
      html += '<div></div>';
    }

    if (nextItem) {
      html +=
        '<button type="button" class="pager-card pager-next interactive-btn" data-pager-id="' + nextItem.id + '">' +
        '<span class="pager-dir">Next →</span>' +
        '<span class="pager-label">' + nextItem.shortTitle + '</span>' +
        '</button>';
    }
    html += '</nav></article>';

    els.readerContainer.innerHTML = html;

    // Bind article interactions
    document.getElementById('markDoneBtn').addEventListener('click', function () {
      toggleCompleted(item.id);
    });

    const toggleAnsBtn = document.getElementById('toggleAnswersBtn');
    if (toggleAnsBtn) {
      toggleAnsBtn.addEventListener('click', function () {
        state.hideAnswers = !state.hideAnswers;
        renderMain();
      });
    }

    if (item.kind === 'quiz') {
      els.readerContainer.querySelectorAll('.answer-reveal').forEach(function (el) {
        el.addEventListener('click', function () {
          el.classList.toggle('is-revealed');
        });
      });
    }

    els.readerContainer.querySelectorAll('[data-pager-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectItem(btn.getAttribute('data-pager-id'));
      });
    });

    renderPageToc();
    updateScrollProgress();
  }

  function renderPageToc() {
    const headings = Array.from(els.readerContainer.querySelectorAll('.notes-content h2'));
    if (!headings.length) {
      els.pageToc.style.visibility = 'hidden';
      els.pageTocList.innerHTML = '';
      return;
    }
    els.pageToc.style.visibility = 'visible';
    const frag = document.createDocumentFragment();
    headings.forEach(function (h) {
      const a = document.createElement('a');
      a.className = 'page-toc-link';
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      frag.appendChild(a);
    });
    els.pageTocList.innerHTML = '';
    els.pageTocList.appendChild(frag);
  }

  function updateScrollProgress() {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    els.scrollProgressBar.style.width = pct.toFixed(1) + '%';

    if (scrollTop > 320) {
      els.backToTop.classList.add('is-visible');
    } else {
      els.backToTop.classList.remove('is-visible');
    }

    // Highlight active section in right TOC
    const headings = Array.from(els.readerContainer.querySelectorAll('.notes-content h2'));
    if (headings.length) {
      let currentId = headings[0].id;
      for (let i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top <= 120) {
          currentId = headings[i].id;
        }
      }
      els.pageTocList.querySelectorAll('.page-toc-link').forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + currentId);
      });
    }
  }

  function bindEvents() {
    els.menuToggle.addEventListener('click', openDrawer);
    els.closeDrawer.addEventListener('click', closeDrawer);
    els.sidebarBackdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.sidebarDrawer.classList.contains('is-open')) {
        closeDrawer();
      }
      if ((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && document.activeElement !== els.searchInput) {
        e.preventDefault();
        if (window.innerWidth < 960) openDrawer();
        els.searchInput.focus();
      }
    });

    els.tabNotes.addEventListener('click', function () { setMode('notes'); });
    els.tabQuizzes.addEventListener('click', function () { setMode('quizzes'); });

    els.searchInput.addEventListener('input', function () {
      state.searchQuery = els.searchInput.value;
      els.searchClear.classList.toggle('is-visible', state.searchQuery.length > 0);
      renderNav();
      renderMain();
    });

    els.searchClear.addEventListener('click', clearSearch);

    els.fontDown.addEventListener('click', function () { applyFontSize(state.fontSize - 1); });
    els.fontUp.addEventListener('click', function () { applyFontSize(state.fontSize + 1); });

    els.themeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.dataset.themeBtn);
      });
    });

    els.backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
  }

  function init() {
    applyTheme(state.theme);
    applyFontSize(state.fontSize);

    if (!state.activeId && DATA.notes.length) {
      state.activeId = DATA.notes[0].id;
    }

    els.tabNotes.setAttribute('aria-selected', String(state.mode === 'notes'));
    els.tabQuizzes.setAttribute('aria-selected', String(state.mode === 'quizzes'));

    updateProgressChip();
    bindEvents();
    renderNav();
    renderMain();
  }

  init();
})();
